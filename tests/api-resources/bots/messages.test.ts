// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource messages', () => {
  smokeCase(
    'bots.messages.list:required',
    { operation: 'list', path: '/v1/bots/{botId}/messages' },
    'list: only required params',
    async () => {
      const message = await client.bots.messages.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.messages.list:all',
    { operation: 'list', path: '/v1/bots/{botId}/messages' },
    'list: required and optional params',
    async () => {
      const message = await client.bots.messages.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.messages.create:required',
    { operation: 'create', path: '/v1/bots/{botId}/messages' },
    'create: only required params',
    async () => {
      const message = await client.bots.messages.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        content: 'x',
      });
    },
  );
  smokeCase(
    'bots.messages.create:all',
    { operation: 'create', path: '/v1/bots/{botId}/messages' },
    'create: required and optional params',
    async () => {
      const message = await client.bots.messages.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        questionReply: {
          messageId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
          answer: {
            kind: 'choices',
            answers: [
              {
                selected: [0],
              },
            ],
          },
        },
        content: 'x',
        delivery: 'steer',
      });
    },
  );
});
