// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource routines', () => {
  smokeCase(
    'bots.routines.list:required',
    { operation: 'list', path: '/v1/bots/{botId}/routines' },
    'list: only required params',
    async () => {
      const routine = await client.bots.routines.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.routines.list:all',
    { operation: 'list', path: '/v1/bots/{botId}/routines' },
    'list: required and optional params',
    async () => {
      const routine = await client.bots.routines.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.routines.create:single',
    { operation: 'create', path: '/v1/bots/{botId}/routines' },
    'create',
    async () => {
      const routine = await client.bots.routines.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        name: 'x',
        instructions: 'x',
        schedule: {
          type: 'once',
          runAt: '2024-01-01T00:00:00.000Z',
        },
      });
    },
  );
  smokeCase(
    'bots.routines.update:single',
    { operation: 'update', path: '/v1/bots/{botId}/routines/{routineId}' },
    'update',
    async () => {
      const routine = await client.bots.routines.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        paused: false,
      });
    },
  );
  smokeCase(
    'bots.routines.delete:single',
    { operation: 'delete', path: '/v1/bots/{botId}/routines/{routineId}' },
    'delete',
    async () => {
      const routine = await client.bots.routines.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
});
