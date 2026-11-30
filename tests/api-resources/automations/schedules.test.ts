// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource schedules', () => {
  smokeCase(
    'automations.schedules.list:required',
    { operation: 'list', path: '/v1/automations/{agentId}/schedules' },
    'list: only required params',
    async () => {
      const schedule = await client.automations.schedules.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        limit: 50,
      });
    },
  );
  smokeCase(
    'automations.schedules.list:all',
    { operation: 'list', path: '/v1/automations/{agentId}/schedules' },
    'list: required and optional params',
    async () => {
      const schedule = await client.automations.schedules.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        cursor: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        limit: 50,
      });
    },
  );
  smokeCase(
    'automations.schedules.create:single',
    { operation: 'create', path: '/v1/automations/{agentId}/schedules' },
    'create',
    async () => {
      const schedule = await client.automations.schedules.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        cron: 'x',
      });
    },
  );
  smokeCase(
    'automations.schedules.retrieve:single',
    { operation: 'retrieve', path: '/v1/automations/{agentId}/schedules/{scheduleId}' },
    'retrieve',
    async () => {
      const schedule = await client.automations.schedules.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'automations.schedules.update:single',
    { operation: 'update', path: '/v1/automations/{agentId}/schedules/{scheduleId}' },
    'update',
    async () => {
      const schedule = await client.automations.schedules.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        cron: 'x',
      });
    },
  );
  smokeCase(
    'automations.schedules.delete:single',
    { operation: 'delete', path: '/v1/automations/{agentId}/schedules/{scheduleId}' },
    'delete',
    async () => {
      const schedule = await client.automations.schedules.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
});
