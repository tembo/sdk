// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource shares', () => {
  smokeCase(
    'integrations.shares.list:required',
    { operation: 'list', path: '/v1/integrations/{integrationId}/sharing' },
    'list: only required params',
    async () => {
      const share = await client.integrations.shares.list('integrationId', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'integrations.shares.list:all',
    { operation: 'list', path: '/v1/integrations/{integrationId}/sharing' },
    'list: required and optional params',
    async () => {
      const share = await client.integrations.shares.list('integrationId', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'integrations.shares.create:single',
    { operation: 'create', path: '/v1/integrations/{integrationId}/sharing' },
    'create',
    async () => {
      const share = await client.integrations.shares.create('integrationId', {
        type: 'user',
        id: 'x',
      });
    },
  );
  smokeCase(
    'integrations.shares.delete:single',
    { operation: 'delete', path: '/v1/integrations/{integrationId}/sharing/{shareId}' },
    'delete',
    async () => {
      const share = await client.integrations.shares.delete('shareId', {
        integrationId: 'integrationId',
      });
    },
  );
});
