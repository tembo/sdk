import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { contractHash, validateCoverage } from '../scripts/schema-contract.mjs';

const source = {
  openapi: '3.1.0',
  paths: { '/v1/models': { get: { description: 'Models' } }, '/agent': { post: { default: 'timestamp' } } },
  components: { schemas: { Model: { type: 'object' } } },
};
const config = { resources: { models: { methods: { list: 'get /v1/models' } } } };

test('schema comparison ignores key order and non-v1 timestamp churn', () => {
  const next = structuredClone(source);
  next.paths['/agent'].post.default = 'new timestamp';
  assert.equal(contractHash(source), contractHash(next));
  assert.equal(
    contractHash(source),
    contractHash({ components: source.components, paths: source.paths, openapi: source.openapi }),
  );
});

test('schema comparison preserves v1 documentation and component changes', () => {
  for (const change of [
    (next) => {
      next.paths['/v1/models'].get.description = 'New documentation';
    },
    (next) => {
      next.components.schemas.Model.type = 'string';
    },
  ]) {
    const next = structuredClone(source);
    change(next);
    assert.notEqual(contractHash(source), contractHash(next));
  }
});

test('unmapped or removed operations stop generation instead of dropping endpoints', () => {
  validateCoverage(source, config);
  const added = structuredClone(source);
  added.paths['/v1/models'].post = {};
  assert.throws(() => validateCoverage(added, config));
  assert.throws(() => validateCoverage({ paths: {} }, config));
});

test('SDK mappings cover current manually reviewed operations', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const publicOperations = {
    paths: {
      '/v1/users/me': { get: {} },
      '/v1/users/{userId}': { get: {} },
      '/v1/users/{userId}/settings': { get: {}, patch: {} },
      '/v1/users/{userId}/connected-accounts': { get: {} },
      '/v1/users/{userId}/connected-accounts/{connectedAccountId}': { get: {} },
      '/v1/users/{userId}/subscriptions': { get: {} },
      '/v1/users/{userId}/environment-variables': { get: {}, post: {} },
      '/v1/users/{userId}/environment-variables/{environmentVariableId}': { delete: {} },
      '/v1/users/{userId}/profile-picture': { get: {}, put: {}, delete: {} },
      '/v1/sessions/{sessionId}/fork': { post: {} },
      '/v1/runtimes': { get: {} },
    },
  };
  validateCoverage(publicOperations, {
    resources: {
      users: sdkConfig.resources.users,
      sessions: { methods: { fork: sdkConfig.resources.sessions.methods.fork } },
      runtimes: sdkConfig.resources.runtimes,
    },
  });
  assert.equal(sdkConfig.resources.users.subresources.settings.methods.update.bodyParamName, 'body');
  assert.equal(sdkConfig.resources.sessions.methods.fork.bodyParamName, 'body');
});

test('budget mappings cover the deployed operations and preserve write bodies', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const schema = JSON.parse(readFileSync(new URL('../openapi/openapi.json', import.meta.url)));
  const { budgets } = sdkConfig.resources;
  const collection = '/v1/budgets';
  const item = '/v1/budgets/{budgetId}';
  validateCoverage(
    { paths: { [collection]: schema.paths[collection], [item]: schema.paths[item] } },
    { resources: { budgets } },
  );
  for (const [method, verb, path] of [
    ['create', 'post', collection],
    ['update', 'patch', item],
  ]) {
    const mapping = budgets.methods[method];
    assert.ok(schema.paths[path][verb].requestBody.content['application/json']);
    assert.equal(mapping.verb, verb);
    assert.equal(mapping.path, path);
    assert.equal(mapping.bodyParamName, 'body');
  }
});

test('subscription mappings cover user and organization reads without removed reset routes', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  for (const { resourceName, identifier } of [
    { resourceName: 'organizations', identifier: 'organizationId' },
    { resourceName: 'users', identifier: 'userId' },
  ]) {
    const subscriptions = sdkConfig.resources[resourceName].subresources.subscriptions;
    const prefix = `/v1/${resourceName}/{${identifier}}/subscriptions`;
    validateCoverage({ paths: { [prefix]: { get: {} } } }, { resources: { subscriptions } });
    assert.equal(subscriptions.methods.reset, undefined);
  }
  const validate = sdkConfig.resources.organizations.subresources.settings.methods.validate_credentials;
  assert.equal(validate.bodyParamName, 'body');
  assert.equal(validate.path, '/v1/organizations/{organizationId}/settings/validate-credentials');
});

test('automation content revision mappings cover reads and preserve the restore request body', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const contentRevisions = sdkConfig.resources.automations.subresources.content_revisions;
  assert.ok(contentRevisions);
  const prefix = '/v1/automations/{agentId}/content-revisions';
  validateCoverage(
    {
      paths: {
        [prefix]: { get: {} },
        [`${prefix}/{version}`]: { get: {} },
        [`${prefix}/{version}/restore`]: { post: {} },
      },
    },
    { resources: { contentRevisions } },
  );
  assert.equal(contentRevisions.methods.restore.kind, 'http');
  assert.equal(contentRevisions.methods.restore.verb, 'post');
  assert.equal(contentRevisions.methods.restore.path, `${prefix}/{version}/restore`);
  assert.equal(contentRevisions.methods.restore.bodyParamName, 'body');
});

test('artifact mappings cover output downloads, sharing, and comments', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const { artifacts } = sdkConfig.resources;
  const prefix = '/v1/artifacts/{artifactId}';
  validateCoverage(
    {
      paths: {
        '/v1/artifacts': { get: {}, post: {} },
        '/v1/artifacts/outputs': { get: {} },
        '/v1/artifacts/assets/{assetId}': { get: {} },
        [prefix]: { get: {}, delete: {} },
        [`${prefix}/output`]: { get: {} },
        [`${prefix}/content`]: { get: {} },
        [`${prefix}/download`]: { post: {} },
        [`${prefix}/sharing`]: { get: {}, post: {} },
        [`${prefix}/sharing/{shareId}`]: { delete: {} },
        [`${prefix}/comments`]: { get: {}, post: {} },
        [`${prefix}/comments/{commentId}`]: { patch: {} },
      },
    },
    { resources: { artifacts } },
  );
  assert.deepEqual(artifacts.subresources.shares.methods.create, {
    kind: 'http',
    endpoint: `post ${prefix}/sharing`,
    verb: 'post',
    path: `${prefix}/sharing`,
    bodyParamName: 'body',
  });
  const { list, create, update } = artifacts.subresources.comments.methods;
  assert.equal(list, `get ${prefix}/comments`);
  assert.deepEqual(
    [create, update].map(({ kind, verb, path, bodyParamName }) => [kind, verb, path, bodyParamName]),
    [
      ['http', 'post', `${prefix}/comments`, 'body'],
      ['http', 'patch', `${prefix}/comments/{commentId}`, 'body'],
    ],
  );
});

test('skills marketplace mappings cover catalog reads separately from organization skills', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const marketplace = sdkConfig.resources.skills.subresources?.marketplace;
  assert.ok(marketplace);
  validateCoverage(
    {
      paths: {
        '/v1/skills/marketplace': { get: {} },
        '/v1/skills/marketplace/{skillId}': { get: {} },
      },
    },
    { resources: { marketplace } },
  );
  assert.equal(sdkConfig.resources.skills.methods.retrieve, 'get /v1/skills/{skillId}');
});

test('integration mappings cover management routes and preserve request bodies', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const integrations = sdkConfig.resources.integrations;
  const prefix = '/v1/integrations/{integrationId}';
  validateCoverage(
    {
      paths: {
        '/v1/integrations': { get: {}, post: {} },
        '/v1/integrations/sync': { post: {} },
        '/v1/integrations/sync/status': { get: {} },
        '/v1/integrations/providers': { get: {} },
        '/v1/integrations/providers/snyk/organizations': { post: {} },
        '/v1/integrations/triggers': { get: {} },
        [`${prefix}/triggers/{triggerName}`]: { get: {} },
        [`${prefix}/triggers/{triggerName}/filter-options/{field}`]: { get: {} },
        [prefix]: { get: {}, patch: {}, delete: {} },
        [`${prefix}/authorize`]: { post: {} },
        [`${prefix}/test`]: { post: {} },
        [`${prefix}/sync`]: { post: {} },
        [`${prefix}/rate-limit`]: { get: {} },
        [`${prefix}/sentry-environments`]: { get: {} },
        [`${prefix}/slack-channels`]: { get: {} },
        [`${prefix}/sharing`]: { get: {}, post: {} },
        [`${prefix}/sharing/{shareId}`]: { delete: {} },
      },
    },
    { resources: { integrations } },
  );
  for (const method of [
    integrations.methods.create,
    integrations.methods.update,
    integrations.methods.sync,
    integrations.methods.sync_all,
    integrations.subresources.providers.methods.discover_snyk_organizations,
  ]) {
    assert.equal(method.kind, 'http');
    assert.equal(method.bodyParamName, 'body');
  }
});

test('public live mappings use a WebSocket handshake and repository updates preserve request bodies', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const live = sdkConfig.resources.live;
  const repositories = sdkConfig.resources.repositories;
  validateCoverage(
    {
      paths: {
        '/v1/live': { get: {}, post: {} },
        '/v1/repositories': { get: {} },
        '/v1/repositories/{repositoryId}': { get: {}, patch: {} },
      },
    },
    { resources: { live, repositories } },
  );
  assert.equal(sdkConfig.resources.messages.subresources?.live, undefined);
  assert.equal(sdkConfig.resources.sessions.subresources?.live, undefined);
  assert.equal(live.methods.authorize.verb, 'post');
  assert.equal(live.methods.connect.kind, 'websocket');
  assert.equal(live.methods.connect.verb, 'get');
  assert.equal(repositories.methods.update.verb, 'patch');
  assert.equal(repositories.methods.update.bodyParamName, 'body');
});

test('profile picture mappings preserve request bodies', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const profilePicture = sdkConfig.resources.users.subresources.profile_picture;
  validateCoverage(
    {
      paths: {
        '/v1/users/{userId}/profile-picture': { get: {}, put: {}, delete: {} },
      },
    },
    { resources: { profilePicture } },
  );
  assert.equal(profilePicture.methods.update.verb, 'put');
  assert.equal(profilePicture.methods.update.bodyParamName, 'body');
});

test('pin and project duplicate mappings cover new routes and preserve request bodies', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const pins = sdkConfig.resources.pins;
  assert.ok(pins);
  validateCoverage(
    {
      paths: {
        '/v1/pins': { get: {}, post: {} },
        '/v1/pins/{resourceType}/{resourceId}': { patch: {}, delete: {} },
        '/v1/projects/{projectId}/duplicate': { post: {} },
      },
    },
    {
      resources: {
        pins,
        projects: { methods: { duplicate: sdkConfig.resources.projects.methods.duplicate } },
      },
    },
  );
  assert.equal(pins.methods.create.bodyParamName, 'body');
  assert.equal(pins.methods.update.verb, 'patch');
  assert.equal(pins.methods.update.path, '/v1/pins/{resourceType}/{resourceId}');
  assert.equal(pins.methods.update.bodyParamName, 'body');
  assert.equal(sdkConfig.resources.projects.methods.duplicate, 'post /v1/projects/{projectId}/duplicate');
});

test('session input, queue, and command mappings cover new routes and preserve request bodies', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const { inputs, queue, commands } = sdkConfig.resources.sessions.subresources;
  assert.ok(inputs);
  assert.ok(queue);
  assert.ok(commands);
  validateCoverage(
    {
      paths: {
        '/v1/sessions/{sessionId}/inputs': { get: {} },
        '/v1/sessions/{sessionId}/inputs/{inputId}': { patch: {} },
        '/v1/sessions/{sessionId}/queue': { put: {} },
        '/v1/sessions/{sessionId}/commands': { get: {} },
      },
    },
    { resources: { sessions: { subresources: { inputs, queue, commands } } } },
  );
  assert.equal(inputs.methods.list, 'get /v1/sessions/{sessionId}/inputs');
  assert.equal(inputs.methods.update.verb, 'patch');
  assert.equal(inputs.methods.update.path, '/v1/sessions/{sessionId}/inputs/{inputId}');
  assert.equal(inputs.methods.update.bodyParamName, 'body');
  assert.equal(queue.methods.update.verb, 'put');
  assert.equal(queue.methods.update.path, '/v1/sessions/{sessionId}/queue');
  assert.equal(queue.methods.update.bodyParamName, 'body');
  assert.equal(commands.methods.list, 'get /v1/sessions/{sessionId}/commands');
});

test('user environment variable mappings cover new routes and preserve the create request body', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const users = sdkConfig.resources.users;
  const environmentVariables = users.subresources.environment_variables;
  assert.ok(environmentVariables);
  validateCoverage(
    {
      paths: {
        '/v1/users/{userId}/environment-variables': { get: {}, post: {} },
        '/v1/users/{userId}/environment-variables/{environmentVariableId}': { delete: {} },
      },
    },
    { resources: { users: { subresources: { environment_variables: environmentVariables } } } },
  );
  assert.equal(environmentVariables.methods.list, 'get /v1/users/{userId}/environment-variables');
  assert.equal(environmentVariables.methods.create.kind, 'http');
  assert.equal(environmentVariables.methods.create.verb, 'post');
  assert.equal(environmentVariables.methods.create.path, '/v1/users/{userId}/environment-variables');
  assert.equal(environmentVariables.methods.create.bodyParamName, 'body');
  assert.equal(
    environmentVariables.methods.delete,
    'delete /v1/users/{userId}/environment-variables/{environmentVariableId}',
  );
  assert.equal(users.methods.delete, undefined);
});

test('session import mapping covers the import route and preserves the request body', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const { import: importSession } = sdkConfig.resources.sessions.methods;
  assert.ok(importSession);
  validateCoverage(
    { paths: { '/v1/sessions/import': { post: {} } } },
    { resources: { sessions: { methods: { import: importSession } } } },
  );
  assert.equal(importSession.kind, 'http');
  assert.equal(importSession.verb, 'post');
  assert.equal(importSession.path, '/v1/sessions/import');
  assert.equal(importSession.bodyParamName, 'body');
});

test('folder, organization role, artifact asset, and project defaults mappings cover new routes', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const { folders, organizations, artifacts, projects } = sdkConfig.resources;
  const roles = organizations.subresources.roles;
  validateCoverage(
    {
      paths: {
        '/v1/folders': { get: {}, post: {} },
        '/v1/folders/{folderId}': { patch: {}, delete: {} },
        '/v1/organizations/{organizationId}/roles': { get: {}, post: {} },
        '/v1/organizations/{organizationId}/roles/{roleId}': { get: {}, patch: {}, delete: {} },
        '/v1/artifacts/assets/{assetId}': { get: {} },
        '/v1/projects/defaults': { get: {} },
      },
    },
    {
      resources: {
        folders,
        organizations: { subresources: { roles } },
        artifacts: { methods: { retrieve_asset_url: artifacts.methods.retrieve_asset_url } },
        projects: { methods: { retrieve_defaults: projects.methods.retrieve_defaults } },
      },
    },
  );
  for (const method of [
    folders.methods.create,
    folders.methods.update,
    roles.methods.create,
    roles.methods.update,
  ]) {
    assert.equal(method.bodyParamName, 'body');
  }
  // Archiving a role requires a replacement role ID in the DELETE request body.
  assert.equal(roles.methods.delete.verb, 'delete');
  assert.equal(roles.methods.delete.bodyParamName, 'body');
});

test('audit log mappings cover the new list and filter routes', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const auditLogs = sdkConfig.resources.audit_logs;
  assert.ok(auditLogs);
  validateCoverage(
    {
      paths: {
        '/v1/audit-logs': { get: {} },
        '/v1/audit-logs/filters': { get: {} },
      },
    },
    { resources: { audit_logs: auditLogs } },
  );
  assert.equal(auditLogs.methods.list, 'get /v1/audit-logs');
  assert.equal(auditLogs.methods.list_filters, 'get /v1/audit-logs/filters');
});

test('organization team and session share mappings cover the new routes', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const teams = sdkConfig.resources.organizations.subresources.teams;
  const shares = sdkConfig.resources.sessions.subresources.shares;
  validateCoverage(
    {
      paths: {
        '/v1/organizations/{organizationId}/teams': { get: {}, post: {} },
        '/v1/organizations/{organizationId}/teams/{teamId}': { get: {}, patch: {}, delete: {} },
        '/v1/organizations/{organizationId}/teams/{teamId}/members': { post: {} },
        '/v1/organizations/{organizationId}/teams/{teamId}/members/{userId}': { delete: {} },
        '/v1/sessions/{sessionId}/sharing': { get: {}, post: {} },
        '/v1/sessions/{sessionId}/sharing/{shareId}': { delete: {} },
      },
    },
    { resources: { organizations: { subresources: { teams } }, sessions: { subresources: { shares } } } },
  );
  for (const method of [
    teams.methods.create,
    teams.methods.update,
    teams.methods.add_member,
    shares.methods.create,
  ]) {
    assert.equal(method.bodyParamName, 'body');
  }
});

test('automation, skill, and model share and team insight mappings cover the new routes', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const automationShares = sdkConfig.resources.automations.subresources.shares;
  const skillShares = sdkConfig.resources.skills.subresources.shares;
  const modelShares = sdkConfig.resources.models.subresources.shares;
  const insights = sdkConfig.resources.insights;
  validateCoverage(
    {
      paths: {
        '/v1/automations/{agentId}/sharing': { get: {}, post: {} },
        '/v1/automations/{agentId}/sharing/{shareId}': { delete: {} },
        '/v1/skills/{skillId}/sharing': { get: {}, post: {} },
        '/v1/skills/{skillId}/sharing/{shareId}': { delete: {} },
        '/v1/models/{modelId}/sharing': { get: {}, post: {} },
        '/v1/models/{modelId}/sharing/{shareId}': { delete: {} },
        '/v1/insights/teams': { get: {} },
      },
    },
    {
      resources: {
        automations: { subresources: { shares: automationShares } },
        skills: { subresources: { shares: skillShares } },
        models: { subresources: { shares: modelShares } },
        insights: { methods: { list_teams: insights.methods.list_teams } },
      },
    },
  );
  for (const method of [
    automationShares.methods.create,
    skillShares.methods.create,
    modelShares.methods.create,
  ]) {
    assert.equal(method.bodyParamName, 'body');
  }
});

test('memory mappings cover the new routes and preserve request bodies', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const { memories } = sdkConfig.resources;
  validateCoverage(
    {
      paths: {
        '/v1/memories': { get: {}, post: {} },
        '/v1/memories/{name}': { get: {}, patch: {}, delete: {} },
      },
    },
    { resources: { memories } },
  );
  for (const method of [memories.methods.create, memories.methods.update]) {
    assert.equal(method.bodyParamName, 'body');
  }
});

test('sharing mappings preserve the request body and scope of each resource', () => {
  const { resources } = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  for (const [resource, prefix] of [
    [resources.integrations, '/v1/integrations/{integrationId}'],
    [resources.mcp_connections, '/v1/mcp-connections/{mcpConnectionId}'],
    [resources.organizations.subresources.secrets, '/v1/organizations/{organizationId}/secrets/{secretId}'],
    [resources.projects, '/v1/projects/{projectId}'],
  ]) {
    const shares = resource.subresources.shares;
    const path = `${prefix}/sharing`;
    validateCoverage(
      { paths: { [path]: { get: {}, post: {} }, [`${path}/{shareId}`]: { delete: {} } } },
      { resources: { shares } },
    );
    assert.deepEqual(shares.methods.create, {
      kind: 'http',
      endpoint: `post ${path}`,
      verb: 'post',
      path,
      bodyParamName: 'body',
    });
  }
});

test('Bot mappings cover the public routes and carry JSON and multipart payloads', () => {
  const config = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const { bots } = config.resources;
  const schema = JSON.parse(readFileSync(new URL('../openapi/openapi.json', import.meta.url)));
  const paths = Object.fromEntries(
    Object.entries(schema.paths).filter(([path]) => path === '/v1/bots' || path.startsWith('/v1/bots/')),
  );

  assert.ok(paths['/v1/bots']);
  validateCoverage({ paths }, { resources: { bots } });

  for (const resource of [bots, ...Object.values(bots.subresources)]) {
    for (const mapping of Object.values(resource.methods)) {
      const [verb, path] = (typeof mapping === 'string' ? mapping : mapping.endpoint).split(' ');
      if (paths[path][verb].requestBody) {
        assert.equal(mapping.bodyParamName, 'body', `Request payload for ${verb} ${path}`);
        assert.equal(mapping.verb, verb);
        assert.equal(mapping.path, path);
      }
    }
  }
});

test('Bot MCP server mappings cover discovery, tools and removal', () => {
  const config = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const schema = JSON.parse(readFileSync(new URL('../openapi/openapi.json', import.meta.url)));
  const paths = Object.fromEntries(
    Object.entries(schema.paths).filter(([path]) => path.startsWith('/v1/bots/{botId}/mcp-servers')),
  );
  assert.equal(Object.keys(paths).length, 3);
  validateCoverage({ paths }, { resources: { servers: config.resources.bots.subresources.mcp_servers } });
});

test('Bot template mappings include both discovery routes without a Bot scope', () => {
  const config = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const schema = JSON.parse(readFileSync(new URL('../openapi/openapi.json', import.meta.url)));
  const paths = Object.fromEntries(
    Object.entries(schema.paths).filter(([path]) => path.startsWith('/v1/bots/templates')),
  );
  assert.equal(Object.keys(paths).length, 2);
  validateCoverage({ paths }, { resources: { templates: config.resources.bots.subresources.templates } });
  const create = schema.paths['/v1/bots'].post.requestBody.content['application/json'].schema;
  assert.ok(create.properties.templateId.enum.includes('polish-engineer'));
  assert.ok(!create.required?.includes('name'));
  assert.ok(!create.required?.includes('projectId'));
});

test('session waiting and Bot resumption mappings retain their full deployed contracts', () => {
  const sdkConfig = JSON.parse(readFileSync(new URL('../scalar.config.json', import.meta.url)));
  const schema = JSON.parse(readFileSync(new URL('../openapi/openapi.json', import.meta.url)));
  const waitPath = '/v1/sessions/{sessionId}/wait';
  const resumePath = '/v1/bots/{botId}/resume';
  validateCoverage(
    { paths: { [waitPath]: schema.paths[waitPath], [resumePath]: schema.paths[resumePath] } },
    {
      resources: {
        sessions: { methods: { wait: sdkConfig.resources.sessions.methods.wait } },
        bots: { methods: { resume: sdkConfig.resources.bots.methods.resume } },
      },
    },
  );
  const wait = schema.paths[waitPath].get;
  const timeout = wait.parameters.find((parameter) => parameter.name === 'timeoutSeconds');
  assert.deepEqual([timeout.schema.minimum, timeout.schema.default, timeout.schema.maximum], [1, 50, 240]);
  const result = wait.responses['200'].content['application/json'].schema;
  assert.deepEqual(result.properties.outcome.enum, ['finished', 'needsInput', 'timedOut']);
  assert.ok(result.required.includes('reply'));
  assert.ok(schema.paths[resumePath].post.responses['201']);
  assert.ok(schema.paths[resumePath].post.responses['409']);
});
