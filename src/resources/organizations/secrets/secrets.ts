// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../../resource';
import { APIPromise } from '../../../api-promise';
import type { RequestOptions } from '../../../internal/request-options';
import { path as __scalarPath } from '../../../internal/utils/path';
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

export class Secrets extends APIResource {
  shares: SharesAPI.Shares = new SharesAPI.Shares(this._client);

  /**
   * List redacted organization secret summaries with cursor pagination.
   *
   * @param {string} organizationID
   * @param {SecretListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SecretListResponse>} List organization secrets
   *
   * @example
   * ```ts
   * const secret = await client.organizations.secrets.list('organizationId', {
   *   limit: 50,
   * });
   * ```
   */
  list(
    organizationID: string,
    query: SecretListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SecretListResponse> {
    return this._client.get(__scalarPath`/v1/organizations/${organizationID}/secrets`, { query, ...options });
  }

  /**
   * Create an encrypted organization secret.
   *
   * @param {string} organizationID
   * @param {SecretCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SecretCreateResponse>} Create an organization secret
   *
   * @example
   * ```ts
   * const secret = await client.organizations.secrets.create('organizationId', {
   *   key: 'x',
   *   value: 'x',
   * });
   * ```
   */
  create(
    organizationID: string,
    body: SecretCreateParams,
    options?: RequestOptions,
  ): APIPromise<SecretCreateResponse> {
    return this._client.post(__scalarPath`/v1/organizations/${organizationID}/secrets`, { body, ...options });
  }

  /**
   * Retrieve a redacted organization secret summary.
   *
   * @param {string} secretID
   * @param {SecretRetrieveParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SecretRetrieveResponse>} Retrieve an organization secret
   *
   * @example
   * ```ts
   * const secret = await client.organizations.secrets.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   organizationId: 'organizationId',
   * });
   * ```
   */
  retrieve(
    secretID: string,
    params: SecretRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<SecretRetrieveResponse> {
    const { organizationId } = params;
    return this._client.get(__scalarPath`/v1/organizations/${organizationId}/secrets/${secretID}`, options);
  }

  /**
   * Update a secret name, encrypted value, or both.
   *
   * @param {string} secretID
   * @param {SecretUpdateParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SecretUpdateResponse>} Update an organization secret
   *
   * @example
   * ```ts
   * const secret = await client.organizations.secrets.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   organizationId: 'organizationId',
   * });
   * ```
   */
  update(
    secretID: string,
    params: SecretUpdateParams,
    options?: RequestOptions,
  ): APIPromise<SecretUpdateResponse> {
    const { organizationId, ...body } = params;
    return this._client.patch(__scalarPath`/v1/organizations/${organizationId}/secrets/${secretID}`, {
      body,
      ...options,
    });
  }

  /**
   * Delete an organization secret.
   *
   * @param {string} secretID
   * @param {SecretDeleteParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SecretDeleteResponse>} Delete an organization secret
   *
   * @example
   * ```ts
   * const secret = await client.organizations.secrets.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   organizationId: 'organizationId',
   * });
   * ```
   */
  delete(
    secretID: string,
    params: SecretDeleteParams,
    options?: RequestOptions,
  ): APIPromise<SecretDeleteResponse> {
    const { organizationId } = params;
    return this._client.delete(
      __scalarPath`/v1/organizations/${organizationId}/secrets/${secretID}`,
      options,
    );
  }
}

export interface SecretListParams {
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
   * Search secret names. Secret values are never returned.
   * @minLength 1
   * @maxLength 255
   */
  search?: string;
  /**
   * Secrets shared with this team that the caller can read.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  teamId?: string;
}

export interface SecretListResponse {
  items: Array<SecretListResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  nextCursor: string | null;
}

export namespace SecretListResponse {
  export interface Item {
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * The member who created it; they reach it without a share. Null for secrets created before sharing.
     */
    createdBy: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @minLength 1
     * @maxLength 255
     */
    key: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
  }
}

export interface SecretCreateParams {
  /**
   * Secret name used to reference it in the organization.
   * @minLength 1
   * @maxLength 255
   * @pattern ^[A-Za-z_][A-Za-z0-9_]*$
   */
  key: string;
  /**
   * Secret plaintext value to encrypt and store. Retrieve and list operations return redacted summaries, not this value.
   * @minLength 1
   * @maxLength 64000
   */
  value: string;
}

export interface SecretCreateResponse {
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  /**
   * The member who created it; they reach it without a share. Null for secrets created before sharing.
   */
  createdBy: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * @minLength 1
   * @maxLength 255
   */
  key: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
}

export interface SecretRetrieveParams {
  organizationId: string;
}

export interface SecretRetrieveResponse {
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  /**
   * The member who created it; they reach it without a share. Null for secrets created before sharing.
   */
  createdBy: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * @minLength 1
   * @maxLength 255
   */
  key: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
}

export interface SecretUpdateParams {
  /**
   * Path param
   */
  organizationId: string;
  /**
   * Body param: Secret name used to reference it in the organization.
   * @minLength 1
   * @maxLength 255
   * @pattern ^[A-Za-z_][A-Za-z0-9_]*$
   */
  key?: string;
  /**
   * Body param: Secret plaintext value to encrypt and store. Retrieve and list operations return redacted summaries, not this value.
   * @minLength 1
   * @maxLength 64000
   */
  value?: string;
}

export interface SecretUpdateResponse {
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  /**
   * The member who created it; they reach it without a share. Null for secrets created before sharing.
   */
  createdBy: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * @minLength 1
   * @maxLength 255
   */
  key: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
}

export interface SecretDeleteParams {
  organizationId: string;
}

export interface SecretDeleteResponse {
  deleted: true;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
}
Secrets.Shares = Shares;

export declare namespace Secrets {
  export {
    type SecretListResponse as SecretListResponse,
    type SecretCreateResponse as SecretCreateResponse,
    type SecretRetrieveResponse as SecretRetrieveResponse,
    type SecretUpdateResponse as SecretUpdateResponse,
    type SecretDeleteResponse as SecretDeleteResponse,
    type SecretListParams as SecretListParams,
    type SecretCreateParams as SecretCreateParams,
    type SecretRetrieveParams as SecretRetrieveParams,
    type SecretUpdateParams as SecretUpdateParams,
    type SecretDeleteParams as SecretDeleteParams,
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
}
