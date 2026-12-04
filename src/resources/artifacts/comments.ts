// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';

export class Comments extends APIResource {
  /**
   * List review comments on a file output readable through session access or a direct grant.
   *
   * @param {string} artifactID
   * @param {CommentListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<CommentListResponse>} List file output comments
   *
   * @example
   * ```ts
   * const comment = await client.artifacts.comments.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   limit: 50,
   * });
   * ```
   */
  list(
    artifactID: string,
    query: CommentListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CommentListResponse> {
    return this._client.get(__scalarPath`/v1/artifacts/${artifactID}/comments`, { query, ...options });
  }

  /**
   * Leave review feedback, optionally quoting selected text, on a readable file output.
   *
   * @param {string} artifactID
   * @param {CommentCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<CommentCreateResponse>} Comment on a file output
   *
   * @example
   * ```ts
   * const comment = await client.artifacts.comments.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   content: 'x',
   * });
   * ```
   */
  create(
    artifactID: string,
    body: CommentCreateParams,
    options?: RequestOptions,
  ): APIPromise<CommentCreateResponse> {
    return this._client.post(__scalarPath`/v1/artifacts/${artifactID}/comments`, { body, ...options });
  }

  /**
   * Mark a review comment on a readable file output resolved or open.
   *
   * @param {string} commentID
   * @param {CommentUpdateParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<CommentUpdateResponse>} Resolve or reopen a file output comment
   *
   * @example
   * ```ts
   * const comment = await client.artifacts.comments.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   artifactId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   resolved: false,
   * });
   * ```
   */
  update(
    commentID: string,
    params: CommentUpdateParams,
    options?: RequestOptions,
  ): APIPromise<CommentUpdateResponse> {
    const { artifactId, ...body } = params;
    return this._client.patch(__scalarPath`/v1/artifacts/${artifactId}/comments/${commentID}`, {
      body,
      ...options,
    });
  }
}

export interface CommentListParams {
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
}

export interface CommentListResponse {
  items: Array<CommentListResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  nextCursor: string | null;
}

export namespace CommentListResponse {
  export interface Item {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @format date-time
     */
    createdAt: string;
    authorName: string;
    content: string;
    quote: string | null;
    /**
     * @format date-time
     */
    resolvedAt: string | null;
  }
}

export interface CommentCreateParams {
  /**
   * @minLength 1
   * @maxLength 10000
   */
  content: string;
  /**
   * @minLength 1
   * @maxLength 2000
   */
  quote?: string;
}

export interface CommentCreateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * @format date-time
   */
  createdAt: string;
  authorName: string;
  content: string;
  quote: string | null;
  /**
   * @format date-time
   */
  resolvedAt: string | null;
}

export interface CommentUpdateParams {
  /**
   * Path param
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  artifactId: string;
  /**
   * Body param
   */
  resolved: boolean;
}

export interface CommentUpdateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * @format date-time
   */
  createdAt: string;
  authorName: string;
  content: string;
  quote: string | null;
  /**
   * @format date-time
   */
  resolvedAt: string | null;
}
export declare namespace Comments {
  export {
    type CommentListResponse as CommentListResponse,
    type CommentCreateResponse as CommentCreateResponse,
    type CommentUpdateResponse as CommentUpdateResponse,
    type CommentListParams as CommentListParams,
    type CommentCreateParams as CommentCreateParams,
    type CommentUpdateParams as CommentUpdateParams,
  };
}
