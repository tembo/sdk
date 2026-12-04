// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { buildHeaders } from '../../internal/headers';
import { path as __scalarPath } from '../../internal/utils/path';
import * as SharesAPI from './shares';
import {
  Shares,
  type ShareListResponse,
  type ShareCreateResponse,
  type ShareDeleteResponse,
  type ShareListParams,
  type ShareCreateParams,
  type ShareDeleteParams,
} from './shares';
import * as CommentsAPI from './comments';
import {
  Comments,
  type CommentListResponse,
  type CommentCreateResponse,
  type CommentUpdateResponse,
  type CommentListParams,
  type CommentCreateParams,
  type CommentUpdateParams,
} from './comments';

export class Artifacts extends APIResource {
  shares: SharesAPI.Shares = new SharesAPI.Shares(this._client);
  comments: CommentsAPI.Comments = new CommentsAPI.Comments(this._client);

  /**
   * List organization artifacts with optional session and type filters.
   *
   * @param {ArtifactListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ArtifactListResponse>} List artifacts
   *
   * @example
   * ```ts
   * const artifact = await client.artifacts.list({
   *   limit: 50,
   * });
   * ```
   */
  list(
    query: ArtifactListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ArtifactListResponse> {
    return this._client.get('/v1/artifacts', { query, ...options });
  }

  /**
   * Create a file artifact for a session from inline content or an uploaded asset.
   *
   * @param {ArtifactCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ArtifactCreateResponse>} Create an artifact
   *
   * @example
   * ```ts
   * const artifact = await client.artifacts.create({
   *   title: 'x',
   *   output: {
   *     type: 'html',
   *     content: 'x',
   *   },
   *   sessionId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  create(body: ArtifactCreateParams, options?: RequestOptions): APIPromise<ArtifactCreateResponse> {
    return this._client.post('/v1/artifacts', { body, ...options });
  }

  /**
   * Retrieve an organization artifact by ID.
   *
   * @param {string} artifactID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ArtifactRetrieveResponse>} Retrieve an artifact
   *
   * @example
   * ```ts
   * const artifact = await client.artifacts.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieve(artifactID: string, options?: RequestOptions): APIPromise<ArtifactRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/artifacts/${artifactID}`, options);
  }

  /**
   * Get a fresh signed download URL for an uploaded session asset by its asset ID.
   *
   * @param {string} assetID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ArtifactRetrieveAssetURLResponse>} Retrieve a signed asset URL
   *
   * @example
   * ```ts
   * const artifact = await client.artifacts.retrieveAssetURL('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieveAssetURL(assetID: string, options?: RequestOptions): APIPromise<ArtifactRetrieveAssetURLResponse> {
    return this._client.get(__scalarPath`/v1/artifacts/assets/${assetID}`, options);
  }

  /**
   * Delete an organization artifact and its backing asset when present.
   *
   * @param {string} artifactID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ArtifactDeleteResponse>} Delete an artifact
   *
   * @example
   * ```ts
   * const artifact = await client.artifacts.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  delete(artifactID: string, options?: RequestOptions): APIPromise<ArtifactDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/artifacts/${artifactID}`, options);
  }

  /**
   * List readable static file outputs independently shared with this team, without session or storage metadata.
   *
   * @param {ArtifactListOutputsParams} query - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ArtifactListOutputsResponse>} List file outputs shared with a team
   *
   * @example
   * ```ts
   * const artifact = await client.artifacts.listOutputs({
   *   limit: 50,
   *   teamId: 'teamId',
   * });
   * ```
   */
  listOutputs(
    query: ArtifactListOutputsParams,
    options?: RequestOptions,
  ): APIPromise<ArtifactListOutputsResponse> {
    return this._client.get('/v1/artifacts/outputs', { query, ...options });
  }

  /**
   * Read static file metadata through session access or a direct grant, without conversation or signed asset URLs.
   *
   * @param {string} artifactID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ArtifactRetrieveOutputResponse>} Read a shared file output
   *
   * @example
   * ```ts
   * const artifact = await client.artifacts.retrieveOutput('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieveOutput(artifactID: string, options?: RequestOptions): APIPromise<ArtifactRetrieveOutputResponse> {
    return this._client.get(__scalarPath`/v1/artifacts/${artifactID}/output`, options);
  }

  /**
   * Authorize each request and stream only the exact artifact file. Existing issued bearer URLs retain their original lifetime.
   *
   * @param {string} artifactID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns File bytes
   *
   * @example
   * ```ts
   * await client.artifacts.downloadOutput('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  downloadOutput(artifactID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.get(__scalarPath`/v1/artifacts/${artifactID}/content`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Issue a 30-second ticket for this artifact content route only. Delivery rechecks current membership, role and artifact access; storage URLs stay private.
   *
   * @param {string} artifactID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ArtifactCreateDownloadResponse>} Prepare a browser attachment download
   *
   * @example
   * ```ts
   * const artifact = await client.artifacts.createDownload('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  createDownload(artifactID: string, options?: RequestOptions): APIPromise<ArtifactCreateDownloadResponse> {
    return this._client.post(__scalarPath`/v1/artifacts/${artifactID}/download`, options);
  }
}

export interface ArtifactListParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  cursor?: string;
  /**
   * Maximum number of items to return in one page. Use nextCursor from the response to fetch more items.
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Filter artifacts created by this job.
   * @minLength 1
   */
  jobId?: string;
  /**
   * Filter artifacts attached to this session.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sessionId?: string;
  /**
   * Filter artifacts from sessions started by this Bot.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId?: string;
  /**
   * Filter artifact types, supplied as a comma-separated list.
   * @minItems 1
   */
  types?: Array<'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source'>;
}

export interface ArtifactListResponse {
  items: Array<ArtifactListResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  nextCursor: string | null;
}

export namespace ArtifactListResponse {
  export interface Item {
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    sessionId: string;
    type: 'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    assetId: string | null;
    /**
     * @format uri
     */
    assetUrl: string | null;
    category:
      | 'code_walkthrough'
      | 'bug_report'
      | 'incident_report'
      | 'license_audit'
      | 'data_flow_map'
      | 'security_findings'
      | 'cost_map'
      | 'ux_variations'
      | 'architecture_map'
      | 'migration_summary'
      | 'release_checklist'
      | 'shipped_summary'
      | 'rollout_plan'
      | 'diagram'
      | 'chart'
      | 'dashboard'
      | 'timeline'
      | 'comparison'
      | 'report'
      | null;
    contentType: string | null;
    description: string | null;
    fileKind: 'image' | 'video' | 'audio' | 'html' | 'markdown' | 'text' | 'file';
    fileName: string | null;
    outputType: 'html' | 'markdown' | 'json' | 'csv' | 'asset' | null;
    relatedPullRequestUrls: Array<string>;
    runtime: Item.Runtime | null;
    /**
     * @minimum 1
     * @maximum 65535
     */
    servicePort: number | null;
    /**
     * @format uri
     */
    serviceUrl: string | null;
    /**
     * @minimum 0
     * @maximum 9007199254740991
     */
    sizeBytes: number | null;
    /**
     * @format uri
     */
    sourceUrl: string | null;
    title: string;
  }

  export namespace Item {
    export interface Runtime {
      hostname: string | null;
      serviceName: string | null;
      serviceType: string | null;
    }
  }
}

export interface ArtifactCreateParams {
  /**
   * Human-readable title for the artifact.
   * @minLength 1
   * @maxLength 200
   */
  title: string;
  /**
   * Artifact content or a reference to an uploaded asset. The type field selects the required fields.
   */
  output:
    | ArtifactCreateParams.UnionMember0
    | ArtifactCreateParams.UnionMember1
    | ArtifactCreateParams.UnionMember2
    | ArtifactCreateParams.UnionMember3
    | ArtifactCreateParams.UnionMember4;
  /**
   * Session to attach the artifact to.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sessionId: string;
  /**
   * Short description of what the artifact shows.
   * @minLength 1
   * @maxLength 2000
   */
  description?: string;
  /**
   * Artifact category for display and filtering.
   */
  category?:
    | 'code_walkthrough'
    | 'bug_report'
    | 'incident_report'
    | 'license_audit'
    | 'data_flow_map'
    | 'security_findings'
    | 'cost_map'
    | 'ux_variations'
    | 'architecture_map'
    | 'migration_summary'
    | 'release_checklist'
    | 'shipped_summary'
    | 'rollout_plan'
    | 'diagram'
    | 'chart'
    | 'dashboard'
    | 'timeline'
    | 'comparison'
    | 'report';
  /**
   * URLs of pull requests related to this artifact.
   * @maxItems 20
   */
  relatedPullRequestUrls?: Array<string>;
}

export namespace ArtifactCreateParams {
  export interface UnionMember0 {
    type: 'html';
    /**
     * Complete self-contained HTML document. Inline CSS and JavaScript are allowed. Do not depend on external network assets. Must be at most 5242880 bytes after UTF-8 encoding.
     * @minLength 1
     */
    content: string;
    /**
     * Optional stored filename. The extension is normalized.
     * @minLength 1
     * @maxLength 255
     */
    fileName?: string;
  }

  export interface UnionMember1 {
    type: 'markdown';
    /**
     * Markdown content for a readable report, checklist, walkthrough, or notes artifact. Must be at most 5242880 bytes after UTF-8 encoding.
     * @minLength 1
     */
    content: string;
    /**
     * Optional stored filename. The extension is normalized.
     * @minLength 1
     * @maxLength 255
     */
    fileName?: string;
  }

  export interface UnionMember2 {
    type: 'json';
    /**
     * JSON text for structured data, diagnostics, or machine-readable findings. Send the JSON as a string, not as an object. Must be at most 5242880 bytes after UTF-8 encoding.
     * @minLength 1
     */
    content: string;
    /**
     * Optional stored filename. The extension is normalized.
     * @minLength 1
     * @maxLength 255
     */
    fileName?: string;
  }

  export interface UnionMember3 {
    type: 'csv';
    /**
     * CSV content for audits, tables, inventories, reports, and spreadsheet-friendly exports. Must be at most 5242880 bytes after UTF-8 encoding.
     * @minLength 1
     */
    content: string;
    /**
     * Optional stored filename. The extension is normalized.
     * @minLength 1
     * @maxLength 255
     */
    fileName?: string;
  }

  export interface UnionMember4 {
    type: 'asset';
    /**
     * ID of an existing uploaded Tembo asset.
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    assetId: string;
    /**
     * Optional display filename for the uploaded asset.
     * @minLength 1
     * @maxLength 255
     */
    fileName?: string;
  }
}

export interface ArtifactCreateResponse {
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sessionId: string;
  type: 'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source';
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  assetId: string | null;
  /**
   * @format uri
   */
  assetUrl: string | null;
  category:
    | 'code_walkthrough'
    | 'bug_report'
    | 'incident_report'
    | 'license_audit'
    | 'data_flow_map'
    | 'security_findings'
    | 'cost_map'
    | 'ux_variations'
    | 'architecture_map'
    | 'migration_summary'
    | 'release_checklist'
    | 'shipped_summary'
    | 'rollout_plan'
    | 'diagram'
    | 'chart'
    | 'dashboard'
    | 'timeline'
    | 'comparison'
    | 'report'
    | null;
  content: string;
  contentType: string | null;
  description: string | null;
  fileKind: 'image' | 'video' | 'audio' | 'html' | 'markdown' | 'text' | 'file';
  fileName: string | null;
  outputType: 'html' | 'markdown' | 'json' | 'csv' | 'asset' | null;
  relatedPullRequestUrls: Array<string>;
  runtime: ArtifactCreateResponse.Runtime | null;
  /**
   * @minimum 1
   * @maximum 65535
   */
  servicePort: number | null;
  /**
   * @format uri
   */
  serviceUrl: string | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  sizeBytes: number | null;
  /**
   * @format uri
   */
  sourceUrl: string | null;
  title: string;
}

export namespace ArtifactCreateResponse {
  export interface Runtime {
    hostname: string | null;
    serviceName: string | null;
    serviceType: string | null;
  }
}

export interface ArtifactRetrieveResponse {
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sessionId: string;
  type: 'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source';
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  assetId: string | null;
  /**
   * @format uri
   */
  assetUrl: string | null;
  category:
    | 'code_walkthrough'
    | 'bug_report'
    | 'incident_report'
    | 'license_audit'
    | 'data_flow_map'
    | 'security_findings'
    | 'cost_map'
    | 'ux_variations'
    | 'architecture_map'
    | 'migration_summary'
    | 'release_checklist'
    | 'shipped_summary'
    | 'rollout_plan'
    | 'diagram'
    | 'chart'
    | 'dashboard'
    | 'timeline'
    | 'comparison'
    | 'report'
    | null;
  content: string;
  contentType: string | null;
  description: string | null;
  fileKind: 'image' | 'video' | 'audio' | 'html' | 'markdown' | 'text' | 'file';
  fileName: string | null;
  outputType: 'html' | 'markdown' | 'json' | 'csv' | 'asset' | null;
  relatedPullRequestUrls: Array<string>;
  runtime: ArtifactRetrieveResponse.Runtime | null;
  /**
   * @minimum 1
   * @maximum 65535
   */
  servicePort: number | null;
  /**
   * @format uri
   */
  serviceUrl: string | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  sizeBytes: number | null;
  /**
   * @format uri
   */
  sourceUrl: string | null;
  title: string;
}

export namespace ArtifactRetrieveResponse {
  export interface Runtime {
    hostname: string | null;
    serviceName: string | null;
    serviceType: string | null;
  }
}

export interface ArtifactRetrieveAssetURLResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  assetId: string;
  /**
   * @format uri
   */
  assetUrl: string;
}

export interface ArtifactDeleteResponse {
  deleted: true;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
}

export interface ArtifactListOutputsParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  cursor?: string;
  /**
   * Maximum number of items to return in one page. Use nextCursor from the response to fetch more items.
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * @minLength 1
   */
  teamId: string;
}

export interface ArtifactListOutputsResponse {
  items: Array<ArtifactListOutputsResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  nextCursor: string | null;
}

export namespace ArtifactListOutputsResponse {
  export interface Item {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    title: string;
    description: string | null;
    fileName: string | null;
    fileKind: 'image' | 'video' | 'audio' | 'html' | 'markdown' | 'text' | 'file';
    contentType: string | null;
    /**
     * @minimum 0
     * @maximum 9007199254740991
     */
    sizeBytes: number | null;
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
  }
}

export interface ArtifactRetrieveOutputResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  title: string;
  description: string | null;
  fileName: string | null;
  fileKind: 'image' | 'video' | 'audio' | 'html' | 'markdown' | 'text' | 'file';
  contentType: string | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  sizeBytes: number | null;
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
}

export interface ArtifactCreateDownloadResponse {
  ticket: string;
}
Artifacts.Shares = Shares;
Artifacts.Comments = Comments;

export declare namespace Artifacts {
  export {
    type ArtifactListResponse as ArtifactListResponse,
    type ArtifactCreateResponse as ArtifactCreateResponse,
    type ArtifactRetrieveResponse as ArtifactRetrieveResponse,
    type ArtifactRetrieveAssetURLResponse as ArtifactRetrieveAssetURLResponse,
    type ArtifactDeleteResponse as ArtifactDeleteResponse,
    type ArtifactListOutputsResponse as ArtifactListOutputsResponse,
    type ArtifactRetrieveOutputResponse as ArtifactRetrieveOutputResponse,
    type ArtifactCreateDownloadResponse as ArtifactCreateDownloadResponse,
    type ArtifactListParams as ArtifactListParams,
    type ArtifactCreateParams as ArtifactCreateParams,
    type ArtifactListOutputsParams as ArtifactListOutputsParams,
  };

  export {
    Shares as Shares,
    type ShareListResponse as ShareListResponse,
    type ShareCreateResponse as ShareCreateResponse,
    type ShareDeleteResponse as ShareDeleteResponse,
    type ShareListParams as ShareListParams,
    type ShareCreateParams as ShareCreateParams,
    type ShareDeleteParams as ShareDeleteParams,
  };

  export {
    Comments as Comments,
    type CommentListResponse as CommentListResponse,
    type CommentCreateResponse as CommentCreateResponse,
    type CommentUpdateResponse as CommentUpdateResponse,
    type CommentListParams as CommentListParams,
    type CommentCreateParams as CommentCreateParams,
    type CommentUpdateParams as CommentUpdateParams,
  };
}
