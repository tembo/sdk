// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource budgets', () => {
  smokeCase('budgets.list:single', { operation: 'list', path: '/v1/budgets' }, 'list', async () => {
    const budget = await client.budgets.list();
  });
  smokeCase('budgets.create:single', { operation: 'create', path: '/v1/budgets' }, 'create', async () => {
    const budget = await client.budgets.create({
      target: {
        scope: 'workspace',
      },
      amount: 0,
    });
  });
  smokeCase(
    'budgets.retrieve:single',
    { operation: 'retrieve', path: '/v1/budgets/{budgetId}' },
    'retrieve',
    async () => {
      const budget = await client.budgets.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'budgets.update:single',
    { operation: 'update', path: '/v1/budgets/{budgetId}' },
    'update',
    async () => {
      const budget = await client.budgets.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        amount: 0,
      });
    },
  );
  smokeCase(
    'budgets.delete:single',
    { operation: 'delete', path: '/v1/budgets/{budgetId}' },
    'delete',
    async () => {
      const budget = await client.budgets.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
});
