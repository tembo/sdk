// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { multipartFormRequestOptions } from '../../internal/uploads';
import { path as __scalarPath } from '../../internal/utils/path';
import type { Uploadable } from '../../core/uploads';

export class Icon extends APIResource {
  /**
   * Retrieve a short-lived URL for a Bot's profile image
   *
   * @param {string} botID - The Bot ID.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<IconRetrieveResponse>} Retrieve a short-lived URL for a Bot's profile image
   *
   * @example
   * ```ts
   * const icon = await client.bots.icon.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieve(botID: string, options?: RequestOptions): APIPromise<IconRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/bots/${botID}/icon`, options);
  }

  /**
   * Upload or replace a Bot's profile image
   *
   * @param {string} botID - The Bot ID.
   * @param {IconUpdateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<IconUpdateResponse>} Upload or replace a Bot's profile image
   *
   * @example
   * ```ts
   * const icon = await client.bots.icon.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   file: new File(['file'], 'file'),
   * });
   * ```
   */
  update(botID: string, body: IconUpdateParams, options?: RequestOptions): APIPromise<IconUpdateResponse> {
    return this._client.put(
      __scalarPath`/v1/bots/${botID}/icon`,
      multipartFormRequestOptions({ body, ...options }, this._client),
    );
  }

  /**
   * Remove a Bot's profile image
   *
   * @param {string} botID - The Bot ID.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<IconDeleteResponse>} Remove a Bot's profile image
   *
   * @example
   * ```ts
   * const icon = await client.bots.icon.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  delete(botID: string, options?: RequestOptions): APIPromise<IconDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/bots/${botID}/icon`, options);
  }
}

export interface IconRetrieveResponse {
  url: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  expiresAt: string;
}

export interface IconUpdateParams {
  /**
   * A PNG, JPEG, GIF or WebP image, at most 5 MB.
   * @format binary
   */
  file: Uploadable;
}

export interface IconUpdateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  name: string;
  instructions: string;
  model: string;
  status: string;
  iconId: string | null;
  look: IconUpdateResponse.UnionMember0 | IconUpdateResponse.UnionMember1 | null;
  canManage: boolean;
  projectId: string | null;
  effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
  fastMode: boolean;
  /**
   * The subscription whose limit has the Bot on Tembo managed inference, and when that limit resets.
   */
  inferenceFallback: IconUpdateResponse.InferenceFallback | null;
  createdBy: string;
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

export namespace IconUpdateResponse {
  export interface UnionMember0 {
    kind: 'head';
    /**
     * @maxLength 40
     */
    shape: string;
    /**
     * @pattern ^#[0-9a-fA-F]{6}$
     */
    color: string;
    /**
     * @maxLength 40
     */
    icon?: string;
  }

  export interface UnionMember1 {
    kind: 'icon';
    /**
     * @maxLength 40
     */
    symbol: string;
    /**
     * @pattern ^#[0-9a-fA-F]{6}$
     */
    color: string;
  }

  export interface InferenceFallback {
    provider: 'Claude' | 'Codex' | 'SuperGrok';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    resetAt: string;
  }
}

export interface IconDeleteResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  name: string;
  instructions: string;
  model: string;
  status: string;
  iconId: string | null;
  look: IconDeleteResponse.UnionMember0 | IconDeleteResponse.UnionMember1 | null;
  canManage: boolean;
  projectId: string | null;
  effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
  fastMode: boolean;
  /**
   * The subscription whose limit has the Bot on Tembo managed inference, and when that limit resets.
   */
  inferenceFallback: IconDeleteResponse.InferenceFallback | null;
  createdBy: string;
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

export namespace IconDeleteResponse {
  export interface UnionMember0 {
    kind: 'head';
    /**
     * @maxLength 40
     */
    shape: string;
    /**
     * @pattern ^#[0-9a-fA-F]{6}$
     */
    color: string;
    /**
     * @maxLength 40
     */
    icon?: string;
  }

  export interface UnionMember1 {
    kind: 'icon';
    /**
     * @maxLength 40
     */
    symbol: string;
    /**
     * @pattern ^#[0-9a-fA-F]{6}$
     */
    color: string;
  }

  export interface InferenceFallback {
    provider: 'Claude' | 'Codex' | 'SuperGrok';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    resetAt: string;
  }
}
export declare namespace Icon {
  export {
    type IconRetrieveResponse as IconRetrieveResponse,
    type IconUpdateResponse as IconUpdateResponse,
    type IconDeleteResponse as IconDeleteResponse,
    type IconUpdateParams as IconUpdateParams,
  };
}
