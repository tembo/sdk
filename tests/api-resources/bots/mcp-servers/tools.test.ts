// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../../smoke-support';

describe.concurrent('resource tools', () => {
  smokeCase(
    'bots.mcpServers.tools.list:single',
    { operation: 'list', path: '/v1/bots/{botId}/mcp-servers/{serverId}/tools' },
    'list',
    async () => {
      const tool = await client.bots.mcpServers.tools.list('serverId', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
});
