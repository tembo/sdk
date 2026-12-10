// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { castToError } from '../internal/errors';
import { printableErrorValue, redactErrorMessage, redactInspectedText } from '../internal/utils/log';

/**
 * The key Node's `util.inspect` (and so `console.log`) looks a custom rendering up under, as do the
 * runtimes that copy it (Bun, Deno). A registered symbol, so no Node import is needed; a runtime that
 * does not look it up never calls the method it names.
 */
const INSPECT_CUSTOM: unique symbol = Symbol.for('nodejs.util.inspect.custom');

/**
 * The errors whose rendering is under way, so the call back into `inspect` for the same error
 * renders it the default way instead of recursing.
 */
const RENDERING = new WeakSet<object>();

export class TemboError extends Error {
  /**
   * What `console.log(error)` and `util.inspect(error)` print in Node: the default rendering, with
   * the credentials in every URL it holds masked by the same rule as the message.
   *
   * The message is masked when it is set, but the default rendering also prints `cause`, and a
   * connection error's cause is the platform's own error, whose message can quote the request URL
   * whole (`fetch` refuses a URL with a userinfo by naming it). The cause is never rewritten: a
   * caller reads its type and `code`, and an object handed to the caller keeps its real value. So
   * the whole rendered text is masked instead, cause and its stack included, by
   * `redactInspectedText`, which also reads a URL in the doubled-backslash spelling `inspect` gives
   * a JSON-escaped one inside a quoted string.
   *
   * The default rendering comes from calling `inspect` on this error again: re-entered, this
   * returns the error itself, which Node takes as "render it the default way". A guard rather than
   * `customInspect: false`, which would also switch off the rendering of every value nested in
   * it (a `Headers` prints its entries only through its own). It also stops a runtime that calls
   * back here regardless from recursing. The remaining `depth` is passed on, so an error nested
   * deep in what is printed expands no further than the rest. A Node too old to pass `inspect`
   * gets the masked stack, which is what it would otherwise print first.
   */
  [INSPECT_CUSTOM](
    depth: number | null,
    options: Record<string, unknown>,
    inspect?: (value: unknown, options: Record<string, unknown>) => string,
  ): string | this {
    if (RENDERING.has(this)) return this;
    if (typeof inspect !== 'function')
      return redactInspectedText(this.stack ?? `${this.name}: ${this.message}`);
    RENDERING.add(this);
    try {
      return redactInspectedText(inspect(this, { ...options, depth }));
    } finally {
      RENDERING.delete(this);
    }
  }
}

export class APIError<
  TStatus extends number | undefined = number | undefined,
  THeaders extends Headers | undefined = Headers | undefined,
  TError extends Object | undefined = Object | undefined,
> extends TemboError {
  /** HTTP status for the response that caused the error */
  readonly status: TStatus;
  /** HTTP headers for the response that caused the error */
  readonly headers: THeaders;
  /** JSON body of the response that caused the error */
  readonly error: TError;

  constructor(status: TStatus, error: TError, message: string | undefined, headers: THeaders) {
    // The message is printed text (an uncaught error, a log line), and it quotes the error body, which
    // can echo the request URL back, credentials and all; the fields above keep the real values.
    super(`${redactErrorMessage(APIError.makeMessage(status, error, message))}`);
    this.status = status;
    this.headers = headers;
    this.error = error;
  }

  private static makeMessage(status: number | undefined, error: any, message: string | undefined) {
    const msg = error?.message
      ? typeof error.message === 'string'
        ? error.message
        : JSON.stringify(printableErrorValue(error.message))
      : error
        ? JSON.stringify(printableErrorValue(error))
        : message;

    if (status && msg) {
      return `${status} ${msg}`;
    }
    if (status) {
      return `${status} status code (no body)`;
    }
    if (msg) {
      return msg;
    }
    return '(no status code or body)';
  }

  static generate(
    status: number | undefined,
    errorResponse: Object | undefined,
    message: string | undefined,
    headers: Headers | undefined,
  ): APIError {
    if (!status || !headers) {
      return new APIConnectionError({ message, cause: castToError(errorResponse) });
    }

    const error = errorResponse as Record<string, any>;

    if (status === 400) {
      return new BadRequestError(status, error, message, headers);
    }

    if (status === 401) {
      return new AuthenticationError(status, error, message, headers);
    }

    if (status === 403) {
      return new PermissionDeniedError(status, error, message, headers);
    }

    if (status === 404) {
      return new NotFoundError(status, error, message, headers);
    }

    if (status === 409) {
      return new ConflictError(status, error, message, headers);
    }

    if (status === 422) {
      return new UnprocessableEntityError(status, error, message, headers);
    }

    if (status === 429) {
      return new RateLimitError(status, error, message, headers);
    }

    if (status >= 500) {
      return new InternalServerError(status, error, message, headers);
    }

    return new APIError(status, error, message, headers);
  }
}

export class APIUserAbortError extends APIError<undefined, undefined, undefined> {
  constructor({ message }: { message?: string } = {}) {
    super(undefined, undefined, message || 'Request was aborted.', undefined);
  }
}

export class APIConnectionError extends APIError<undefined, undefined, undefined> {
  constructor({ message, cause }: { message?: string | undefined; cause?: Error | undefined }) {
    super(undefined, undefined, message || 'Connection error.', undefined);
    // in some environments the 'cause' property is already declared
    // @ts-ignore
    if (cause) this.cause = cause;
  }
}

export class APIConnectionTimeoutError extends APIConnectionError {
  constructor({ message }: { message?: string } = {}) {
    super({ message: message ?? 'Request timed out.' });
  }
}

export class BadRequestError extends APIError<400, Headers> {}

export class AuthenticationError extends APIError<401, Headers> {}

export class PermissionDeniedError extends APIError<403, Headers> {}

export class NotFoundError extends APIError<404, Headers> {}

export class ConflictError extends APIError<409, Headers> {}

export class UnprocessableEntityError extends APIError<422, Headers> {}

export class RateLimitError extends APIError<429, Headers> {}

export class InternalServerError extends APIError<number, Headers> {}

// Each class names itself, so a caught error reports its real class rather than the inherited
// `Error` — what a log line, a `switch (error.name)`, and an error reporter grouping by name read.
TemboError.prototype.name = 'TemboError';
APIError.prototype.name = 'APIError';
APIUserAbortError.prototype.name = 'APIUserAbortError';
APIConnectionError.prototype.name = 'APIConnectionError';
APIConnectionTimeoutError.prototype.name = 'APIConnectionTimeoutError';
BadRequestError.prototype.name = 'BadRequestError';
AuthenticationError.prototype.name = 'AuthenticationError';
PermissionDeniedError.prototype.name = 'PermissionDeniedError';
NotFoundError.prototype.name = 'NotFoundError';
ConflictError.prototype.name = 'ConflictError';
UnprocessableEntityError.prototype.name = 'UnprocessableEntityError';
RateLimitError.prototype.name = 'RateLimitError';
InternalServerError.prototype.name = 'InternalServerError';
