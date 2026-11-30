// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource shares', () => {
  smokeCase(
    'projects.shares.list:required',
    { operation: 'list', path: '/v1/projects/{projectId}/sharing' },
    'list: only required params',
    async () => {
      const share = await client.projects.shares.list('projectId', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'projects.shares.list:all',
    { operation: 'list', path: '/v1/projects/{projectId}/sharing' },
    'list: required and optional params',
    async () => {
      const share = await client.projects.shares.list('projectId', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'projects.shares.create:single',
    { operation: 'create', path: '/v1/projects/{projectId}/sharing' },
    'create',
    async () => {
      const share = await client.projects.shares.create('projectId', {
        type: 'user',
        id: 'x',
      });
    },
  );
  smokeCase(
    'projects.shares.delete:single',
    { operation: 'delete', path: '/v1/projects/{projectId}/sharing/{shareId}' },
    'delete',
    async () => {
      const share = await client.projects.shares.delete('shareId', {
        projectId: 'projectId',
      });
    },
  );
});
