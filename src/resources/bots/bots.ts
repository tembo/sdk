// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';
import * as ModelsAPI from './models';
import { Models, type ModelListResponse, type ModelListParams } from './models';
import * as MessagesAPI from './messages';
import {
  Messages,
  type MessageListResponse,
  type MessageCreateResponse,
  type MessageListParams,
  type MessageCreateParams,
} from './messages';
import * as ExchangesAPI from './exchanges';
import { Exchanges, type ExchangeListResponse, type ExchangeListParams } from './exchanges';
import * as RoutinesAPI from './routines';
import {
  Routines,
  type RoutineListResponse,
  type RoutineCreateResponse,
  type RoutineUpdateResponse,
  type RoutineDeleteResponse,
  type RoutineListParams,
  type RoutineCreateParams,
  type RoutineUpdateParams,
  type RoutineDeleteParams,
} from './routines';
import * as IconAPI from './icon';
import {
  Icon,
  type IconRetrieveResponse,
  type IconUpdateResponse,
  type IconDeleteResponse,
  type IconUpdateParams,
} from './icon';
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
import * as McpServersAPI from './mcp-servers/mcp-servers';
import {
  McpServers,
  type McpServerListResponse,
  type McpServerRemoveResponse,
  type McpServerRemoveParams,
} from './mcp-servers/mcp-servers';
import * as McpRequestsAPI from './mcp-requests';
import {
  McpRequests,
  type McpRequestListResponse,
  type McpRequestEnableResponse,
  type McpRequestRemoveResponse,
  type McpRequestConnectResponse,
  type McpRequestDismissResponse,
  type McpRequestEnableParams,
  type McpRequestRemoveParams,
  type McpRequestConnectParams,
  type McpRequestDismissParams,
} from './mcp-requests';
import * as SlackAPI from './slack';
import {
  Slack,
  type SlackRetrieveResponse,
  type SlackCreateResponse,
  type SlackDeleteResponse,
  type SlackConnectConfigurationResponse,
  type SlackCompleteInstallResponse,
  type SlackCreateParams,
  type SlackConnectConfigurationParams,
  type SlackCompleteInstallParams,
} from './slack';
import * as TemplatesAPI from './templates';
import {
  Templates,
  type TemplateListResponse,
  type TemplateRetrieveResponse,
  type TemplateListParams,
} from './templates';

export class Bots extends APIResource {
  models: ModelsAPI.Models = new ModelsAPI.Models(this._client);
  messages: MessagesAPI.Messages = new MessagesAPI.Messages(this._client);
  exchanges: ExchangesAPI.Exchanges = new ExchangesAPI.Exchanges(this._client);
  routines: RoutinesAPI.Routines = new RoutinesAPI.Routines(this._client);
  icon: IconAPI.Icon = new IconAPI.Icon(this._client);
  shares: SharesAPI.Shares = new SharesAPI.Shares(this._client);
  mcpServers: McpServersAPI.McpServers = new McpServersAPI.McpServers(this._client);
  mcpRequests: McpRequestsAPI.McpRequests = new McpRequestsAPI.McpRequests(this._client);
  slack: SlackAPI.Slack = new SlackAPI.Slack(this._client);
  templates: TemplatesAPI.Templates = new TemplatesAPI.Templates(this._client);

  /**
   * List the Bots the caller owns or that are shared with them, newest first.
   *
   * @param {BotListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BotListResponse>} List Bots
   *
   * @example
   * ```ts
   * const bot = await client.bots.list({
   *   limit: 50,
   * });
   * ```
   */
  list(query: BotListParams | null | undefined = {}, options?: RequestOptions): APIPromise<BotListResponse> {
    return this._client.get('/v1/bots', { query, ...options });
  }

  /**
   * Create a Bot: a long-lived agent with a name and standing instructions that can be messaged. The caller becomes its owner, and it is private to them unless `share` names others. It needs the `bot:write` permission. `projectId` is optional: with an active project in this workspace, the sessions the Bot starts use its environment and repositories; without one, they start without a project unless the Bot names one. `model` defaults to claude-opus-5-6 with the model's default effort and fast mode off. With `templateId`, the Bot starts from that template: its name, instructions, look and model settings fill in whatever the request leaves out, and a template model the workspace lacks falls back to the default.
   *
   * @param {BotCreateParams} [body] - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BotCreateResponse>} Create a Bot
   *
   * @example
   * ```ts
   * const bot = await client.bots.create();
   * ```
   */
  create(
    body: BotCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BotCreateResponse> {
    return this._client.post('/v1/bots', { body, ...options });
  }

  /**
   * Retrieve a Bot the caller owns or that is shared with them, including its instructions and model settings.
   *
   * @param {string} botID - The Bot ID.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BotRetrieveResponse>} Retrieve a Bot
   *
   * @example
   * ```ts
   * const bot = await client.bots.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieve(botID: string, options?: RequestOptions): APIPromise<BotRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/bots/${botID}`, options);
  }

  /**
   * Change a Bot's instructions, name, project, look (its drawn avatar), model, effort or fast mode. Only the Bot's owner can change it. Omitted fields keep their values; a null `projectId` removes the Bot's project. An uploaded profile image shows instead of the look until deleteBotIcon removes it.
   *
   * @param {string} botID - The Bot ID.
   * @param {BotUpdateParams} [body] - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BotUpdateResponse>} Change a Bot's instructions, name, avatar, model, effort or fast mode
   *
   * @example
   * ```ts
   * const bot = await client.bots.update('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  update(
    botID: string,
    body: BotUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BotUpdateResponse> {
    return this._client.patch(__scalarPath`/v1/bots/${botID}`, { body, ...options });
  }

  /**
   * Delete a Bot
   *
   * @param {string} botID - The Bot ID.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BotDeleteResponse>} Delete a Bot
   *
   * @example
   * ```ts
   * const bot = await client.bots.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  delete(botID: string, options?: RequestOptions): APIPromise<BotDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/bots/${botID}`, options);
  }

  /**
   * Stop a Bot's current turn
   *
   * @param {string} botID - The Bot ID.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BotStopResponse>} Stop a Bot's current turn
   *
   * @example
   * ```ts
   * const bot = await client.bots.stop('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  stop(botID: string, options?: RequestOptions): APIPromise<BotStopResponse> {
    return this._client.post(__scalarPath`/v1/bots/${botID}/stop`, options);
  }

  /**
   * Draft a name, project and instructions for a new Bot that keeps doing a session's job, from a session the caller can read, such as the agent's own session when asked to turn itself into a Bot. This only drafts: it creates no Bot and changes nothing, the session included. To create the Bot, pass the returned `name`, `projectId` and `instructions` to createBot. It needs the `bot:write` permission, and Bots can't call it. Callers who can't read the session's messages get its title as the name and empty instructions. Each member's draft of a session is reused briefly, and past the per-member and per-workspace limits the session's title and task are returned as they are.
   *
   * @param {BotDraftFromSessionParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BotDraftFromSessionResponse>} Draft a Bot from a session
   *
   * @example
   * ```ts
   * const bot = await client.bots.draftFromSession({
   *   sessionId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  draftFromSession(
    body: BotDraftFromSessionParams,
    options?: RequestOptions,
  ): APIPromise<BotDraftFromSessionResponse> {
    return this._client.post('/v1/bots/draft-from-session', { body, ...options });
  }

  /**
   * Run a Bot's latest stopped turn again. Adds a message from the caller that quotes the stopped messages and asks the Bot to finish where it left off, then wakes it. Fails while the Bot is working, while messages wait to run, or when its latest turn wasn't stopped.
   *
   * @param {string} botID - The Bot ID.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BotResumeResponse>} Resume a Bot's stopped turn
   *
   * @example
   * ```ts
   * const bot = await client.bots.resume('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  resume(botID: string, options?: RequestOptions): APIPromise<BotResumeResponse> {
    return this._client.post(__scalarPath`/v1/bots/${botID}/resume`, options);
  }
}

export interface BotListParams {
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

export interface BotListResponse {
  items: Array<BotListResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  nextCursor: string | null;
}

export namespace BotListResponse {
  export interface Item {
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
    look: Item.UnionMember0 | Item.UnionMember1 | null;
    canManage: boolean;
    projectId: string | null;
    effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
    fastMode: boolean;
    /**
     * The subscription whose limit has the Bot on Tembo managed inference, and when that limit resets.
     */
    inferenceFallback: Item.InferenceFallback | null;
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
    lastTurn: Item.LastTurn;
    runningSessions: Array<Item.RunningSession>;
  }

  export namespace Item {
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

    export interface LastTurn {
      text: string | null;
      startedAt: string | null;
      finishedAt: string | null;
    }

    export interface RunningSession {
      id: string;
      title: string;
      /**
       * Whether the session is paused on questions for a person.
       */
      needsInput: boolean;
    }
  }
}

export interface BotCreateParams {
  /**
   * The model the Bot runs on: a name from the list of Bot models. Defaults to claude-opus-5-6 when creating.
   */
  model?: string;
  /**
   * Reasoning effort, if the model offers it. Null uses the model's default.
   */
  effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
  /**
   * Run in fast mode, if the model offers it. Defaults to off.
   */
  fastMode?: boolean;
  /**
   * Start from a Bot template: the Bot takes its name, instructions, look and model settings unless they're given here.
   */
  templateId?:
    | 'polish-engineer'
    | 'product-engineer'
    | 'qa-engineer'
    | 'anomaly-watcher'
    | 'code-health-engineer'
    | 'performance-engineer'
    | 'migration-engineer'
    | 'mobile-engineer'
    | 'internal-tools-engineer'
    | 'data-analyst'
    | 'chief-of-staff'
    | 'agent-coach'
    | 'technical-writer'
    | 'build-engineer'
    | 'on-call-engineer'
    | 'workflow-importer';
  /**
   * The Bot's display name. Required unless `templateId` is given, which defaults it to the template's name.
   * @minLength 1
   * @maxLength 80
   */
  name?: string;
  /**
   * ID of an active project in this workspace (see the project list): the sessions the Bot starts use its environment and repositories. Omit or use null to create the Bot without a project; one can be added later.
   * @minLength 1
   */
  projectId?: string | null;
  /**
   * Who besides you can see and message the Bot. Omit to keep it private.
   * @maxItems 50
   */
  share?: Array<BotCreateParams.UnionMember0 | BotCreateParams.UnionMember1 | BotCreateParams.UnionMember2>;
  /**
   * The Bot's job description: standing instructions it follows in every conversation. Defaults to empty.
   * @maxLength 20000
   */
  instructions?: string;
  /**
   * The Bot's drawn avatar: a head in one of the shapes and colors its look picker offers. Omit for a head picked from the Bot's ID.
   */
  look?: BotCreateParams.Look;
}

export namespace BotCreateParams {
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

  export interface Look {
    kind: 'head';
    /**
     * The head's shape.
     */
    shape:
      | 'orb'
      | 'tab'
      | 'slab'
      | 'hex'
      | 'diamond'
      | 'prism'
      | 'visor'
      | 'gem'
      | 'shard'
      | 'lock'
      | 'vault'
      | 'cloud'
      | 'flower'
      | 'clover'
      | 'badge'
      | 'burst'
      | 'gear'
      | 'spark';
    /**
     * The head's color: Red #E5484D, Orange #F76B15, Yellow #FFC53D, Lime #8DB600, Green #2FA84F, Teal #0FB5AE, Sky #38BDF8, Blue #3E63DD, Violet #8E4EC6, Pink #E93D82, Brown #A0663A, Graphite #2B2D31.
     */
    color:
      | '#E5484D'
      | '#F76B15'
      | '#FFC53D'
      | '#8DB600'
      | '#2FA84F'
      | '#0FB5AE'
      | '#38BDF8'
      | '#3E63DD'
      | '#8E4EC6'
      | '#E93D82'
      | '#A0663A'
      | '#2B2D31';
  }
}

export interface BotCreateResponse {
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
  look: BotCreateResponse.UnionMember0 | BotCreateResponse.UnionMember1 | null;
  canManage: boolean;
  projectId: string | null;
  effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
  fastMode: boolean;
  /**
   * The subscription whose limit has the Bot on Tembo managed inference, and when that limit resets.
   */
  inferenceFallback: BotCreateResponse.InferenceFallback | null;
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

export namespace BotCreateResponse {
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

export interface BotRetrieveResponse {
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
  look: BotRetrieveResponse.UnionMember0 | BotRetrieveResponse.UnionMember1 | null;
  canManage: boolean;
  projectId: string | null;
  effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
  fastMode: boolean;
  /**
   * The subscription whose limit has the Bot on Tembo managed inference, and when that limit resets.
   */
  inferenceFallback: BotRetrieveResponse.InferenceFallback | null;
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

export namespace BotRetrieveResponse {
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

export interface BotUpdateParams {
  /**
   * The model the Bot runs on: a name from the list of Bot models. Defaults to claude-opus-5-6 when creating.
   */
  model?: string;
  /**
   * Reasoning effort, if the model offers it. Null uses the model's default.
   */
  effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
  /**
   * Run in fast mode, if the model offers it. Defaults to off.
   */
  fastMode?: boolean;
  /**
   * Updated standing instructions. Use an empty string to clear them.
   * @maxLength 20000
   */
  instructions?: string;
  /**
   * The Bot's display name.
   * @minLength 1
   * @maxLength 80
   */
  name?: string;
  /**
   * The Bot's drawn avatar: a head in one of the shapes and colors its look picker offers. Omit for a head picked from the Bot's ID.
   */
  look?: BotUpdateParams.Look | null;
  /**
   * A new project for the Bot, from this workspace's active projects, or null to remove its project. Omit to keep it.
   * @minLength 1
   */
  projectId?: string | null;
}

export namespace BotUpdateParams {
  export interface Look {
    kind: 'head';
    /**
     * The head's shape.
     */
    shape:
      | 'orb'
      | 'tab'
      | 'slab'
      | 'hex'
      | 'diamond'
      | 'prism'
      | 'visor'
      | 'gem'
      | 'shard'
      | 'lock'
      | 'vault'
      | 'cloud'
      | 'flower'
      | 'clover'
      | 'badge'
      | 'burst'
      | 'gear'
      | 'spark';
    /**
     * The head's color: Red #E5484D, Orange #F76B15, Yellow #FFC53D, Lime #8DB600, Green #2FA84F, Teal #0FB5AE, Sky #38BDF8, Blue #3E63DD, Violet #8E4EC6, Pink #E93D82, Brown #A0663A, Graphite #2B2D31.
     */
    color:
      | '#E5484D'
      | '#F76B15'
      | '#FFC53D'
      | '#8DB600'
      | '#2FA84F'
      | '#0FB5AE'
      | '#38BDF8'
      | '#3E63DD'
      | '#8E4EC6'
      | '#E93D82'
      | '#A0663A'
      | '#2B2D31';
  }
}

export interface BotUpdateResponse {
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
  look: BotUpdateResponse.UnionMember0 | BotUpdateResponse.UnionMember1 | null;
  canManage: boolean;
  projectId: string | null;
  effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
  fastMode: boolean;
  /**
   * The subscription whose limit has the Bot on Tembo managed inference, and when that limit resets.
   */
  inferenceFallback: BotUpdateResponse.InferenceFallback | null;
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

export namespace BotUpdateResponse {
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

export interface BotDeleteResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  deleted: true;
}

export interface BotStopResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  status: string;
}

export interface BotDraftFromSessionParams {
  /**
   * ID of a session the caller can read.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sessionId: string;
}

export interface BotDraftFromSessionResponse {
  /**
   * A short role name drafted from the session, or its title when that fails.
   */
  name: string;
  /**
   * The session's project, when it has an active one the caller can use.
   */
  projectId: string | null;
  /**
   * A job description drafted from the session's task and conversation, or its task when drafting fails. Empty when the caller can't read the session's messages.
   */
  instructions: string;
}

export interface BotResumeResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
   */
  id: string;
  role: string;
  content: string;
  createdBy: string | null;
  data: Record<string, unknown>;
  source: BotResumeResponse.Source | null;
  /**
   * For an `error` message: what failed and what to do.
   */
  error: BotResumeResponse.Error | null;
  events: Array<BotResumeResponse.Event>;
  processed: boolean;
  waiting: boolean;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
}

export namespace BotResumeResponse {
  export interface Source {
    type: 'slack';
    channel: string | null;
    isDm: boolean;
    url: string | null;
  }

  export interface Error {
    kind:
      | 'model_unavailable'
      | 'auth'
      | 'credits'
      | 'rate_limited'
      | 'context_limit'
      | 'tool_failed'
      | 'timeout'
      | 'slack_failed'
      | 'internal';
    /**
     * A plain-language title for what went wrong.
     */
    title: string;
    /**
     * What happened and what to do, in one sentence.
     */
    message: string;
    /**
     * The underlying error, secrets redacted; only the Bot's owner sees it.
     */
    detail: string | null;
    /**
     * Tembo's report of the error; only the Bot's owner sees it.
     */
    sentryEventId: string | null;
  }

  export interface Event {
    id: number;
    eventType: string;
    eventData: Record<string, unknown>;
    provider: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
  }
}
Bots.Models = Models;
Bots.Messages = Messages;
Bots.Exchanges = Exchanges;
Bots.Routines = Routines;
Bots.Icon = Icon;
Bots.Shares = Shares;
Bots.McpServers = McpServers;
Bots.McpRequests = McpRequests;
Bots.Slack = Slack;
Bots.Templates = Templates;

export declare namespace Bots {
  export {
    type BotListResponse as BotListResponse,
    type BotCreateResponse as BotCreateResponse,
    type BotRetrieveResponse as BotRetrieveResponse,
    type BotUpdateResponse as BotUpdateResponse,
    type BotDeleteResponse as BotDeleteResponse,
    type BotStopResponse as BotStopResponse,
    type BotDraftFromSessionResponse as BotDraftFromSessionResponse,
    type BotResumeResponse as BotResumeResponse,
    type BotListParams as BotListParams,
    type BotCreateParams as BotCreateParams,
    type BotUpdateParams as BotUpdateParams,
    type BotDraftFromSessionParams as BotDraftFromSessionParams,
  };

  export {
    Models as Models,
    type ModelListResponse as ModelListResponse,
    type ModelListParams as ModelListParams,
  };

  export {
    Messages as Messages,
    type MessageListResponse as MessageListResponse,
    type MessageCreateResponse as MessageCreateResponse,
    type MessageListParams as MessageListParams,
    type MessageCreateParams as MessageCreateParams,
  };

  export {
    Exchanges as Exchanges,
    type ExchangeListResponse as ExchangeListResponse,
    type ExchangeListParams as ExchangeListParams,
  };

  export {
    Routines as Routines,
    type RoutineListResponse as RoutineListResponse,
    type RoutineCreateResponse as RoutineCreateResponse,
    type RoutineUpdateResponse as RoutineUpdateResponse,
    type RoutineDeleteResponse as RoutineDeleteResponse,
    type RoutineListParams as RoutineListParams,
    type RoutineCreateParams as RoutineCreateParams,
    type RoutineUpdateParams as RoutineUpdateParams,
    type RoutineDeleteParams as RoutineDeleteParams,
  };

  export {
    Icon as Icon,
    type IconRetrieveResponse as IconRetrieveResponse,
    type IconUpdateResponse as IconUpdateResponse,
    type IconDeleteResponse as IconDeleteResponse,
    type IconUpdateParams as IconUpdateParams,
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
    McpServers as McpServers,
    type McpServerListResponse as McpServerListResponse,
    type McpServerRemoveResponse as McpServerRemoveResponse,
    type McpServerRemoveParams as McpServerRemoveParams,
  };

  export {
    McpRequests as McpRequests,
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

  export {
    Slack as Slack,
    type SlackRetrieveResponse as SlackRetrieveResponse,
    type SlackCreateResponse as SlackCreateResponse,
    type SlackDeleteResponse as SlackDeleteResponse,
    type SlackConnectConfigurationResponse as SlackConnectConfigurationResponse,
    type SlackCompleteInstallResponse as SlackCompleteInstallResponse,
    type SlackCreateParams as SlackCreateParams,
    type SlackConnectConfigurationParams as SlackConnectConfigurationParams,
    type SlackCompleteInstallParams as SlackCompleteInstallParams,
  };

  export {
    Templates as Templates,
    type TemplateListResponse as TemplateListResponse,
    type TemplateRetrieveResponse as TemplateRetrieveResponse,
    type TemplateListParams as TemplateListParams,
  };
}
