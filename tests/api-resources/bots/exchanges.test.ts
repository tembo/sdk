// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource exchanges', () => {
  smokeCase(
    'bots.exchanges.list:required',
    { operation: 'list', path: '/v1/bots/{botId}/exchanges/{peerId}' },
    'list: only required params',
    async () => {
      const exchange = await client.bots.exchanges.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.exchanges.list:all',
    { operation: 'list', path: '/v1/bots/{botId}/exchanges/{peerId}' },
    'list: required and optional params',
    async () => {
      const exchange = await client.bots.exchanges.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
});
