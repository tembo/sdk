// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';

export class Templates extends APIResource {
  /**
   * List the ready-made Bots a new Bot can start from, in the order they are listed. Pass a template id as `templateId` when creating a Bot.
   *
   * @param {TemplateListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TemplateListResponse>} List Bot templates
   *
   * @example
   * ```ts
   * const template = await client.bots.templates.list({
   *   limit: 50,
   * });
   * ```
   */
  list(
    query: TemplateListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TemplateListResponse> {
    return this._client.get('/v1/bots/templates', { query, ...options });
  }

  /**
   * Retrieve a Bot template: its instructions, look and what it does.
   *
   * @param {string} templateID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TemplateRetrieveResponse>} Retrieve a Bot template
   *
   * @example
   * ```ts
   * const template = await client.bots.templates.retrieve('templateId');
   * ```
   */
  retrieve(templateID: string, options?: RequestOptions): APIPromise<TemplateRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/bots/templates/${templateID}`, options);
  }
}

export interface TemplateListParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   */
  cursor?:
    | 'polish-engineer'
    | 'product-engineer'
    | 'qa-engineer'
    | 'anomaly-watcher'
    | 'code-health-engineer'
    | 'performance-engineer'
    | 'migration-engineer'
    | 'mobile-engineer'
    | 'internal-tools-engineer'
    | 'data-analyst'
    | 'chief-of-staff'
    | 'agent-coach'
    | 'technical-writer'
    | 'build-engineer'
    | 'on-call-engineer'
    | 'workflow-importer';
  /**
   * Maximum number of items to return in one page. Use nextCursor from the response to fetch more items.
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

export interface TemplateListResponse {
  items: Array<TemplateListResponse.Item>;
  nextCursor:
    | 'polish-engineer'
    | 'product-engineer'
    | 'qa-engineer'
    | 'anomaly-watcher'
    | 'code-health-engineer'
    | 'performance-engineer'
    | 'migration-engineer'
    | 'mobile-engineer'
    | 'internal-tools-engineer'
    | 'data-analyst'
    | 'chief-of-staff'
    | 'agent-coach'
    | 'technical-writer'
    | 'build-engineer'
    | 'on-call-engineer'
    | 'workflow-importer'
    | null;
}

export namespace TemplateListResponse {
  export interface Item {
    id:
      | 'polish-engineer'
      | 'product-engineer'
      | 'qa-engineer'
      | 'anomaly-watcher'
      | 'code-health-engineer'
      | 'performance-engineer'
      | 'migration-engineer'
      | 'mobile-engineer'
      | 'internal-tools-engineer'
      | 'data-analyst'
      | 'chief-of-staff'
      | 'agent-coach'
      | 'technical-writer'
      | 'build-engineer'
      | 'on-call-engineer'
      | 'workflow-importer';
    name: string;
    category: 'Engineering' | 'Quality' | 'Monitoring' | 'Team' | 'Data' | 'Knowledge';
    description: string;
    instructions: string;
    look: Item.Look;
    featured: boolean;
    worksWith: Array<
      | 'github'
      | 'gitlab'
      | 'bitbucket'
      | 'atlassian'
      | 'linear'
      | 'slack'
      | 'sentry'
      | 'aws'
      | 'agent'
      | 'notion'
      | 'postgres'
      | 'bigquery'
      | 'azure'
      | 'ms-teams'
      | 'snyk'
      | 'hubspot'
      | 'openconnect'
      | 'tailscale'
      | 'sazabi'
      | 'clerk'
      | 'pylon'
      | 'pagerduty'
    >;
    steps: Array<string>;
    /**
     * The model a Bot made from it runs on; null for the default. A workspace without it uses the default model.
     */
    model: string | null;
    effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
    fastMode: boolean;
  }

  export namespace Item {
    export interface Look {
      kind: 'head';
      /**
       * The head's shape.
       */
      shape:
        | 'orb'
        | 'tab'
        | 'slab'
        | 'hex'
        | 'diamond'
        | 'prism'
        | 'visor'
        | 'gem'
        | 'shard'
        | 'lock'
        | 'vault'
        | 'cloud'
        | 'flower'
        | 'clover'
        | 'badge'
        | 'burst'
        | 'gear'
        | 'spark';
      /**
       * The head's color: Red #E5484D, Orange #F76B15, Yellow #FFC53D, Lime #8DB600, Green #2FA84F, Teal #0FB5AE, Sky #38BDF8, Blue #3E63DD, Violet #8E4EC6, Pink #E93D82, Brown #A0663A, Graphite #2B2D31.
       */
      color:
        | '#E5484D'
        | '#F76B15'
        | '#FFC53D'
        | '#8DB600'
        | '#2FA84F'
        | '#0FB5AE'
        | '#38BDF8'
        | '#3E63DD'
        | '#8E4EC6'
        | '#E93D82'
        | '#A0663A'
        | '#2B2D31';
    }
  }
}

export interface TemplateRetrieveResponse {
  id:
    | 'polish-engineer'
    | 'product-engineer'
    | 'qa-engineer'
    | 'anomaly-watcher'
    | 'code-health-engineer'
    | 'performance-engineer'
    | 'migration-engineer'
    | 'mobile-engineer'
    | 'internal-tools-engineer'
    | 'data-analyst'
    | 'chief-of-staff'
    | 'agent-coach'
    | 'technical-writer'
    | 'build-engineer'
    | 'on-call-engineer'
    | 'workflow-importer';
  name: string;
  category: 'Engineering' | 'Quality' | 'Monitoring' | 'Team' | 'Data' | 'Knowledge';
  description: string;
  instructions: string;
  look: TemplateRetrieveResponse.Look;
  featured: boolean;
  worksWith: Array<
    | 'github'
    | 'gitlab'
    | 'bitbucket'
    | 'atlassian'
    | 'linear'
    | 'slack'
    | 'sentry'
    | 'aws'
    | 'agent'
    | 'notion'
    | 'postgres'
    | 'bigquery'
    | 'azure'
    | 'ms-teams'
    | 'snyk'
    | 'hubspot'
    | 'openconnect'
    | 'tailscale'
    | 'sazabi'
    | 'clerk'
    | 'pylon'
    | 'pagerduty'
  >;
  steps: Array<string>;
  /**
   * The model a Bot made from it runs on; null for the default. A workspace without it uses the default model.
   */
  model: string | null;
  effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
  fastMode: boolean;
}

export namespace TemplateRetrieveResponse {
  export interface Look {
    kind: 'head';
    /**
     * The head's shape.
     */
    shape:
      | 'orb'
      | 'tab'
      | 'slab'
      | 'hex'
      | 'diamond'
      | 'prism'
      | 'visor'
      | 'gem'
      | 'shard'
      | 'lock'
      | 'vault'
      | 'cloud'
      | 'flower'
      | 'clover'
      | 'badge'
      | 'burst'
      | 'gear'
      | 'spark';
    /**
     * The head's color: Red #E5484D, Orange #F76B15, Yellow #FFC53D, Lime #8DB600, Green #2FA84F, Teal #0FB5AE, Sky #38BDF8, Blue #3E63DD, Violet #8E4EC6, Pink #E93D82, Brown #A0663A, Graphite #2B2D31.
     */
    color:
      | '#E5484D'
      | '#F76B15'
      | '#FFC53D'
      | '#8DB600'
      | '#2FA84F'
      | '#0FB5AE'
      | '#38BDF8'
      | '#3E63DD'
      | '#8E4EC6'
      | '#E93D82'
      | '#A0663A'
      | '#2B2D31';
  }
}
export declare namespace Templates {
  export {
    type TemplateListResponse as TemplateListResponse,
    type TemplateRetrieveResponse as TemplateRetrieveResponse,
    type TemplateListParams as TemplateListParams,
  };
}
