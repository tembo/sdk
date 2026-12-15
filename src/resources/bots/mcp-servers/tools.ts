// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../../resource';
import { APIPromise } from '../../../api-promise';
import type { RequestOptions } from '../../../internal/request-options';
import { path as __scalarPath } from '../../../internal/utils/path';

export class Tools extends APIResource {
  /**
   * List the tools one of a Bot's MCP servers gives it
   *
   * @param {string} serverID
   * @param {ToolListParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ToolListResponse>} List the tools one of a Bot's MCP servers gives it
   *
   * @example
   * ```ts
   * const tool = await client.bots.mcpServers.tools.list('serverId', {
   *   botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  list(serverID: string, params: ToolListParams, options?: RequestOptions): APIPromise<ToolListResponse> {
    const { botId } = params;
    return this._client.get(__scalarPath`/v1/bots/${botId}/mcp-servers/${serverID}/tools`, options);
  }
}

export interface ToolListParams {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId: string;
}

export interface ToolListResponse {
  items: Array<ToolListResponse.Item>;
}

export namespace ToolListResponse {
  export interface Item {
    name: string;
    title: string | null;
    description: string | null;
    readOnly: boolean | null;
  }
}
export declare namespace Tools {
  export { type ToolListResponse as ToolListResponse, type ToolListParams as ToolListParams };
}
