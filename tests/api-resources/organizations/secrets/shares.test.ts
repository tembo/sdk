// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../../smoke-support';

describe.concurrent('resource shares', () => {
  smokeCase(
    'organizations.secrets.shares.list:required',
    { operation: 'list', path: '/v1/organizations/{organizationId}/secrets/{secretId}/sharing' },
    'list: only required params',
    async () => {
      const share = await client.organizations.secrets.shares.list('secretId', {
        organizationId: 'organizationId',
        limit: 50,
      });
    },
  );
  smokeCase(
    'organizations.secrets.shares.list:all',
    { operation: 'list', path: '/v1/organizations/{organizationId}/secrets/{secretId}/sharing' },
    'list: required and optional params',
    async () => {
      const share = await client.organizations.secrets.shares.list('secretId', {
        organizationId: 'organizationId',
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'organizations.secrets.shares.create:single',
    { operation: 'create', path: '/v1/organizations/{organizationId}/secrets/{secretId}/sharing' },
    'create',
    async () => {
      const share = await client.organizations.secrets.shares.create('secretId', {
        organizationId: 'organizationId',
        body: {
          type: 'user',
          id: 'x',
        },
      });
    },
  );
  smokeCase(
    'organizations.secrets.shares.delete:single',
    { operation: 'delete', path: '/v1/organizations/{organizationId}/secrets/{secretId}/sharing/{shareId}' },
    'delete',
    async () => {
      const share = await client.organizations.secrets.shares.delete('shareId', {
        organizationId: 'organizationId',
        secretId: 'secretId',
      });
    },
  );
});
