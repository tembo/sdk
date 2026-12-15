// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource mcpRequests', () => {
  smokeCase(
    'bots.mcpRequests.list:single',
    { operation: 'list', path: '/v1/bots/{botId}/mcp-requests' },
    'list',
    async () => {
      const mcpRequest = await client.bots.mcpRequests.list('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'bots.mcpRequests.enable:single',
    { operation: 'enable', path: '/v1/bots/{botId}/mcp-requests/{requestId}/enable' },
    'enable',
    async () => {
      const mcpRequest = await client.bots.mcpRequests.enable('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'bots.mcpRequests.remove:single',
    { operation: 'remove', path: '/v1/bots/{botId}/mcp-requests/{requestId}/remove' },
    'remove',
    async () => {
      const mcpRequest = await client.bots.mcpRequests.remove('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'bots.mcpRequests.connect:required',
    { operation: 'connect', path: '/v1/bots/{botId}/mcp-requests/{requestId}/connect' },
    'connect: only required params',
    async () => {
      const mcpRequest = await client.bots.mcpRequests.connect('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'bots.mcpRequests.connect:all',
    { operation: 'connect', path: '/v1/bots/{botId}/mcp-requests/{requestId}/connect' },
    'connect: required and optional params',
    async () => {
      const mcpRequest = await client.bots.mcpRequests.connect('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        apiKey: '',
      });
    },
  );
  smokeCase(
    'bots.mcpRequests.dismiss:single',
    { operation: 'dismiss', path: '/v1/bots/{botId}/mcp-requests/{requestId}/dismiss' },
    'dismiss',
    async () => {
      const mcpRequest = await client.bots.mcpRequests.dismiss('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
});
