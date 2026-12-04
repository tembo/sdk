// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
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

export class McpConnections extends APIResource {
  shares: SharesAPI.Shares = new SharesAPI.Shares(this._client);

  /**
   * List MCP connections for the current organization with cursor pagination and optional search by name or URL. Command arguments, headers, and environment configuration are omitted.
   *
   * @param {McpConnectionListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpConnectionListResponse>} List MCP connections
   *
   * @example
   * ```ts
   * const mcpConnection = await client.mcpConnections.list({
   *   limit: 50,
   * });
   * ```
   */
  list(
    query: McpConnectionListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<McpConnectionListResponse> {
    return this._client.get('/v1/mcp-connections', { query, ...options });
  }

  /**
   * Create a new stdio or Streamable HTTP MCP connection. Remote connections support OAuth, Client Credentials (M2M), static headers, or Google ID tokens (self-hosted) and begin authorization when required; stdio commands are stored but never executed by this API.
   *
   * @param {McpConnectionCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpConnectionCreateResponse>} Create an MCP connection
   *
   * @example
   * ```ts
   * const mcpConnection = await client.mcpConnections.create({
   *   name: 'x',
   *   args: [],
   *   command: 'x',
   *   type: 'stdio',
   *   personal: false,
   * });
   * ```
   */
  create(body: McpConnectionCreateParams, options?: RequestOptions): APIPromise<McpConnectionCreateResponse> {
    return this._client.post('/v1/mcp-connections', { body, ...options });
  }

  /**
   * Retrieve MCP connection configuration and authentication details. Stored header values, environment values, OAuth tokens, and client secrets are never returned.
   *
   * @param {string} mcpConnectionID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpConnectionRetrieveResponse>} Retrieve an MCP connection
   *
   * @example
   * ```ts
   * const mcpConnection = await client.mcpConnections.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieve(mcpConnectionID: string, options?: RequestOptions): APIPromise<McpConnectionRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/mcp-connections/${mcpConnectionID}`, options);
  }

  /**
   * Update MCP configuration, including OAuth, Client Credentials (M2M), static-header, or Google ID token authentication. Supplied headers merge by key only for unchanged-server static_headers authentication; otherwise they are replaced. Environment values merge by key, null values remove individual keys, and a null environment clears all variables. Hidden credentials are preserved unless explicitly changed or authentication is replaced; changing a remote server URL clears credentials for the old server. Call authorize explicitly after changing the server or authentication to reconnect.
   *
   * @param {string} mcpConnectionID
   * @param {McpConnectionUpdateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpConnectionUpdateResponse>} Update an MCP connection
   *
   * @example
   * ```ts
   * const mcpConnection = await client.mcpConnections.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   type: 'remote',
   * });
   * ```
   */
  update(
    mcpConnectionID: string,
    body: McpConnectionUpdateParams,
    options?: RequestOptions,
  ): APIPromise<McpConnectionUpdateResponse> {
    return this._client.patch(__scalarPath`/v1/mcp-connections/${mcpConnectionID}`, { body, ...options });
  }

  /**
   * Delete an MCP connection in the current organization.
   *
   * @param {string} mcpConnectionID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpConnectionDeleteResponse>} Delete an MCP connection
   *
   * @example
   * ```ts
   * const mcpConnection = await client.mcpConnections.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  delete(mcpConnectionID: string, options?: RequestOptions): APIPromise<McpConnectionDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/mcp-connections/${mcpConnectionID}`, options);
  }

  /**
   * Connect or authorize a remote Streamable HTTP MCP connection, returning an OAuth URL when user authorization is required. Stdio connections are rejected because this action cannot authorize them.
   *
   * @param {string} mcpConnectionID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpConnectionAuthorizeResponse>} Authorize an MCP connection
   *
   * @example
   * ```ts
   * const mcpConnection = await client.mcpConnections.authorize('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  authorize(mcpConnectionID: string, options?: RequestOptions): APIPromise<McpConnectionAuthorizeResponse> {
    return this._client.post(__scalarPath`/v1/mcp-connections/${mcpConnectionID}/authorize`, options);
  }

  /**
   * Test a remote MCP connection by connecting to its server. Stdio connections are rejected because the API does not execute arbitrary local commands.
   *
   * @param {string} mcpConnectionID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<McpConnectionTestResponse>} Test an MCP connection
   *
   * @example
   * ```ts
   * const mcpConnection = await client.mcpConnections.test('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  test(mcpConnectionID: string, options?: RequestOptions): APIPromise<McpConnectionTestResponse> {
    return this._client.post(__scalarPath`/v1/mcp-connections/${mcpConnectionID}/test`, options);
  }
}

export interface McpConnectionListParams {
  /**
   * Filter by whether the MCP connection has completed connection or authorization.
   */
  connected?: boolean;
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
   * Search MCP connection names or server URLs.
   * @minLength 1
   * @maxLength 200
   */
  search?: string;
  /**
   * MCP connections shared with this team that the caller can read.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  teamId?: string;
}

export interface McpConnectionListResponse {
  items: Array<McpConnectionListResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  nextCursor: string | null;
}

export namespace McpConnectionListResponse {
  export interface Item {
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    connectedAt: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    serverUrl: string | null;
    type: 'remote' | 'stdio';
    /**
     * A personal connection acts as its creator: only they can use or manage it, and it can't be shared. Other connections reach their creator and whoever they are shared with.
     */
    personal: boolean;
    createdBy: string | null;
    /**
     * Deprecated, kept until older clients update; use personal instead. personal is the same as personal: true.
     * @deprecated
     */
    visibility: 'shared' | 'personal';
  }
}

export type McpConnectionCreateParams =
  | McpConnectionCreateParams.Variant0
  | McpConnectionCreateParams.Variant1;

export declare namespace McpConnectionCreateParams {
  export interface Variant0 {
    /**
     * Display name for the MCP connection.
     * @minLength 1
     * @maxLength 200
     */
    name: string;
    /**
     * Executable for the stdio MCP server. This API stores the command but never executes it.
     * @minLength 1
     * @maxLength 4096
     */
    command: string;
    /**
     * Use stdio for a command-based MCP server.
     */
    type: 'stdio';
    /**
     * Command-line arguments for the stdio server. Stored here, not executed by this API.
     * @default []
     * @maxItems 100
     */
    args?: Array<string>;
    /**
     * Environment variables for the stdio command. Values are write-only.
     */
    env?: Record<string, string>;
    /**
     * A personal connection acts as its creator: only they can use or manage it, and it can't be shared. Other connections reach their creator and whoever they are shared with.
     * @default false
     */
    personal?: boolean;
    /**
     * Initial audiences, written atomically. An empty array means only the creator. Omit to retain the legacy workspace default for nonpersonal connections.
     * @maxItems 100
     */
    share?: Array<Variant0.UnionMember0 | Variant0.UnionMember1 | Variant0.UnionMember2>;
    /**
     * Deprecated, kept until older clients update; use personal instead. personal is the same as personal: true.
     * @deprecated
     */
    visibility?: 'shared' | 'personal';
  }

  export namespace Variant0 {
    export interface UnionMember0 {
      /**
       * One active member.
       */
      type: 'user';
      /**
       * User ID of an active member.
       * @minLength 1
       */
      id: string;
    }

    export interface UnionMember1 {
      /**
       * Every member of a team.
       */
      type: 'team';
      /**
       * Team ID in this organization.
       * @minLength 1
       */
      id: string;
    }

    export interface UnionMember2 {
      /**
       * Everyone in the organization.
       */
      type: 'organization';
    }
  }

  export interface Variant1 {
    /**
     * Display name for the MCP connection.
     * @minLength 1
     * @maxLength 200
     */
    name: string;
    /**
     * HTTP or HTTPS MCP server endpoint. Changing it requires an explicit authType, clears old credentials, and requires authorization to reconnect.
     * @format uri
     */
    serverUrl: string;
    /**
     * Audience of the Google ID token, usually the URL the MCP server or its gateway validates. Required for google_id_token.
     * @minLength 1
     * @maxLength 2048
     * @pattern ^[A-Za-z0-9._~:/?=@-]+$
     */
    audience?: string;
    /**
     * Authentication method: OAuth user authorization (oauth), Client Credentials (M2M) using client_credentials, static request headers (static_headers), or a Google-signed ID token for audience minted from the Tembo API's own Google identity (google_id_token, self-hosted installs only).
     * @default oauth
     */
    authType?: 'oauth' | 'client_credentials' | 'static_headers' | 'google_id_token';
    /**
     * OAuth client ID. Required for client_credentials or pre_registered OAuth.
     * @minLength 1
     * @maxLength 4096
     */
    clientId?: string;
    /**
     * Write-only OAuth client secret. Required for client_credentials; optional for pre_registered OAuth.
     * @minLength 1
     * @maxLength 65536
     */
    clientSecret?: string;
    /**
     * Request headers for static-header or automatic OAuth authentication. Values are write-only.
     */
    headers?: Record<string, string>;
    /**
     * public servers are reached directly. tailnet servers are reached only from sessions, through the organization's Tailscale integration; Tembo's API never contacts them, so they authenticate with the tailnet ACL and optional static headers. Set at creation and cannot be changed.
     * @default public
     */
    network?: 'public' | 'tailnet';
    /**
     * Register an OAuth client automatically or use pre-registered clientId and optional clientSecret.
     * @default automatic
     */
    oauthRegistration?: 'automatic' | 'pre_registered';
    /**
     * OAuth scopes requested for client credentials or pre-registered OAuth.
     * @minLength 1
     * @maxLength 4096
     */
    scope?: string;
    /**
     * Use remote for a Streamable HTTP MCP server.
     * @default remote
     */
    type?: 'remote';
    /**
     * A personal connection acts as its creator: only they can use or manage it, and it can't be shared. Other connections reach their creator and whoever they are shared with.
     * @default false
     */
    personal?: boolean;
    /**
     * Initial audiences, written atomically. An empty array means only the creator. Omit to retain the legacy workspace default for nonpersonal connections.
     * @maxItems 100
     */
    share?: Array<Variant1.UnionMember0 | Variant1.UnionMember1 | Variant1.UnionMember2>;
    /**
     * Deprecated, kept until older clients update; use personal instead. personal is the same as personal: true.
     * @deprecated
     */
    visibility?: 'shared' | 'personal';
  }

  export namespace Variant1 {
    export interface UnionMember0 {
      /**
       * One active member.
       */
      type: 'user';
      /**
       * User ID of an active member.
       * @minLength 1
       */
      id: string;
    }

    export interface UnionMember1 {
      /**
       * Every member of a team.
       */
      type: 'team';
      /**
       * Team ID in this organization.
       * @minLength 1
       */
      id: string;
    }

    export interface UnionMember2 {
      /**
       * Everyone in the organization.
       */
      type: 'organization';
    }
  }
}

export interface McpConnectionCreateResponse {
  /**
   * @format uri
   */
  authorizationUrl: string | null;
  connection: McpConnectionCreateResponse.Connection;
}

export namespace McpConnectionCreateResponse {
  export interface Connection {
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    connectedAt: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    serverUrl: string | null;
    type: 'remote' | 'stdio';
    /**
     * A personal connection acts as its creator: only they can use or manage it, and it can't be shared. Other connections reach their creator and whoever they are shared with.
     */
    personal: boolean;
    createdBy: string | null;
    /**
     * Command-line arguments for the stdio server. Stored here, not executed by this API.
     * @maxItems 100
     */
    args: Array<string> | null;
    /**
     * Google ID token audience for google_id_token connections.
     */
    audience: string | null;
    /**
     * Authentication method: OAuth user authorization (oauth), Client Credentials (M2M) using client_credentials, static request headers (static_headers), or a Google-signed ID token for audience minted from the Tembo API's own Google identity (google_id_token, self-hosted installs only).
     */
    authType: 'oauth' | 'client_credentials' | 'static_headers' | 'google_id_token' | null;
    command: string | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    envKeys: Array<string>;
    headerKeys: Array<string>;
    /**
     * public servers are reached directly. tailnet servers are reached only from sessions, through the organization's Tailscale integration; Tembo's API never contacts them, so they authenticate with the tailnet ACL and optional static headers. Set at creation and cannot be changed.
     */
    network: 'public' | 'tailnet';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
    /**
     * Deprecated, kept until older clients update; use personal instead. personal is the same as personal: true.
     * @deprecated
     */
    visibility: 'shared' | 'personal';
  }
}

export interface McpConnectionRetrieveResponse {
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  connectedAt: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  name: string;
  serverUrl: string | null;
  type: 'remote' | 'stdio';
  /**
   * A personal connection acts as its creator: only they can use or manage it, and it can't be shared. Other connections reach their creator and whoever they are shared with.
   */
  personal: boolean;
  createdBy: string | null;
  /**
   * Command-line arguments for the stdio server. Stored here, not executed by this API.
   * @maxItems 100
   */
  args: Array<string> | null;
  /**
   * Google ID token audience for google_id_token connections.
   */
  audience: string | null;
  /**
   * Authentication method: OAuth user authorization (oauth), Client Credentials (M2M) using client_credentials, static request headers (static_headers), or a Google-signed ID token for audience minted from the Tembo API's own Google identity (google_id_token, self-hosted installs only).
   */
  authType: 'oauth' | 'client_credentials' | 'static_headers' | 'google_id_token' | null;
  command: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  envKeys: Array<string>;
  headerKeys: Array<string>;
  /**
   * public servers are reached directly. tailnet servers are reached only from sessions, through the organization's Tailscale integration; Tembo's API never contacts them, so they authenticate with the tailnet ACL and optional static headers. Set at creation and cannot be changed.
   */
  network: 'public' | 'tailnet';
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * Deprecated, kept until older clients update; use personal instead. personal is the same as personal: true.
   * @deprecated
   */
  visibility: 'shared' | 'personal';
}

export type McpConnectionUpdateParams =
  | McpConnectionUpdateParams.Variant0
  | McpConnectionUpdateParams.Variant1;

export declare namespace McpConnectionUpdateParams {
  export interface Variant0 {
    /**
     * Connection type must remain remote; transport type cannot be changed by update.
     */
    type: 'remote';
    /**
     * Display name for the MCP connection.
     * @minLength 1
     * @maxLength 200
     */
    name?: string;
    /**
     * HTTP or HTTPS MCP server endpoint. Changing it requires an explicit authType, clears old credentials, and requires authorization to reconnect.
     * @format uri
     */
    serverUrl?: string;
    /**
     * Audience of the Google ID token, usually the URL the MCP server or its gateway validates. Required for google_id_token.
     * @minLength 1
     * @maxLength 2048
     * @pattern ^[A-Za-z0-9._~:/?=@-]+$
     */
    audience?: string;
    /**
     * Authentication method: OAuth user authorization (oauth), Client Credentials (M2M) using client_credentials, static request headers (static_headers), or a Google-signed ID token for audience minted from the Tembo API's own Google identity (google_id_token, self-hosted installs only).
     */
    authType?: 'oauth' | 'client_credentials' | 'static_headers' | 'google_id_token';
    /**
     * OAuth client ID when replacing authentication. Requires authType; required for client_credentials or pre_registered OAuth.
     * @minLength 1
     * @maxLength 4096
     */
    clientId?: string;
    /**
     * Write-only client secret when replacing authentication. Requires authType; required for client_credentials.
     * @minLength 1
     * @maxLength 65536
     */
    clientSecret?: string;
    /**
     * Requires authType. Merges by key only when keeping static_headers authentication and the same server URL; otherwise replaces stored headers. Null values remove keys; static_headers requires at least one header. Values are write-only.
     */
    headers?: Record<string, string | null> | null;
    /**
     * Register an OAuth client automatically or use pre-registered clientId and optional clientSecret.
     */
    oauthRegistration?: 'automatic' | 'pre_registered';
    /**
     * OAuth scopes when replacing authentication. Requires authType.
     * @minLength 1
     * @maxLength 4096
     */
    scope?: string;
  }

  export interface Variant1 {
    /**
     * Connection type must remain stdio; transport type cannot be changed by update.
     */
    type: 'stdio';
    /**
     * Replace the stored stdio server executable. This API never executes it.
     * @minLength 1
     * @maxLength 4096
     */
    command?: string;
    /**
     * Display name for the MCP connection.
     * @minLength 1
     * @maxLength 200
     */
    name?: string;
    /**
     * Command-line arguments for the stdio server. Stored here, not executed by this API.
     * @maxItems 100
     */
    args?: Array<string> | null;
    /**
     * Merge write-only environment variables by key. A null value removes a key; null for the entire env field clears all variables.
     */
    env?: Record<string, string | null> | null;
  }
}

export interface McpConnectionUpdateResponse {
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  connectedAt: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  name: string;
  serverUrl: string | null;
  type: 'remote' | 'stdio';
  /**
   * A personal connection acts as its creator: only they can use or manage it, and it can't be shared. Other connections reach their creator and whoever they are shared with.
   */
  personal: boolean;
  createdBy: string | null;
  /**
   * Command-line arguments for the stdio server. Stored here, not executed by this API.
   * @maxItems 100
   */
  args: Array<string> | null;
  /**
   * Google ID token audience for google_id_token connections.
   */
  audience: string | null;
  /**
   * Authentication method: OAuth user authorization (oauth), Client Credentials (M2M) using client_credentials, static request headers (static_headers), or a Google-signed ID token for audience minted from the Tembo API's own Google identity (google_id_token, self-hosted installs only).
   */
  authType: 'oauth' | 'client_credentials' | 'static_headers' | 'google_id_token' | null;
  command: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  envKeys: Array<string>;
  headerKeys: Array<string>;
  /**
   * public servers are reached directly. tailnet servers are reached only from sessions, through the organization's Tailscale integration; Tembo's API never contacts them, so they authenticate with the tailnet ACL and optional static headers. Set at creation and cannot be changed.
   */
  network: 'public' | 'tailnet';
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * Deprecated, kept until older clients update; use personal instead. personal is the same as personal: true.
   * @deprecated
   */
  visibility: 'shared' | 'personal';
}

export interface McpConnectionDeleteResponse {
  deleted: true;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
}

export interface McpConnectionAuthorizeResponse {
  /**
   * @format uri
   */
  authorizationUrl: string | null;
  connection: McpConnectionAuthorizeResponse.Connection;
}

export namespace McpConnectionAuthorizeResponse {
  export interface Connection {
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    connectedAt: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    serverUrl: string | null;
    type: 'remote' | 'stdio';
    /**
     * A personal connection acts as its creator: only they can use or manage it, and it can't be shared. Other connections reach their creator and whoever they are shared with.
     */
    personal: boolean;
    createdBy: string | null;
    /**
     * Command-line arguments for the stdio server. Stored here, not executed by this API.
     * @maxItems 100
     */
    args: Array<string> | null;
    /**
     * Google ID token audience for google_id_token connections.
     */
    audience: string | null;
    /**
     * Authentication method: OAuth user authorization (oauth), Client Credentials (M2M) using client_credentials, static request headers (static_headers), or a Google-signed ID token for audience minted from the Tembo API's own Google identity (google_id_token, self-hosted installs only).
     */
    authType: 'oauth' | 'client_credentials' | 'static_headers' | 'google_id_token' | null;
    command: string | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    envKeys: Array<string>;
    headerKeys: Array<string>;
    /**
     * public servers are reached directly. tailnet servers are reached only from sessions, through the organization's Tailscale integration; Tembo's API never contacts them, so they authenticate with the tailnet ACL and optional static headers. Set at creation and cannot be changed.
     */
    network: 'public' | 'tailnet';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
    /**
     * Deprecated, kept until older clients update; use personal instead. personal is the same as personal: true.
     * @deprecated
     */
    visibility: 'shared' | 'personal';
  }
}

export interface McpConnectionTestResponse {
  success: true;
}
McpConnections.Shares = Shares;

export declare namespace McpConnections {
  export {
    type McpConnectionListResponse as McpConnectionListResponse,
    type McpConnectionCreateResponse as McpConnectionCreateResponse,
    type McpConnectionRetrieveResponse as McpConnectionRetrieveResponse,
    type McpConnectionUpdateResponse as McpConnectionUpdateResponse,
    type McpConnectionDeleteResponse as McpConnectionDeleteResponse,
    type McpConnectionAuthorizeResponse as McpConnectionAuthorizeResponse,
    type McpConnectionTestResponse as McpConnectionTestResponse,
    type McpConnectionListParams as McpConnectionListParams,
    type McpConnectionCreateParams as McpConnectionCreateParams,
    type McpConnectionUpdateParams as McpConnectionUpdateParams,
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
