import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import Tembo, { AuthenticationError, BadRequestError } from '../dist/esm/index.js';
import { validateCoverage } from '../scripts/schema-contract.mjs';

const require = createRequire(import.meta.url);
const schema = JSON.parse(readFileSync(new URL('../openapi/openapi.json', import.meta.url)));
const config = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
const allowPendingScalarMappings = process.env.ALLOW_PENDING_SCALAR_MAPPINGS === 'true';
const document = {
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hello' }] }],
};

function mockClient(response = { data: [], nextCursor: null }, status = 200, options = {}) {
  const requests = [];
  const client = new Tembo({
    apiKey: 'test-key',
    maxRetries: 0,
    ...options,
    fetch: async (input, init) => {
      const request = new Request(input, init);
      requests.push({
        url: request.url,
        method: request.method,
        headers: request.headers,
        body: await request.text(),
      });
      return Response.json(response, { status });
    },
  });
  return { client, requests };
}

test('skill audiences and Bot compaction serialize through the generated methods', async () => {
  const { client, requests } = mockClient();
  const skill = {
    name: 'Review',
    description: 'Review code',
    files: [{ filename: 'SKILL.md', content: 'Review code.' }],
    share: [{ type: 'user', id: 'member-one' }, { type: 'team', id: 'team-one' }, { type: 'organization' }],
  };
  await client.skills.create(skill);
  await client.bots.create({ name: 'Review', compactAtTokens: 100_000 });
  await client.bots.update('bot-one', { compactAtTokens: null });
  await client.bots.update('bot-one', {});
  assert.equal(requests[0].method, 'POST');
  assert.equal(new URL(requests[0].url).pathname, '/v1/skills');
  assert.deepEqual(JSON.parse(requests[0].body), skill);
  assert.deepEqual(JSON.parse(requests[1].body), { name: 'Review', compactAtTokens: 100_000 });
  assert.equal(requests[2].method, 'PATCH');
  assert.equal(new URL(requests[2].url).pathname, '/v1/bots/bot-one');
  assert.deepEqual(JSON.parse(requests[2].body), { compactAtTokens: null });
  assert.deepEqual(JSON.parse(requests[3].body), {});
});

test('every public operation is mapped to a generated client method', {
  skip: allowPendingScalarMappings,
}, () => {
  validateCoverage(schema, config);
  const { client } = mockClient();
  const camelCase = (name) => name.replace(/_([a-z0-9])/g, (_, letter) => letter.toUpperCase());

  function checkResources(resources, parent, parentName) {
    for (const [name, resource] of Object.entries(resources)) {
      const property = camelCase(name);
      const generated = parent?.[property];
      const resourceName = parentName ? `${parentName}.${property}` : property;
      for (const method of Object.keys(resource.methods ?? {})) {
        // The TypeScript emitter capitalizes URL in generated method names.
        const methodName = camelCase(method).replace(/Url(?=[A-Z]|$)/g, 'URL');
        assert.equal(typeof generated?.[methodName], 'function', `${resourceName}.${methodName}`);
      }
      checkResources(resource.subresources ?? {}, generated, resourceName);
    }
  }

  checkResources(config.resources, client, '');
});

test('ESM and CommonJS entry points load with generated version metadata', async () => {
  assert.equal(typeof Tembo, 'function');
  assert.equal(typeof require('../dist/cjs/index.js').Tembo, 'function');
  const { VERSION } = await import('../dist/esm/version.js');
  assert.equal(typeof VERSION, 'string');
  assert.match(VERSION, /^\d+\.\d+\.\d+/);
});

test('production default URL, bearer authentication and pagination query are serialized', async () => {
  const { client, requests } = mockClient();
  await client.models.list({ limit: 2 });
  assert.equal(config.environments.production, 'https://api.tembo.io');
  assert.equal(requests[0].url, 'https://api.tembo.io/v1/models?limit=2');
  assert.equal(requests[0].headers.get('authorization'), 'Bearer test-key');
  assert.equal(requests[0].method, 'GET');
});

test('session listing serializes both Bot filter values and omits the unset filter', async () => {
  const { client, requests } = mockClient();
  await client.sessions.list({ startedByBot: true });
  await client.sessions.list({ startedByBot: false });
  await client.sessions.list();
  assert.deepEqual(
    requests.map(({ url }) => new URL(url).searchParams.get('startedByBot')),
    ['true', 'false', null],
  );
});

test('Bot MCP server operations preserve the Bot and server path scopes', async () => {
  const { client, requests } = mockClient({ items: [] });
  await client.bots.mcpServers.list('bot/one');
  await client.bots.mcpServers.tools.list('server/two', { botId: 'bot/one' });
  await client.bots.mcpServers.remove('server/two', { botId: 'bot/one' });
  assert.deepEqual(
    requests.map(({ method, url }) => [method, new URL(url).pathname]),
    [
      ['GET', '/v1/bots/bot%2Fone/mcp-servers'],
      ['GET', '/v1/bots/bot%2Fone/mcp-servers/server%2Ftwo/tools'],
      ['DELETE', '/v1/bots/bot%2Fone/mcp-servers/server%2Ftwo'],
    ],
  );
  assert.ok(requests.every(({ body }) => body === ''));
});

test('drafting a Bot sends the source session and preserves the returned draft', async () => {
  const draft = { name: 'Release maintainer', projectId: null, instructions: 'Verify each release.' };
  const { client, requests } = mockClient(draft);
  assert.deepEqual(await client.bots.draftFromSession({ sessionId: 'source-session' }), draft);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].method, 'POST');
  assert.equal(new URL(requests[0].url).pathname, '/v1/bots/draft-from-session');
  assert.deepEqual(JSON.parse(requests[0].body), { sessionId: 'source-session' });
});

test('automation instructions and message richContent remain objects on the wire', async () => {
  const { client, requests } = mockClient();
  await client.automations.create({ instructions: document });
  await client.messages.create({ sessionId: 'test-session', content: 'Hello', richContent: document });
  assert.equal(new URL(requests[0].url).pathname, '/v1/automations');
  assert.deepEqual(JSON.parse(requests[0].body), { instructions: document });
  assert.deepEqual(JSON.parse(requests[1].body), {
    sessionId: 'test-session',
    content: 'Hello',
    richContent: document,
  });
  assert.equal(requests[0].method, 'POST');
  assert.equal(requests[1].method, 'POST');
  assert.equal(requests[1].headers.get('content-type'), 'application/json');
});

test('responses pass through without renaming fields', async () => {
  const body = { id: 'test-session', richContent: document, pullRequests: [], durationMs: 42 };
  const { client } = mockClient(body);
  assert.deepEqual(await client.sessions.retrieve('test-session'), body);
});

test('base URL can be overridden and path parameters are escaped', async () => {
  const { client, requests } = mockClient({}, 200, { baseURL: 'https://example.invalid/public-api/' });
  await client.sessions.retrieve('identifier/with space');
  assert.equal(requests[0].url, 'https://example.invalid/public-api/v1/sessions/identifier%2Fwith%20space');
});

test('HTTP failures become typed errors without retries', async () => {
  for (const [status, ErrorType] of [
    [401, AuthenticationError],
    [400, BadRequestError],
  ]) {
    const { client, requests } = mockClient({ error: 'Test failure' }, status);
    await assert.rejects(
      () => client.models.list(),
      (error) => error instanceof ErrorType && error.status === status,
    );
    assert.equal(requests.length, 1);
  }
});

test('publishing uses the Scalar release workflow and trusted publishing', () => {
  assert.equal(packageJson.name, '@tembo-io/sdk');
  assert.deepEqual(Object.keys(config.targets), ['typescript']);
  assert.deepEqual(config.targets.typescript.destinations.production, { repo: 'tembo/sdk', branch: 'main' });
  assert.equal(config.targets.typescript.publish.npm, true);
  assert.equal(existsSync(new URL('../.github/workflows/publish-npm.yml', import.meta.url)), false);
  const workflow = readFileSync(new URL('../.github/workflows/release-please.yml', import.meta.url), 'utf8');
  assert.match(workflow, /^  publish:/m);
  assert.match(workflow, /id-token: write/);
  assert.match(workflow, /release:\s*types: \[published\]/);
  assert.match(workflow, /needs\.release\.outputs\.tag_name != ''/);
  assert.match(workflow, /ref: \$\{\{ needs\.release\.outputs\.tag_name \}\}/);
  assert.match(workflow, /npm install -g npm@11/);
  assert.doesNotMatch(workflow, /secrets\.NPM_TOKEN/);
});

test('pending scalar-next mappings are validated against production', () => {
  const workflow = readFileSync(new URL('../.github/workflows/contract-tests.yml', import.meta.url), 'utf8');
  assert.match(workflow, /ALLOW_PENDING_SCALAR_MAPPINGS/);
  assert.match(workflow, /push:\n    branches: \[main, scalar-next\]/);
  assert.match(workflow, /github\.base_ref == 'scalar-next'/);
  assert.match(workflow, /node scripts\/refresh-schema\.mjs/);
});

test('browser builds map every generated WebSocket adapter to its browser variant', () => {
  const adapters = [];
  const visit = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = `${dir}/${entry.name}`;
      if (entry.isDirectory()) visit(path);
      else if (entry.name === 'ws-browser.ts')
        adapters.push(path.slice('src/'.length, -'-browser.ts'.length));
    }
  };
  visit('src');
  for (const adapter of adapters) {
    for (const format of ['esm', 'cjs']) {
      assert.equal(
        packageJson.browser?.[`./dist/${format}/${adapter}.js`],
        `./dist/${format}/${adapter}-browser.js`,
        `package.json "browser" must map ${format} ${adapter}.js`,
      );
    }
  }
  assert.equal(packageJson.browser?.ws, false);
  for (const [from, to] of Object.entries(packageJson.browser ?? {})) {
    if (from === 'ws') continue;
    for (const target of [from, to]) {
      const source = target.replace(/^\.\/dist\/(esm|cjs)\//, 'src/').replace(/\.js$/, '.ts');
      assert.ok(existsSync(source), `package.json "browser" maps ${target}, but ${source} does not exist`);
    }
  }
  const commonJsManifest = JSON.parse(readFileSync(new URL('../dist/cjs/package.json', import.meta.url)));
  for (const adapter of adapters) {
    assert.equal(commonJsManifest.browser?.[`./${adapter}.js`], `./${adapter}-browser.js`);
  }
});

test('Bot templates serialize discovery pagination, template paths and template-based creation', async () => {
  const { client, requests } = mockClient();
  await client.bots.templates.list({ cursor: 'polish-engineer', limit: 2 });
  await client.bots.templates.retrieve('template/one');
  await client.bots.create({ projectId: 'project-one', templateId: 'polish-engineer' });
  await client.bots.create({ projectId: 'project-one', name: 'My Bot' });
  await client.bots.create({ templateId: 'polish-engineer' });
  await client.bots.create({ name: 'Projectless Bot', projectId: null });
  await client.bots.update('bot-one', { projectId: null });
  const collection = new URL(requests[0].url);
  assert.equal(collection.pathname, '/v1/bots/templates');
  assert.equal(collection.searchParams.get('cursor'), 'polish-engineer');
  assert.equal(collection.searchParams.get('limit'), '2');
  assert.equal(new URL(requests[1].url).pathname, '/v1/bots/templates/template%2Fone');
  assert.equal(requests[2].method, 'POST');
  assert.deepEqual(JSON.parse(requests[2].body), {
    projectId: 'project-one',
    templateId: 'polish-engineer',
  });
  assert.deepEqual(JSON.parse(requests[3].body), { projectId: 'project-one', name: 'My Bot' });
  assert.deepEqual(JSON.parse(requests[4].body), { templateId: 'polish-engineer' });
  assert.deepEqual(JSON.parse(requests[5].body), { name: 'Projectless Bot', projectId: null });
  assert.equal(requests[6].method, 'PATCH');
  assert.equal(new URL(requests[6].url).pathname, '/v1/bots/bot-one');
  assert.deepEqual(JSON.parse(requests[6].body), { projectId: null });
});

test('the generated Bot create example sends a valid named or template request', async () => {
  const reference = readFileSync(new URL('../api.md', import.meta.url), 'utf8');
  const section = reference.split('### Create a Bot\n')[1]?.split('\n### ')[0];
  const snippet = section?.match(/```ts\n([\s\S]*?)```/)?.[1];
  assert.ok(snippet, 'Bot create example must be executable');
  const { client, requests } = mockClient();
  await new Function('client', `return (async () => { ${snippet} })()`)(client);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].method, 'POST');
  assert.equal(new URL(requests[0].url).pathname, '/v1/bots');
  const body = JSON.parse(requests[0].body);
  const templateIds =
    schema.paths['/v1/bots'].post.requestBody.content['application/json'].schema.properties.templateId.enum;
  assert.ok(body.name || templateIds.includes(body.templateId), 'Creation needs a name or a known template');
});
