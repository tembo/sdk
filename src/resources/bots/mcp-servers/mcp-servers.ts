// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../../resource';
import { APIPromise } from '../../../api-promise';
import type { RequestOptions } from '../../../internal/request-options';
import { path as __scalarPath } from '../../../internal/utils/path';
import * as ToolsAPI from './tools';
import { Tools, type ToolListResponse, type ToolListParams } from './tools';

export class McpServers extends APIResource {
  tools: ToolsAPI.Tools = new ToolsAPI.Tools(this._client);

  /**
   * List a Bot's MCP servers and whether it can use each
   *
   * @param {string} botID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpServerListResponse>} List a Bot's MCP servers and whether it can use each
   *
   * @example
   * ```ts
   * const mcpServer = await client.bots.mcpServers.list('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  list(botID: string, options?: RequestOptions): APIPromise<McpServerListResponse> {
    return this._client.get(__scalarPath`/v1/bots/${botID}/mcp-servers`, options);
  }

  /**
   * Remove one of the MCP servers a Bot can use
   *
   * @param {string} serverID
   * @param {McpServerRemoveParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpServerRemoveResponse>} Remove one of the MCP servers a Bot can use
   *
   * @example
   * ```ts
   * const mcpServer = await client.bots.mcpServers.remove('serverId', {
   *   botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  remove(
    serverID: string,
    params: McpServerRemoveParams,
    options?: RequestOptions,
  ): APIPromise<McpServerRemoveResponse> {
    const { botId } = params;
    return this._client.delete(__scalarPath`/v1/bots/${botId}/mcp-servers/${serverID}`, options);
  }
}

export interface McpServerListResponse {
  items: Array<McpServerListResponse.Item>;
}

export namespace McpServerListResponse {
  export interface Item {
    id: string;
    kind: 'workspace' | 'own';
    name: string;
    serverUrl: string | null;
    catalogType: string | null;
    personal: boolean;
    available: boolean;
  }
}

export interface McpServerRemoveParams {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId: string;
}

export interface McpServerRemoveResponse {
  ok: true;
}
McpServers.Tools = Tools;

export declare namespace McpServers {
  export {
    type McpServerListResponse as McpServerListResponse,
    type McpServerRemoveResponse as McpServerRemoveResponse,
    type McpServerRemoveParams as McpServerRemoveParams,
  };

  export { Tools as Tools, type ToolListResponse as ToolListResponse, type ToolListParams as ToolListParams };
}
