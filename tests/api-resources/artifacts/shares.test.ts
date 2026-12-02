// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource shares', () => {
  smokeCase(
    'artifacts.shares.list:required',
    { operation: 'list', path: '/v1/artifacts/{artifactId}/sharing' },
    'list: only required params',
    async () => {
      const share = await client.artifacts.shares.list('artifactId', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'artifacts.shares.list:all',
    { operation: 'list', path: '/v1/artifacts/{artifactId}/sharing' },
    'list: required and optional params',
    async () => {
      const share = await client.artifacts.shares.list('artifactId', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'artifacts.shares.create:single',
    { operation: 'create', path: '/v1/artifacts/{artifactId}/sharing' },
    'create',
    async () => {
      const share = await client.artifacts.shares.create('artifactId', {
        type: 'user',
        id: 'x',
      });
    },
  );
  smokeCase(
    'artifacts.shares.delete:single',
    { operation: 'delete', path: '/v1/artifacts/{artifactId}/sharing/{shareId}' },
    'delete',
    async () => {
      const share = await client.artifacts.shares.delete('shareId', {
        artifactId: 'artifactId',
      });
    },
  );
});
