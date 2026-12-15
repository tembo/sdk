// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';

export class Models extends APIResource {
  /**
   * List the models a Bot can run on in this workspace, with the effort levels and fast mode each offers. Use a model name from here as `model` when creating or updating a Bot.
   *
   * @param {ModelListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ModelListResponse>} List available Bot models
   *
   * @example
   * ```ts
   * const model = await client.bots.models.list({
   *   limit: 50,
   * });
   * ```
   */
  list(
    query: ModelListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ModelListResponse> {
    return this._client.get('/v1/bots/models', { query, ...options });
  }
}

export interface ModelListParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   * @minLength 1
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

export interface ModelListResponse {
  items: Array<ModelListResponse.Item>;
  nextCursor: string | null;
}

export namespace ModelListResponse {
  export interface Item {
    name: string;
    label: string;
    provider: string;
    effortLevels: Array<string>;
    fastMode: boolean;
  }
}
export declare namespace Models {
  export { type ModelListResponse as ModelListResponse, type ModelListParams as ModelListParams };
}
