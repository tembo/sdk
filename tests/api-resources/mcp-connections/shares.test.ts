// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource shares', () => {
  smokeCase(
    'mcpConnections.shares.list:required',
    { operation: 'list', path: '/v1/mcp-connections/{mcpConnectionId}/sharing' },
    'list: only required params',
    async () => {
      const share = await client.mcpConnections.shares.list('mcpConnectionId', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'mcpConnections.shares.list:all',
    { operation: 'list', path: '/v1/mcp-connections/{mcpConnectionId}/sharing' },
    'list: required and optional params',
    async () => {
      const share = await client.mcpConnections.shares.list('mcpConnectionId', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'mcpConnections.shares.create:single',
    { operation: 'create', path: '/v1/mcp-connections/{mcpConnectionId}/sharing' },
    'create',
    async () => {
      const share = await client.mcpConnections.shares.create('mcpConnectionId', {
        type: 'user',
        id: 'x',
      });
    },
  );
  smokeCase(
    'mcpConnections.shares.delete:single',
    { operation: 'delete', path: '/v1/mcp-connections/{mcpConnectionId}/sharing/{shareId}' },
    'delete',
    async () => {
      const share = await client.mcpConnections.shares.delete('shareId', {
        mcpConnectionId: 'mcpConnectionId',
      });
    },
  );
});
