// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource runs', () => {
  smokeCase(
    'automations.runs.list:required',
    { operation: 'list', path: '/v1/automations/{agentId}/runs' },
    'list: only required params',
    async () => {
      const run = await client.automations.runs.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'automations.runs.list:all',
    { operation: 'list', path: '/v1/automations/{agentId}/runs' },
    'list: required and optional params',
    async () => {
      const run = await client.automations.runs.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'automations.runs.create:required',
    { operation: 'create', path: '/v1/automations/{agentId}/runs' },
    'create: only required params',
    async () => {
      const run = await client.automations.runs.create('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'automations.runs.create:all',
    { operation: 'create', path: '/v1/automations/{agentId}/runs' },
    'create: required and optional params',
    async () => {
      const run = await client.automations.runs.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {});
    },
  );
  smokeCase(
    'automations.runs.retrieve:single',
    { operation: 'retrieve', path: '/v1/automations/{agentId}/runs/{runId}' },
    'retrieve',
    async () => {
      const run = await client.automations.runs.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
});
