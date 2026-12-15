// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource shares', () => {
  smokeCase(
    'bots.shares.list:required',
    { operation: 'list', path: '/v1/bots/{botId}/sharing' },
    'list: only required params',
    async () => {
      const share = await client.bots.shares.list('botId', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.shares.list:all',
    { operation: 'list', path: '/v1/bots/{botId}/sharing' },
    'list: required and optional params',
    async () => {
      const share = await client.bots.shares.list('botId', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.shares.create:single',
    { operation: 'create', path: '/v1/bots/{botId}/sharing' },
    'create',
    async () => {
      const share = await client.bots.shares.create('botId', {
        type: 'user',
        id: 'x',
      });
    },
  );
  smokeCase(
    'bots.shares.delete:single',
    { operation: 'delete', path: '/v1/bots/{botId}/sharing/{shareId}' },
    'delete',
    async () => {
      const share = await client.bots.shares.delete('shareId', {
        botId: 'botId',
      });
    },
  );
});
