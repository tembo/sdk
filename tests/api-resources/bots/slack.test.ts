// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource slack', () => {
  smokeCase(
    'bots.slack.retrieve:single',
    { operation: 'retrieve', path: '/v1/bots/{botId}/slack' },
    'retrieve',
    async () => {
      const slack = await client.bots.slack.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'bots.slack.create:required',
    { operation: 'create', path: '/v1/bots/{botId}/slack' },
    'create: only required params',
    async () => {
      const slack = await client.bots.slack.create('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'bots.slack.create:all',
    { operation: 'create', path: '/v1/bots/{botId}/slack' },
    'create: required and optional params',
    async () => {
      const slack = await client.bots.slack.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        integrationId: 'x',
      });
    },
  );
  smokeCase(
    'bots.slack.delete:single',
    { operation: 'delete', path: '/v1/bots/{botId}/slack' },
    'delete',
    async () => {
      const slack = await client.bots.slack.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'bots.slack.connectConfiguration:required',
    { operation: 'connectConfiguration', path: '/v1/bots/slack/app-configuration' },
    'connectConfiguration: only required params',
    async () => {
      const slack = await client.bots.slack.connectConfiguration({
        refreshToken: 'x',
      });
    },
  );
  smokeCase(
    'bots.slack.connectConfiguration:all',
    { operation: 'connectConfiguration', path: '/v1/bots/slack/app-configuration' },
    'connectConfiguration: required and optional params',
    async () => {
      const slack = await client.bots.slack.connectConfiguration({
        refreshToken: 'x',
        integrationId: 'x',
      });
    },
  );
  smokeCase(
    'bots.slack.completeInstall:single',
    { operation: 'completeInstall', path: '/v1/bots/slack/install' },
    'completeInstall',
    async () => {
      const slack = await client.bots.slack.completeInstall({
        code: 'x',
        state: 'x',
      });
    },
  );
});
