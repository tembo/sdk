// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource bots', () => {
  smokeCase(
    'bots.list:required',
    { operation: 'list', path: '/v1/bots' },
    'list: only required params',
    async () => {
      const bot = await client.bots.list({
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.list:all',
    { operation: 'list', path: '/v1/bots' },
    'list: required and optional params',
    async () => {
      const bot = await client.bots.list({
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.create:required',
    { operation: 'create', path: '/v1/bots' },
    'create: only required params',
    async () => {
      const bot = await client.bots.create();
    },
  );
  smokeCase(
    'bots.create:all',
    { operation: 'create', path: '/v1/bots' },
    'create: required and optional params',
    async () => {
      const bot = await client.bots.create({ projectId: 'project-id', name: 'My Bot' });
    },
  );
  smokeCase(
    'bots.retrieve:single',
    { operation: 'retrieve', path: '/v1/bots/{botId}' },
    'retrieve',
    async () => {
      const bot = await client.bots.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'bots.update:required',
    { operation: 'update', path: '/v1/bots/{botId}' },
    'update: only required params',
    async () => {
      const bot = await client.bots.update('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'bots.update:all',
    { operation: 'update', path: '/v1/bots/{botId}' },
    'update: required and optional params',
    async () => {
      const bot = await client.bots.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        model: '',
        effort: 'low',
        fastMode: false,
        instructions: '',
        name: 'x',
        look: {
          kind: 'head',
          shape: 'orb',
          color: '#E5484D',
        },
        projectId: 'x',
      });
    },
  );
  smokeCase('bots.delete:single', { operation: 'delete', path: '/v1/bots/{botId}' }, 'delete', async () => {
    const bot = await client.bots.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
  });
  smokeCase('bots.stop:single', { operation: 'stop', path: '/v1/bots/{botId}/stop' }, 'stop', async () => {
    const bot = await client.bots.stop('7c9e6679-7425-40de-944b-e07fc1f90ae7');
  });
  smokeCase(
    'bots.draftFromSession:single',
    { operation: 'draftFromSession', path: '/v1/bots/draft-from-session' },
    'draftFromSession',
    async () => {
      const bot = await client.bots.draftFromSession({
        sessionId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'bots.resume:single',
    { operation: 'resume', path: '/v1/bots/{botId}/resume' },
    'resume',
    async () => {
      const bot = await client.bots.resume('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
});
