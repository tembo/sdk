// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { hasOwn } from './values';
import { type Tembo } from '../../client';
import { RequestOptions } from '../request-options';

type LogFn = (message: string, ...rest: unknown[]) => void;
export type Logger = {
  error: LogFn;
  warn: LogFn;
  info: LogFn;
  debug: LogFn;
};
export type LogLevel = 'off' | 'error' | 'warn' | 'info' | 'debug';

const levelNumbers = {
  off: 0,
  error: 200,
  warn: 300,
  info: 400,
  debug: 500,
};

export const parseLogLevel = (
  maybeLevel: string | undefined,
  sourceName: string,
  client: Tembo,
): LogLevel | undefined => {
  if (!maybeLevel) {
    return undefined;
  }
  if (hasOwn(levelNumbers, maybeLevel)) {
    return maybeLevel;
  }
  loggerFor(client).warn(
    `${sourceName} was set to ${JSON.stringify(maybeLevel)}, expected one of ${JSON.stringify(
      Object.keys(levelNumbers),
    )}`,
  );
  return undefined;
};

function noop() {}

function makeLogFn(fnLevel: keyof Logger, logger: Logger | undefined, logLevel: LogLevel) {
  if (!logger || levelNumbers[fnLevel] > levelNumbers[logLevel]) {
    return noop;
  } else {
    // Don't wrap logger functions, we want the stacktrace intact!
    return logger[fnLevel].bind(logger);
  }
}

const noopLogger = {
  error: noop,
  warn: noop,
  info: noop,
  debug: noop,
};

let cachedLoggers = /* @__PURE__ */ new WeakMap<Logger, [LogLevel, Logger]>();

export function loggerFor(client: Tembo): Logger {
  const logger = client.logger;
  const logLevel = client.logLevel ?? 'off';
  if (!logger) {
    return noopLogger;
  }

  const cachedLogger = cachedLoggers.get(logger);
  if (cachedLogger && cachedLogger[0] === logLevel) {
    return cachedLogger[1];
  }

  const levelLogger = {
    error: makeLogFn('error', logger, logLevel),
    warn: makeLogFn('warn', logger, logLevel),
    info: makeLogFn('info', logger, logLevel),
    debug: makeLogFn('debug', logger, logLevel),
  };

  cachedLoggers.set(logger, [logLevel, levelLogger]);

  return levelLogger;
}

/**
 * Value a credential is replaced with before it reaches a log line: the shared rule's mask, rendered
 * from `@scalar/sdk-emitter-core` so every runtime prints the same token.
 */
const REDACTED = '***';

/**
 * Header names whose value is replaced before a request or response is logged.
 *
 * The fixed entries are the conventional credential headers, which is all a runtime shared by every
 * SDK could know on its own. The generated ones are the headers *this* SDK's auth schemes actually
 * send: an OpenAPI `apiKey` scheme names its own header, and `X-Auth-Token` or `PRIVATE-TOKEN` is no
 * less a credential for being spelled differently. Without them a `logLevel: "debug"` run prints the
 * credential in clear text, and the generated CLI turns that level on with `--debug`, so it reaches
 * terminals and CI logs alike.
 */
const REDACTED_HEADERS: ReadonlySet<string> = new Set([
  'authorization',
  'api-key',
  'x-api-key',
  'cookie',
  'set-cookie',
]);

/**
 * Query parameters this SDK sends a credential in, from its `apiKey` schemes with `in: query`.
 *
 * A credential in the query string is worse off than one in a header: the request URL is logged at
 * `info` as well as at `debug`, so it leaks a level below the one a reader would think of as
 * verbose.
 */
const REDACTED_QUERY_PARAMS: readonly string[] = [];

/**
 * Query parameters masked in printed text besides this SDK's own: the common credential names the
 * shared rule lists (`.agents/security.md`, "Printed URLs"), rendered from `@scalar/sdk-emitter-core`.
 */
const COMMON_CREDENTIAL_QUERY_PARAMS: readonly string[] = [
  'access_token',
  'api-key',
  'api_key',
  'apikey',
  'auth',
  'auth_token',
  'client_assertion',
  'client_secret',
  'id_token',
  'key',
  'password',
  'private_token',
  'refresh_token',
  'secret',
  'sig',
  'signature',
  'token',
  'x-amz-credential',
  'x-amz-security-token',
  'x-amz-signature',
  'x-api-key',
  'x-goog-credential',
  'x-goog-signature',
];

/** Every query parameter whose value is masked when printed: this SDK's own, then the common ones. */
const MASKED_QUERY_PARAMS: readonly string[] = [...REDACTED_QUERY_PARAMS, ...COMMON_CREDENTIAL_QUERY_PARAMS];

/** Lower-cases ASCII letters only, so no Unicode case folding (a Kelvin sign is not `k`) applies. */
const asciiLower = (value: string): string => value.replace(/[A-Z]/gu, (letter) => letter.toLowerCase());

/** {@link MASKED_QUERY_PARAMS} lower-cased, for a caller's query object compared ignoring ASCII case. */
const MASKED_QUERY_NAMES: ReadonlySet<string> = new Set(MASKED_QUERY_PARAMS.map(asciiLower));

/**
 * A byte's percent-encoded spelling at any depth and in either hex case, as a pattern: `%3F`,
 * `%3f`, `%253F`. Each extra round of encoding turns the `%` into `%25` and leaves the hex alone,
 * and encoders disagree on which case they write the hex in.
 */
const encodedBytePattern = (byte: number): string =>
  '%(?:25)*' +
  [...byte.toString(16).padStart(2, '0')]
    .map((digit) => (/[a-f]/u.test(digit) ? `[${digit}${digit.toUpperCase()}]` : digit))
    .join('');

/**
 * The UTF-8 bytes of one code point, worked out from `encodeURIComponent` rather than a
 * `TextEncoder`: this runs while the module loads, and a runtime without `TextEncoder` (older React
 * Native engines) must still be able to import the client. A lone surrogate, which has no UTF-8
 * spelling, yields no bytes, and `namePattern` then matches that character only as written.
 */
const utf8Bytes = (char: string): number[] => {
  const code = char.charCodeAt(0);
  if (char.length === 1 && code < 0x80) return [code];
  try {
    return encodeURIComponent(char)
      .split('%')
      .slice(1)
      .map((hex) => parseInt(hex, 16));
  } catch {
    return [];
  }
};

/**
 * A pattern matching one credential query name in every spelling a URL can carry it in: each
 * character as written or percent-encoded (its UTF-8 bytes, at any depth and in either hex case),
 * and a space also as `+`. An ASCII letter matches in either case, written or encoded, which is how
 * the shared rule compares names; the `i` flag is not used for that because, with `u`, it would fold
 * Unicode case too and take a Kelvin sign for `k`. Encoded spellings keep a name nested in another
 * parameter's value, which nothing decodes, from slipping past with one of its bytes escaped
 * (`api%5Fkey`).
 */
const namePattern = (name: string): string =>
  [...name]
    .map((char) => {
      const cases = /^[A-Za-z]$/u.test(char) ? [char.toLowerCase(), char.toUpperCase()] : [char];
      // Only syntax characters: the pattern is compiled with the `u` flag, under which escaping
      // anything else (`\-`) is a syntax error rather than a no-op.
      const written = cases.map((spelling) => spelling.replace(/[.*+?^${}()|[\]\\/]/gu, '\\$&'));
      const encoded = cases.map((spelling) => utf8Bytes(spelling).map(encodedBytePattern).join(''));
      const alternatives = [...written, ...encoded.filter((spelling) => spelling !== '')];
      // A lone surrogate has no bytes to encode; an empty alternative would make it optional.
      return `(?:${alternatives.join('|')}${char === ' ' ? '|\\+' : ''})`;
    })
    .join('');

/**
 * Matches a credential query parameter wherever printed text carries one, nested or not, with the
 * separator, name and `=` in group 1 and the value after it.
 *
 * A name counts after `?`, `&`, `#` (a token in a fragment) or `;` (an HTML-escaped `&` reads
 * `&amp;`), after any of `?`, `&` and `;` percent-encoded any number of times over (`%3F`, `%253F`: a
 * server can echo a whole URL encoded inside another parameter's value, as a login redirect's
 * `return_to` does), and after `\u0026`, which is `&` as a JSON string escapes it (Go's
 * `encoding/json` does by default). The `=` after the name can be encoded the same way. The value
 * then runs to the next literal `&`, `#`, ASCII whitespace, `<`, `>`, `"`, backtick, or the JSON
 * escapes `\u0026`, `\u003c` and `\u003e`: an encoded `%26` may end a nested value, but
 * stopping there would leak the rest of one a sloppy encoder left half-encoded, and masking too much is
 * harmless. `'` and `)` do not end it: a query value can hold them raw. No quantifier nests inside
 * another and the lookahead is bounded, so matching stays linear on hostile input.
 */
const QUERY_CREDENTIAL: RegExp = (() => {
  // An empty name would build a pattern that masks every `?=`.
  const names = MASKED_QUERY_PARAMS.filter((name) => name !== '').map(namePattern);
  const separator = `(?:[?&;#]|\\\\u0026|${[0x3f, 0x26, 0x3b].map(encodedBytePattern).join('|')})`;
  const equals = `(?:=|${encodedBytePattern(0x3d)})`;
  // Unrolled so the common case, a value with no backslash, stays one character-class loop: a
  // backslash is taken only when it does not start one of the JSON escapes that end the value.
  const ordinary = '[^&#\\t\\n\\v\\f\\r <>"`\\\\]';
  const value = `${ordinary}*(?:\\\\(?!u00(?:26|3[cCeE]))${ordinary}*)*`;
  return new RegExp(`(${separator}(?:${names.join('|')})${equals})${value}`, 'gu');
})();

/** Masks the value of every credential query parameter in `text`, nested and encoded ones included. */
const redactQueryCredentials = (text: string): string => text.replace(QUERY_CREDENTIAL, `$1${REDACTED}`);

/** ASCII whitespace and the characters that end a userinfo run, per the shared rule. */
const USERINFO_RUN_END = new Set([' ', '\t', '\n', '\v', '\f', '\r', '"', '<', '>', '`', '?', '#']);

/**
 * The length of a userinfo run start (`//` or its JSON-escaped `\/\/`) at `index`, or 0. With
 * `inspected`, also `\\/\\/`: Node's `util.inspect` quotes a string and doubles every backslash in it,
 * so that is how a JSON-escaped URL inside an inspected value is printed.
 */
const runStartLength = (text: string, index: number, inspected = false): number => {
  if (text.startsWith('//', index)) return 2;
  if (text.startsWith('\\/\\/', index)) return 4;
  if (inspected && text.startsWith('\\\\/\\\\/', index)) return 6;
  return 0;
};

/**
 * Masks the userinfo of every URL in `text`, which is a credential wherever it appears.
 *
 * A run starts at every `//` or JSON-escaped `\/\/`, with no scheme required, and continues to the
 * first ASCII whitespace, `"`, `<`, `>`, backtick, `?` or `#`; everything between the slashes and the
 * run's last `@` becomes the mask. A password can hold `/`, `:`, `,`, `'` and `@`, so none of them
 * ends the run, and taking the last `@` leaves no part of one behind; an `@` in a path is masked with
 * the host, which prints too little rather than a password. Both halves of the userinfo go: a token
 * is as often the user name (`https://<token>@host`) as the password. `file:///` has no authority, so
 * its `//` starts no run and a stack frame keeps its path. Written as a scan rather than a regex: the
 * search for the last `@` stays inside its run and the scan resumes after it, so a long hostile body
 * stays linear where a backtracking `//…@` pattern would not. With `cut`, a final run that reaches
 * the end of the text is masked whole, `@` or not (see {@link redactCutText}). With `inspected`, a
 * run also starts at `util.inspect`'s spelling of the JSON escape (see {@link runStartLength}).
 */
const redactUserinfo = (text: string, cut = false, inspected = false): string => {
  let out = '';
  let index = 0;
  while (index < text.length) {
    const slashes = runStartLength(text, index, inspected);
    if (slashes === 0) {
      out += text[index];
      index += 1;
      continue;
    }
    const start = index + slashes;
    if (
      index >= 5 &&
      asciiLower(text.slice(index - 5, index)) === 'file:' &&
      (text.startsWith('/', start) ||
        text.startsWith('\\/', start) ||
        (inspected && text.startsWith('\\\\/', start)))
    ) {
      out += text.slice(index, start);
      index = start;
      continue;
    }
    let end = start;
    while (end < text.length && !USERINFO_RUN_END.has(text[end] as string)) end += 1;
    if (cut && end === text.length) {
      // A run cut off by the end of truncated text may have lost its `@`, or the part of a password
      // after an `@` it holds, so it is masked whole; see `redactCutText`.
      out += text.slice(index, start) + REDACTED;
      index = end;
      continue;
    }
    const at = text.slice(start, end).lastIndexOf('@');
    out +=
      at === -1 ? text.slice(index, end) : text.slice(index, start) + REDACTED + text.slice(start + at, end);
    index = end;
  }
  return out;
};

/** Text that cannot hold a URL credential: no `@`, no query separator, no `%` or JSON escape. */
const NO_URL_CREDENTIAL = /^[^@?&#;%\\]*$/u;

/**
 * Masks the credentials in text the SDK is about to print, by the shared rule in `.agents/security.md`
 * ("Printed URLs"): the userinfo of every URL first, then every credential query value anywhere in
 * the result.
 *
 * Only the userinfo and the credential values are rewritten, never the whole string: a log line or
 * error message is not a URL, and handing one to `URL` or `URLSearchParams` would swallow everything
 * after the first parameter and take the diagnostic with it, or throw on a relative URL. Rewriting in
 * place also keeps every other parameter spelled as the request sent it, so a logged URL can be
 * pasted back. Text with none of the characters a credential needs is returned as is, since header
 * values pass through here on every request whether or not anything logs them.
 */
const redactPrintedText = (text: string): string =>
  NO_URL_CREDENTIAL.test(text) ? text : redactQueryCredentials(redactUserinfo(text));

/**
 * {@link redactPrintedText} for text `util.inspect` rendered, as an error's `console.log` output is.
 * `inspect` quotes each string and doubles its backslashes, so a JSON-escaped URL inside one prints
 * as `https:\\/\\/user:pass@host` and no run of the shared rule starts there; this also starts one
 * at that spelling. It can only mask more than the shared rule, never less.
 */
export const redactInspectedText = (text: string): string =>
  NO_URL_CREDENTIAL.test(text) ? text : redactQueryCredentials(redactUserinfo(text, false, true));

/** Masks the credentials in a URL about to be logged; see {@link redactPrintedText}. */
export const redactUrl = (url: string): string => redactPrintedText(url);

/**
 * {@link redactPrintedText} for text cut short, such as an error body read only to its size limit or
 * a message truncated to its length cap.
 *
 * A cut between a URL's `//` and its `@` leaves a userinfo run with no `@`, which the whole-text rule
 * cannot tell from an ordinary URL ending the text and so prints as it is: half a password. A cut
 * inside a password that holds `@` would print its tail after that `@`. Here a run that reaches the
 * end of the text is masked whole, whatever it holds. Only for cut text, since on whole text that
 * would mask the host of every URL a message ends with; and without the fast path, which looks for an
 * `@` the cut may have removed.
 */
export const redactCutText = (text: string): string => redactQueryCredentials(redactUserinfo(text, true));

/**
 * The number of bytes `text` takes as UTF-8, counted without encoding it: one per ASCII code unit,
 * two below U+0800, four per surrogate pair and three otherwise (a lone surrogate encodes as U+FFFD).
 */
const utf8Length = (text: string): number => {
  let bytes = 0;
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    if (code < 0x80) bytes += 1;
    else if (code < 0x800) bytes += 2;
    else if (
      code >= 0xd800 &&
      code <= 0xdbff &&
      index + 1 < text.length &&
      text.charCodeAt(index + 1) >= 0xdc00 &&
      text.charCodeAt(index + 1) <= 0xdfff
    ) {
      bytes += 4;
      index += 1;
    } else bytes += 3;
  }
  return bytes;
};

/**
 * Masks an error body read with `readBodyText(response, limit, 'truncate')` before it becomes an
 * error's message or a log line.
 *
 * The read does not say whether it stopped at `limit`, so a body whose UTF-8 length reaches within
 * three bytes of it is taken as cut and goes through {@link redactCutText}; anything shorter was read
 * whole. The slack is for the decoder dropping a leading byte-order mark (three bytes); a character the
 * cut split decodes as one U+FFFD, which is no shorter than the bytes it replaces.
 */
export const redactErrorBody = (text: string, limit: number): string =>
  utf8Length(text) >= limit - 3 ? redactCutText(text) : redactPrintedText(text);

/**
 * Masks an error's message text before it is set on the error, by {@link redactPrintedText}, or by
 * {@link redactCutText} when `cut` says the text was truncated.
 */
export const redactErrorMessage = (text: string, cut = false): string =>
  cut ? redactCutText(text) : redactPrintedText(text);

/**
 * A copy of a parsed error body for serializing into an error's message, with the credentials in
 * every URL held by one of its strings or object keys masked by {@link redactPrintedText}.
 *
 * Masked string by string, before the body is serialized: `JSON.stringify` doubles every backslash,
 * so a JSON-escaped `https:\/\/user:pass@host` inside a string value would no longer read as a URL
 * once serialized, and masking the serialized text would miss it. It walks much as `JSON.stringify`
 * does: a value with a `toJSON` as what that returns, a boxed primitive as its value, and any other
 * object by its own enumerable string keys (a `Map` or `Set` prints `{}` either way). Only the path
 * being walked counts as seen, so a value that appears twice is masked both times and only a real
 * cycle prints as `[Circular]`; past a fixed depth a value prints as `[Truncated]` rather than
 * unmasked. The body itself, which the caller reads as `error`, is never changed.
 */
export const printableErrorValue = (
  value: unknown,
  seen: WeakSet<object> = new WeakSet(),
  depth = 0,
): unknown => {
  if (typeof value === 'string') return redactPrintedText(value);
  if (!value || typeof value !== 'object') return value;
  if (seen.has(value)) return '[Circular]';
  if (depth > 64) return '[Truncated]';
  if (value instanceof String) return redactPrintedText(String(value));
  if (value instanceof Number || value instanceof Boolean) return value.valueOf();
  const toJSON = (value as { toJSON?: unknown }).toJSON;
  if (typeof toJSON === 'function') {
    const json: unknown = toJSON.call(value);
    // A `toJSON` that returns the object itself has JSON print its fields, so they are walked here.
    if (json !== value) return printableErrorValue(json, seen, depth + 1);
  }
  seen.add(value);
  try {
    if (Array.isArray(value)) return value.map((item) => printableErrorValue(item, seen, depth + 1));
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        redactPrintedText(key),
        printableErrorValue(item, seen, depth + 1),
      ]),
    );
  } finally {
    seen.delete(value);
  }
};

/**
 * Replaces credential values in a caller-supplied query object: a call's `options.query`, or the
 * client's `defaultQuery` when the client is printed.
 *
 * The client merges its own auth query into the URL, but a caller may pass the same parameter here
 * and `buildURL` lets that value win — so it is as live a credential as the one in the URL. A key is
 * compared ignoring ASCII case against this SDK's own and the common credential names, as in a URL.
 */
export const redactQuery = (query: object): object => {
  const redacted: Record<string, unknown> = { ...(query as Record<string, unknown>) };
  for (const [name, value] of Object.entries(redacted)) {
    if (MASKED_QUERY_NAMES.has(asciiLower(name))) {
      redacted[name] = REDACTED;
      continue;
    }
    // Every other string value is cleaned as text: an operation parameter such as `return_to` can
    // hold a URL that carries the credential, and the URL logged beside this masks it there.
    if (typeof value === 'string') redacted[name] = redactText(value);
    else if (Array.isArray(value)) {
      redacted[name] = value.map((item: unknown) => (typeof item === 'string' ? redactText(item) : item));
    }
  }
  return redacted;
};

/**
 * Replaces the value of every credential-bearing header, for a `Headers` or a plain record alike.
 *
 * Every other value is cleaned as free text: a response can echo the request URL back, in a
 * `Location` or a `Link`, either as written or nested and encoded in a `return_to`, and a header's
 * name says nothing about whether its value quotes a credential.
 */
export const redactHeaders = (headers: Headers | Record<string, string>): Record<string, string> =>
  Object.fromEntries(
    (headers instanceof Headers ? [...headers] : Object.entries(headers)).map(([name, value]) => [
      name,
      REDACTED_HEADERS.has(name.toLowerCase()) ? REDACTED : redactText(value),
    ]),
  );

/**
 * Redacts free text that may quote a URL anywhere in it: a header value, an error message. The same
 * rule as a URL: Node's `fetch` rejects a URL carrying userinfo with a message that quotes the whole
 * URL back (`Request cannot be constructed from a URL that includes credentials: …`), and that message
 * is logged on the connection-failure path, so text gets no weaker treatment than a URL does.
 */
const redactText = (text: string): string => redactPrintedText(text);

/**
 * What a log line says about a request or response body: its kind and size, never its content.
 *
 * A body is the data an API exists to move — a token endpoint's answer, a customer's records — and
 * no list of field names can tell which parts of it are secret, while a debug log ends up in CI
 * output and support tickets. The response's `content-type` is logged with its headers beside this.
 */
const describeBody = (body: unknown): string => {
  if (body === null) return '[empty body]';
  if (typeof body === 'string') return `[text body: ${body.length} characters]`;
  if (body instanceof ArrayBuffer) return `[binary body: ${body.byteLength} bytes]`;
  if (ArrayBuffer.isView(body)) return `[binary body: ${body.byteLength} bytes]`;
  const BlobClass = (globalThis as { Blob?: new () => { size: number; type: string } }).Blob;
  if (BlobClass && body instanceof BlobClass) {
    return `[binary body: ${body.size} bytes${body.type ? `, ${body.type}` : ''}]`;
  }
  if (typeof body === 'object') {
    // Plain data first: a parsed JSON body is a plain object or array, and its own `constructor` key
    // is server text, so the class name is read only off an object that is neither.
    const proto = Object.getPrototypeOf(body);
    if (!Array.isArray(body) && proto !== Object.prototype && proto !== null) {
      const name = proto.constructor?.name;
      return typeof name === 'string' && name ? `[${name} body]` : '[object body]';
    }
    // Its shape rather than its serialized length: this runs on every parsed response whether or
    // not debug logging is on, and serializing a large body just to measure it would cost each call.
    if (Array.isArray(body)) return `[JSON body: array of ${body.length} items]`;
    return `[JSON body: object with ${Object.keys(body).length} keys]`;
  }
  return `[${typeof body} body]`;
};

export const formatRequestDetails = (details: {
  options?: RequestOptions | undefined;
  headers?: Headers | Record<string, string> | undefined;
  retryOfRequestLogID?: string | undefined;
  retryOf?: string | undefined;
  url?: string | undefined;
  status?: number | undefined;
  method?: string | undefined;
  durationMs?: number | undefined;
  message?: unknown;
  body?: unknown;
}) => {
  if (details.options) {
    // Swept through a record view rather than field by field: not every field below is declared on
    // `RequestOptions` in every profile (`serverURL` belongs to the Speakeasy compatibility one),
    // and the copy is what keeps the caller's own options object untouched.
    const options: Record<string, unknown> = { ...details.options };
    delete options['headers']; // redundant + leaks internals
    // The Speakeasy profile re-adds a header bag under `fetchOptions`, and the client reads it as
    // the request's headers whenever the flattened one is absent -- so it holds the credential a
    // migrated call site passes. Dropped for the same reason as the field above rather than
    // redacted, because `HeadersLike` also takes shapes (an array of pairs, `null`) that the header
    // redaction does not, and the sent headers are already reported beside this, redacted.
    const fetchOptions = options['fetchOptions'];
    if (fetchOptions && typeof fetchOptions === 'object') {
      const copy: Record<string, unknown> = { ...(fetchOptions as Record<string, unknown>) };
      delete copy['headers'];
      options['fetchOptions'] = copy;
    }
    const query = options['query'];
    if (query && typeof query === 'object') options['query'] = redactQuery(query);
    if (options['body'] !== undefined) options['body'] = describeBody(options['body']);
    // These three are URL strings, not route fragments: `buildURL` takes an absolute `path` whole --
    // userinfo, query string and all -- while `defaultBaseURL` and the Speakeasy profile's
    // `serverURL` each replace the base URL outright. The caller-supplied escape hatches therefore
    // carry a credential exactly as readily as the resolved URL beside them does. `serverURL` may
    // be a `URL`, whose `username` and `password` print as fields of their own, so the redacted
    // string goes back rather than the object.
    for (const field of ['path', 'defaultBaseURL', 'serverURL']) {
      const value = options[field];
      if (typeof value === 'string') options[field] = redactUrl(value);
      else if (value instanceof URL) options[field] = redactUrl(value.toString());
    }
    details.options = options as RequestOptions;
  }
  if (details.body !== undefined) {
    details.body = describeBody(details.body);
  }
  if (details.url) {
    details.url = redactUrl(details.url);
  }
  if (details.headers) {
    details.headers = redactHeaders(details.headers);
  }
  // The message is whatever the fetch implementation threw, and Deno's connection errors quote the
  // request URL inside their text (see the note at the `connection failed` call sites), so a query
  // credential rides along in a field none of the checks above look at.
  if (typeof details.message === 'string') {
    details.message = redactText(details.message);
  }
  if ('retryOfRequestLogID' in details) {
    if (details.retryOfRequestLogID) {
      details.retryOf = details.retryOfRequestLogID;
    }
    delete details.retryOfRequestLogID;
  }
  return details;
};
