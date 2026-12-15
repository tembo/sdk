// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../../smoke-support';

describe.concurrent('resource mcpServers', () => {
  smokeCase(
    'bots.mcpServers.list:single',
    { operation: 'list', path: '/v1/bots/{botId}/mcp-servers' },
    'list',
    async () => {
      const mcpServer = await client.bots.mcpServers.list('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'bots.mcpServers.remove:single',
    { operation: 'remove', path: '/v1/bots/{botId}/mcp-servers/{serverId}' },
    'remove',
    async () => {
      const mcpServer = await client.bots.mcpServers.remove('serverId', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
});
