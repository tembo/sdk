// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource comments', () => {
  smokeCase(
    'artifacts.comments.list:required',
    { operation: 'list', path: '/v1/artifacts/{artifactId}/comments' },
    'list: only required params',
    async () => {
      const comment = await client.artifacts.comments.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'artifacts.comments.list:all',
    { operation: 'list', path: '/v1/artifacts/{artifactId}/comments' },
    'list: required and optional params',
    async () => {
      const comment = await client.artifacts.comments.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'artifacts.comments.create:required',
    { operation: 'create', path: '/v1/artifacts/{artifactId}/comments' },
    'create: only required params',
    async () => {
      const comment = await client.artifacts.comments.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        content: 'x',
      });
    },
  );
  smokeCase(
    'artifacts.comments.create:all',
    { operation: 'create', path: '/v1/artifacts/{artifactId}/comments' },
    'create: required and optional params',
    async () => {
      const comment = await client.artifacts.comments.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        content: 'x',
        quote: 'x',
      });
    },
  );
  smokeCase(
    'artifacts.comments.update:single',
    { operation: 'update', path: '/v1/artifacts/{artifactId}/comments/{commentId}' },
    'update',
    async () => {
      const comment = await client.artifacts.comments.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        artifactId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        resolved: false,
      });
    },
  );
});
