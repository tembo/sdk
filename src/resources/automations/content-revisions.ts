// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';
import type * as AutomationsAPI from './automations';
import type * as MessagesAPI from '../messages';

export class ContentRevisions extends APIResource {
  /**
   * List saved revisions of an automation’s instruction JSON document, newest first. Revisions do not include other automation configuration. Author details are redacted from public API responses.
   *
   * @param {string} agentID
   * @param {ContentRevisionListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ContentRevisionListResponse>} List automation instruction revisions
   *
   * @example
   * ```ts
   * const contentRevision = await client.automations.contentRevisions.list(
   *   '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   {
   *     limit: 50,
   *   },
   * );
   * ```
   */
  list(
    agentID: string,
    query: ContentRevisionListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ContentRevisionListResponse> {
    return this._client.get(__scalarPath`/v1/automations/${agentID}/content-revisions`, {
      query,
      ...options,
    });
  }

  /**
   * Retrieve the instruction JSON document saved in one revision. Other automation configuration is not included. Author details are redacted from public API responses.
   *
   * @param {number} version
   * @param {ContentRevisionRetrieveParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ContentRevisionRetrieveResponse>} Retrieve an automation instruction revision
   *
   * @example
   * ```ts
   * const contentRevision = await client.automations.contentRevisions.retrieve(1, {
   *   agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  retrieve(
    version: number,
    params: ContentRevisionRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<ContentRevisionRetrieveResponse> {
    const { agentId } = params;
    return this._client.get(__scalarPath`/v1/automations/${agentId}/content-revisions/${version}`, options);
  }

  /**
   * Restore a saved instruction JSON document and its mentioned integrations, without reverting other automation configuration. A changed document creates a new revision attributed to the caller. Supply the automation’s current contentVersion as expectedContentVersion; a concurrent instruction change returns 409.
   *
   * @param {number} version
   * @param {ContentRevisionRestoreParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ContentRevisionRestoreResponse>} Restore automation instructions
   *
   * @example
   * ```ts
   * const contentRevision = await client.automations.contentRevisions.restore(1, {
   *   agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   expectedContentVersion: 1,
   * });
   * ```
   */
  restore(
    version: number,
    params: ContentRevisionRestoreParams,
    options?: RequestOptions,
  ): APIPromise<ContentRevisionRestoreResponse> {
    const { agentId, ...body } = params;
    return this._client.post(__scalarPath`/v1/automations/${agentId}/content-revisions/${version}/restore`, {
      body,
      ...options,
    });
  }
}

export interface ContentRevisionListParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   * @pattern ^[1-9]\d*$
   */
  cursor?: string;
  /**
   * Maximum number of items to return in one page. Use nextCursor from the response to fetch more items.
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

export interface ContentRevisionListResponse {
  items: Array<ContentRevisionListResponse.Item>;
  nextCursor: string | null;
}

export namespace ContentRevisionListResponse {
  export interface Item {
    /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
    version: number;
    authorId: string | null;
    authorName: string | null;
    source: string;
    /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
    restoredFromVersion: number | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
  }
}

export interface ContentRevisionRetrieveParams {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string;
}

export interface ContentRevisionRetrieveResponse {
  /**
   * @maximum 9007199254740991
   * @exclusiveMinimum 0
   */
  version: number;
  authorId: string | null;
  authorName: string | null;
  source: string;
  /**
   * @maximum 9007199254740991
   * @exclusiveMinimum 0
   */
  restoredFromVersion: number | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  /**
   * The instruction JSON document saved in this revision. Other automation configuration is not versioned.
   */
  instructions: MessagesAPI.TipTapDocument | null;
}

export interface ContentRevisionRestoreParams {
  /**
   * Path param
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string;
  /**
   * Body param: The automation’s current instruction version, used to reject a restore if the instructions have changed.
   * @maximum 9007199254740991
   * @exclusiveMinimum 0
   */
  expectedContentVersion: number;
}

export interface ContentRevisionRestoreResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  name: string;
  key: string | null;
  sandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  projectId: string | null;
  templateId: string | null;
  /**
   * @minimum -9007199254740991
   * @maximum 9007199254740991
   */
  contentVersion: number;
  script: string | null;
  artifactType: 'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source' | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  archivedAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  enabledAt: string | null;
  /**
   * @minLength 1
   * @maxLength 255
   */
  organizationId: string | null;
  organizationName: string | null;
  createdBy: string | null;
  /**
   * Instructions for the automation as a rich-text document. Mentions can reference integrations used by the automation.
   */
  instructions: MessagesAPI.TipTapDocument | null;
  /**
   * Runtime and model selection key; not the ID of an automation resource.
   */
  agent: string | null;
  /**
   * Execution settings for the selected agent runtime, including provider-specific options.
   */
  agentOptions: AutomationsAPI.AgentOptionsInput;
  /**
   * Where runs get inference: personal (the subscription of the member a run acts for), organization (the organization subscription), api_key (organization API keys), or tembo_inference (Tembo managed inference). Null tries each in that order.
   */
  inferenceSource: 'personal' | 'organization' | 'api_key' | 'tembo_inference' | null;
  /**
   * Selected MCP server identifiers, including built-in server keys.
   * @maxItems 100
   */
  mcpServers: Array<string>;
  /**
   * User-defined state keyed by name. Values may be any JSON value, including nested objects and arrays. No application-specific keys are required.
   */
  userState: AutomationsAPI.AutomationState | null;
  /**
   * @maxItems 250
   */
  codeRepositories: Array<ContentRevisionRestoreResponse.CodeRepository>;
  lastRun: ContentRevisionRestoreResponse.LastRun | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  scheduleCount: number;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  triggerCount: number;
  hasPausedSchedule: boolean;
  hasPausedTrigger: boolean;
  integrationIds: Array<string>;
  integrationTypes: Array<string>;
}

export namespace ContentRevisionRestoreResponse {
  export interface CodeRepository {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    owner: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    integrationId: string;
    integrationType: string;
  }

  export interface LastRun {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    sessionId: string | null;
    status: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
    /**
     * Measured duration of the automation run in milliseconds.
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    durationMs: number;
    errorMessage: string | null;
  }
}
export declare namespace ContentRevisions {
  export {
    type ContentRevisionListResponse as ContentRevisionListResponse,
    type ContentRevisionRetrieveResponse as ContentRevisionRetrieveResponse,
    type ContentRevisionRestoreResponse as ContentRevisionRestoreResponse,
    type ContentRevisionListParams as ContentRevisionListParams,
    type ContentRevisionRetrieveParams as ContentRevisionRetrieveParams,
    type ContentRevisionRestoreParams as ContentRevisionRestoreParams,
  };
}
