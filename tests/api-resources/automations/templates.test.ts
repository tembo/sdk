// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource templates', () => {
  smokeCase(
    'automations.templates.list:required',
    { operation: 'list', path: '/v1/automations/templates' },
    'list: only required params',
    async () => {
      const template = await client.automations.templates.list({
        limit: 50,
      });
    },
  );
  smokeCase(
    'automations.templates.list:all',
    { operation: 'list', path: '/v1/automations/templates' },
    'list: required and optional params',
    async () => {
      const template = await client.automations.templates.list({
        cursor: 'addTestCoverage',
        limit: 50,
      });
    },
  );
  smokeCase(
    'automations.templates.retrieve:single',
    { operation: 'retrieve', path: '/v1/automations/templates/{templateName}' },
    'retrieve',
    async () => {
      const template = await client.automations.templates.retrieve('templateName');
    },
  );
});
