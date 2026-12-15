// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';

export class Exchanges extends APIResource {
  /**
   * Read the message history with another Bot
   *
   * @param {string} peerID - The other Bot in the exchange.
   * @param {ExchangeListParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ExchangeListResponse>} Read the message history with another Bot
   *
   * @example
   * ```ts
   * const exchange = await client.bots.exchanges.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   limit: 50,
   * });
   * ```
   */
  list(
    peerID: string,
    params: ExchangeListParams,
    options?: RequestOptions,
  ): APIPromise<ExchangeListResponse> {
    const { botId, ...query } = params;
    return this._client.get(__scalarPath`/v1/bots/${botId}/exchanges/${peerID}`, { query, ...options });
  }
}

export interface ExchangeListParams {
  /**
   * Path param: The Bot ID.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId: string;
  /**
   * Query param: Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
   */
  cursor?: string;
  /**
   * Query param: Maximum number of items to return in one page. Use nextCursor from the response to fetch more items.
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

export interface ExchangeListResponse {
  items: Array<ExchangeListResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
   */
  nextCursor: string | null;
}

export namespace ExchangeListResponse {
  export interface Item {
    id: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    at: string;
    direction: 'incoming' | 'outgoing';
    peer: Item.Peer;
    content: string;
  }

  export namespace Item {
    export interface Peer {
      id: string;
      name: string;
    }
  }
}
export declare namespace Exchanges {
  export { type ExchangeListResponse as ExchangeListResponse, type ExchangeListParams as ExchangeListParams };
}
