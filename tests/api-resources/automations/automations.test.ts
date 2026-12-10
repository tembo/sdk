// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource automations', () => {
  smokeCase(
    'automations.list:required',
    { operation: 'list', path: '/v1/automations' },
    'list: only required params',
    async () => {
      const automation = await client.automations.list({
        limit: 50,
      });
    },
  );
  smokeCase(
    'automations.list:all',
    { operation: 'list', path: '/v1/automations' },
    'list: required and optional params',
    async () => {
      const automation = await client.automations.list({
        cursor: 'cursor',
        limit: 50,
        teamId: 'teamId',
        ids: 'ids',
        search: 'search',
        archived: true,
        sort: 'latestRun',
        status: 'status',
        integration: 'integration',
        author: 'author',
      });
    },
  );
  smokeCase(
    'automations.create:required',
    { operation: 'create', path: '/v1/automations' },
    'create: only required params',
    async () => {
      const automation = await client.automations.create({});
    },
  );
  smokeCase(
    'automations.create:all',
    { operation: 'create', path: '/v1/automations' },
    'create: required and optional params',
    async () => {
      const automation = await client.automations.create({
        name: 'x',
        instructions: {
          type: 'doc',
          content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hello' }] }],
        },
        mcpServers: ['x'],
        agent: 'x',
        agentOptions: {},
        inferenceSource: 'personal',
        sandboxSize: 'nano',
        projectId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        artifactType: 'PullRequest',
        repositoryIds: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'],
        triggers: [
          {
            name: 'x',
          },
        ],
        schedules: [
          {
            cron: 'x',
          },
        ],
        templateName: 'addTestCoverage',
        sourceAgentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'automations.retrieve:single',
    { operation: 'retrieve', path: '/v1/automations/{agentId}' },
    'retrieve',
    async () => {
      const automation = await client.automations.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'automations.update:required',
    { operation: 'update', path: '/v1/automations/{agentId}' },
    'update: only required params',
    async () => {
      const automation = await client.automations.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {});
    },
  );
  smokeCase(
    'automations.update:all',
    { operation: 'update', path: '/v1/automations/{agentId}' },
    'update: required and optional params',
    async () => {
      const automation = await client.automations.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        expectedUpdatedAt: '2024-01-01T00:00:00.000Z',
        name: 'x',
        key: 'x',
        instructions: {
          type: 'doc',
          content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hello' }] }],
        },
        mcpServers: ['x'],
        agent: 'x',
        agentOptions: {},
        inferenceSource: 'personal',
        userState: {},
        sandboxSize: 'nano',
        projectId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        templateId: '',
        script: '',
        artifactType: 'PullRequest',
        repositoryIds: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'],
        enabled: false,
        archived: false,
      });
    },
  );
  smokeCase(
    'automations.delete:single',
    { operation: 'delete', path: '/v1/automations/{agentId}' },
    'delete',
    async () => {
      const automation = await client.automations.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
});
