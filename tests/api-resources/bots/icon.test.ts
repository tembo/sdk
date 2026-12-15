// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource icon', () => {
  smokeCase(
    'bots.icon.retrieve:single',
    { operation: 'retrieve', path: '/v1/bots/{botId}/icon' },
    'retrieve',
    async () => {
      const icon = await client.bots.icon.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'bots.icon.update:single',
    { operation: 'update', path: '/v1/bots/{botId}/icon' },
    'update',
    async () => {
      const icon = await client.bots.icon.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        file: new File(['file'], 'file'),
      });
    },
  );
  smokeCase(
    'bots.icon.delete:single',
    { operation: 'delete', path: '/v1/bots/{botId}/icon' },
    'delete',
    async () => {
      const icon = await client.bots.icon.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
});
