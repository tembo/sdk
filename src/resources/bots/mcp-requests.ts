// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';

export class McpRequests extends APIResource {
  /**
   * List a Bot's requests to enable or install MCP servers
   *
   * @param {string} botID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpRequestListResponse>} List a Bot's requests to enable or install MCP servers
   *
   * @example
   * ```ts
   * const mcpRequest = await client.bots.mcpRequests.list('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  list(botID: string, options?: RequestOptions): APIPromise<McpRequestListResponse> {
    return this._client.get(__scalarPath`/v1/bots/${botID}/mcp-requests`, options);
  }

  /**
   * Enable the workspace MCP server a Bot asked for
   *
   * @param {string} requestID
   * @param {McpRequestEnableParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpRequestEnableResponse>} Enable the workspace MCP server a Bot asked for
   *
   * @example
   * ```ts
   * const mcpRequest = await client.bots.mcpRequests.enable('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  enable(
    requestID: string,
    params: McpRequestEnableParams,
    options?: RequestOptions,
  ): APIPromise<McpRequestEnableResponse> {
    const { botId } = params;
    return this._client.post(__scalarPath`/v1/bots/${botId}/mcp-requests/${requestID}/enable`, options);
  }

  /**
   * Remove the MCP server a Bot asked to stop using
   *
   * @param {string} requestID
   * @param {McpRequestRemoveParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpRequestRemoveResponse>} Remove the MCP server a Bot asked to stop using
   *
   * @example
   * ```ts
   * const mcpRequest = await client.bots.mcpRequests.remove('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  remove(
    requestID: string,
    params: McpRequestRemoveParams,
    options?: RequestOptions,
  ): APIPromise<McpRequestRemoveResponse> {
    const { botId } = params;
    return this._client.post(__scalarPath`/v1/bots/${botId}/mcp-requests/${requestID}/remove`, options);
  }

  /**
   * Install the MCP server a Bot asked for: returns where to sign in with OAuth, or connects it with an API key
   *
   * @param {string} requestID
   * @param {McpRequestConnectParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpRequestConnectResponse>} Install the MCP server a Bot asked for: returns where to sign in with OAuth, or connects it with an API key
   *
   * @example
   * ```ts
   * const mcpRequest = await client.bots.mcpRequests.connect('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  connect(
    requestID: string,
    params: McpRequestConnectParams,
    options?: RequestOptions,
  ): APIPromise<McpRequestConnectResponse> {
    const { botId, ...body } = params;
    return this._client.post(__scalarPath`/v1/bots/${botId}/mcp-requests/${requestID}/connect`, {
      body,
      ...options,
    });
  }

  /**
   * Turn down the MCP server a Bot asked for
   *
   * @param {string} requestID
   * @param {McpRequestDismissParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpRequestDismissResponse>} Turn down the MCP server a Bot asked for
   *
   * @example
   * ```ts
   * const mcpRequest = await client.bots.mcpRequests.dismiss('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  dismiss(
    requestID: string,
    params: McpRequestDismissParams,
    options?: RequestOptions,
  ): APIPromise<McpRequestDismissResponse> {
    const { botId } = params;
    return this._client.post(__scalarPath`/v1/bots/${botId}/mcp-requests/${requestID}/dismiss`, options);
  }
}

export interface McpRequestListResponse {
  items: Array<McpRequestListResponse.Item>;
}

export namespace McpRequestListResponse {
  export interface Item {
    id: string;
    kind: 'enable' | 'install' | 'remove';
    name: string;
    serverUrl: string | null;
    endpoint: string | null;
    catalogType: string | null;
    personal: boolean;
    authType: 'oauth' | 'api_key' | null;
    headerName: string | null;
    status: 'pending' | 'done' | 'dismissed';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    askedAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    resolvedAt: string | null;
  }
}

export interface McpRequestEnableParams {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId: string;
}

export interface McpRequestEnableResponse {
  request: McpRequestEnableResponse.Request;
}

export namespace McpRequestEnableResponse {
  export interface Request {
    id: string;
    kind: 'enable' | 'install' | 'remove';
    name: string;
    serverUrl: string | null;
    endpoint: string | null;
    catalogType: string | null;
    personal: boolean;
    authType: 'oauth' | 'api_key' | null;
    headerName: string | null;
    status: 'pending' | 'done' | 'dismissed';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    askedAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    resolvedAt: string | null;
  }
}

export interface McpRequestRemoveParams {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId: string;
}

export interface McpRequestRemoveResponse {
  request: McpRequestRemoveResponse.Request;
}

export namespace McpRequestRemoveResponse {
  export interface Request {
    id: string;
    kind: 'enable' | 'install' | 'remove';
    name: string;
    serverUrl: string | null;
    endpoint: string | null;
    catalogType: string | null;
    personal: boolean;
    authType: 'oauth' | 'api_key' | null;
    headerName: string | null;
    status: 'pending' | 'done' | 'dismissed';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    askedAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    resolvedAt: string | null;
  }
}

export interface McpRequestConnectParams {
  /**
   * Path param
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId: string;
  /**
   * Body param
   * @maxLength 4096
   */
  apiKey?: string;
}

export interface McpRequestConnectResponse {
  authorizationUrl: string | null;
  request: McpRequestConnectResponse.Request;
}

export namespace McpRequestConnectResponse {
  export interface Request {
    id: string;
    kind: 'enable' | 'install' | 'remove';
    name: string;
    serverUrl: string | null;
    endpoint: string | null;
    catalogType: string | null;
    personal: boolean;
    authType: 'oauth' | 'api_key' | null;
    headerName: string | null;
    status: 'pending' | 'done' | 'dismissed';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    askedAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    resolvedAt: string | null;
  }
}

export interface McpRequestDismissParams {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId: string;
}

export interface McpRequestDismissResponse {
  request: McpRequestDismissResponse.Request;
}

export namespace McpRequestDismissResponse {
  export interface Request {
    id: string;
    kind: 'enable' | 'install' | 'remove';
    name: string;
    serverUrl: string | null;
    endpoint: string | null;
    catalogType: string | null;
    personal: boolean;
    authType: 'oauth' | 'api_key' | null;
    headerName: string | null;
    status: 'pending' | 'done' | 'dismissed';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    askedAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    resolvedAt: string | null;
  }
}
export declare namespace McpRequests {
  export {
    type McpRequestListResponse as McpRequestListResponse,
    type McpRequestEnableResponse as McpRequestEnableResponse,
    type McpRequestRemoveResponse as McpRequestRemoveResponse,
    type McpRequestConnectResponse as McpRequestConnectResponse,
    type McpRequestDismissResponse as McpRequestDismissResponse,
    type McpRequestEnableParams as McpRequestEnableParams,
    type McpRequestRemoveParams as McpRequestRemoveParams,
    type McpRequestConnectParams as McpRequestConnectParams,
    type McpRequestDismissParams as McpRequestDismissParams,
  };
}
