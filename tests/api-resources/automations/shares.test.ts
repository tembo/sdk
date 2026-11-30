// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource shares', () => {
  smokeCase(
    'automations.shares.list:required',
    { operation: 'list', path: '/v1/automations/{agentId}/sharing' },
    'list: only required params',
    async () => {
      const share = await client.automations.shares.list('agentId', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'automations.shares.list:all',
    { operation: 'list', path: '/v1/automations/{agentId}/sharing' },
    'list: required and optional params',
    async () => {
      const share = await client.automations.shares.list('agentId', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'automations.shares.create:single',
    { operation: 'create', path: '/v1/automations/{agentId}/sharing' },
    'create',
    async () => {
      const share = await client.automations.shares.create('agentId', {
        type: 'user',
        id: 'x',
      });
    },
  );
  smokeCase(
    'automations.shares.delete:single',
    { operation: 'delete', path: '/v1/automations/{agentId}/sharing/{shareId}' },
    'delete',
    async () => {
      const share = await client.automations.shares.delete('shareId', {
        agentId: 'agentId',
      });
    },
  );
});
