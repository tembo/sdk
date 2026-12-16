// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource templates', () => {
  smokeCase(
    'bots.templates.list:required',
    { operation: 'list', path: '/v1/bots/templates' },
    'list: only required params',
    async () => {
      const template = await client.bots.templates.list({
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.templates.list:all',
    { operation: 'list', path: '/v1/bots/templates' },
    'list: required and optional params',
    async () => {
      const template = await client.bots.templates.list({
        cursor: 'polish-engineer',
        limit: 50,
      });
    },
  );
  smokeCase(
    'bots.templates.retrieve:single',
    { operation: 'retrieve', path: '/v1/bots/templates/{templateId}' },
    'retrieve',
    async () => {
      const template = await client.bots.templates.retrieve('templateId');
    },
  );
});
