// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { SessionEvents as PublicSessionEvents } from '../../live';
import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';
import type * as MessagesAPI from '../messages';
import * as SourcesAPI from './sources';
import {
  Sources,
  type SourceListResponse,
  type SourceRetrieveResponse,
  type SourceListParams,
} from './sources';
import * as DiffsAPI from './diffs';
import {
  Diffs,
  type DiffListResponse,
  type DiffRetrieveResponse,
  type DiffListParams,
  type DiffRetrieveParams,
} from './diffs';
import * as InputsAPI from './inputs';
import { Inputs, type InputListResponse, type InputUpdateResponse, type InputUpdateParams } from './inputs';
import * as QueueAPI from './queue';
import { Queue, type QueueUpdateResponse, type QueueUpdateParams } from './queue';
import * as CommandsAPI from './commands';
import { Commands, type CommandListResponse } from './commands';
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

export class Sessions extends APIResource {
  events: PublicSessionEvents = new PublicSessionEvents(this._client);
  sources: SourcesAPI.Sources = new SourcesAPI.Sources(this._client);
  diffs: DiffsAPI.Diffs = new DiffsAPI.Diffs(this._client);
  inputs: InputsAPI.Inputs = new InputsAPI.Inputs(this._client);
  queue: QueueAPI.Queue = new QueueAPI.Queue(this._client);
  commands: CommandsAPI.Commands = new CommandsAPI.Commands(this._client);
  shares: SharesAPI.Shares = new SharesAPI.Shares(this._client);

  /**
   * List and search sessions, including active or archived sessions, with repository, project, creator, and source filters and cursor pagination.
   *
   * @param {SessionListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SessionListResponse>} List sessions
   *
   * @example
   * ```ts
   * const session = await client.sessions.list({
   *   limit: 50,
   *   includeArchived: true,
   *   includeTotal: false,
   *   sortBy: 'lastQueuedAt',
   *   state: 'all',
   * });
   * ```
   */
  list(
    query: SessionListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SessionListResponse> {
    return this._client.get('/v1/sessions', { query, ...options });
  }

  /**
   * Create a session for a task. Provide the initial prompt in description and optionally configure its repositories, agent, and Build (normal) or Plan (planning) mode. New sessions are private to their creator until shared through grants. The agent works in the background: call waitForSession to be notified when it finishes.
   *
   * @param {SessionCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SessionCreateResponse>} Create a session
   *
   * @example
   * ```ts
   * const session = await client.sessions.create({
   *   description: 'Fix the authentication bug in the login component',
   *   projectId: 'your-project-id',
   *   agent: 'claudeCode:claude-fable-5-1',
   *   codeRepositoryIds: ['123e4567-e89b-12d3-a456-426614174000'],
   *   baseBranch: 'main',
   *   targetBranch: 'main',
   *   visibility: 'private',
   *   mcpServers: [],
   * });
   * ```
   */
  create(body: SessionCreateParams, options?: RequestOptions): APIPromise<SessionCreateResponse> {
    return this._client.post('/v1/sessions', { body, ...options });
  }

  /**
   * Retrieve a session you have permission to access.
   *
   * @param {string} sessionID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SessionRetrieveResponse>} Retrieve a session
   *
   * @example
   * ```ts
   * const session = await client.sessions.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieve(sessionID: string, options?: RequestOptions): APIPromise<SessionRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/sessions/${sessionID}`, options);
  }

  /**
   * Update a session: archive or restore it, set priority, rename it, change agent/model, switch between Build (normal) and Plan (planning) modes, or configure its workspace and branches. Share it through its sharing subresource; the deprecated visibility field remains for older clients. Archiving uses level=0; restoring archived sessions uses level=1 and does not restart work. Use pins to pin or unpin sessions. Submit memoryMb alone to request asynchronous memory growth for a running adaptive sandbox within project limits; sandbox metrics report progress.
   *
   * @param {string} sessionID
   * @param {SessionUpdateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SessionUpdateResponse>} Update a session
   *
   * @example
   * ```ts
   * const session = await client.sessions.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {});
   * ```
   */
  update(
    sessionID: string,
    body: SessionUpdateParams,
    options?: RequestOptions,
  ): APIPromise<SessionUpdateResponse> {
    return this._client.patch(__scalarPath`/v1/sessions/${sessionID}`, { body, ...options });
  }

  /**
   * Archive a session and stop its VM without permanently deleting it. Equivalent to updateSession with level=0; restore with updateSession and level=1.
   *
   * @param {string} sessionID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SessionDeleteResponse>} Delete a session
   *
   * @example
   * ```ts
   * const session = await client.sessions.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  delete(sessionID: string, options?: RequestOptions): APIPromise<SessionDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/sessions/${sessionID}`, options);
  }

  /**
   * Create an independent session from a fresh workspace snapshot, or the latest saved snapshot when stopped, without replaying messages or adding context. The fork returns right away and its messages queue until its workspace finishes booting.
   *
   * @param {string} sessionID
   * @param {SessionForkParams} [body] - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SessionForkResponse>} Fork a session
   *
   * @example
   * ```ts
   * const session = await client.sessions.fork('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  fork(
    sessionID: string,
    body: SessionForkParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SessionForkResponse> {
    return this._client.post(__scalarPath`/v1/sessions/${sessionID}/fork`, { body, ...options });
  }

  /**
   * Create a private session from a chat in another coding agent app, such as Conductor, with its messages and agent activity. No agent run starts until a follow-up is sent, which receives the imported history as context. Importing the same chat again returns the existing session.
   *
   * @param {SessionImportParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SessionImportResponse>} Import a chat as a session
   *
   * @example
   * ```ts
   * const session = await client.sessions.import({
   *   source: 'conductor',
   *   externalId: 'x',
   *   title: 'x',
   *   messages: [
   *     {
   *       id: 'x',
   *       role: 'user',
   *       content: '',
   *       sentAt: '2024-01-01T00:00:00.000Z',
   *     },
   *   ],
   * });
   * ```
   */
  import(body: SessionImportParams, options?: RequestOptions): APIPromise<SessionImportResponse> {
    return this._client.post('/v1/sessions/import', { body, ...options });
  }

  /**
   * Interrupt active session work without archiving it. Continue with the next queued message, or set cancelQueued=true to cancel pending messages too.
   *
   * @param {string} sessionID
   * @param {SessionStopParams} [params] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SessionStopResponse>} Stop a session
   *
   * @example
   * ```ts
   * const session = await client.sessions.stop('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  stop(
    sessionID: string,
    params: SessionStopParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SessionStopResponse> {
    const { cancelQueued } = params ?? {};
    return this._client.post(__scalarPath`/v1/sessions/${sessionID}/stop`, {
      query: { cancelQueued },
      ...options,
    });
  }

  /**
   * List recorded session stream events with cursor pagination.
   *
   * @param {string} sessionID
   * @param {SessionListEventsParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SessionListEventsResponse>} List session events
   *
   * @example
   * ```ts
   * const session = await client.sessions.listEvents('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   limit: 50,
   * });
   * ```
   */
  listEvents(
    sessionID: string,
    query: SessionListEventsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SessionListEventsResponse> {
    return this._client.get(__scalarPath`/v1/sessions/${sessionID}/events`, { query, ...options });
  }

  /**
   * Be notified when a session's work is done, instead of polling it: the request stays open and returns as soon as the session finishes or needs input, with the agent's final reply. If it returns timedOut, the session is still working; call it again. Follow-ups already queued count as work to wait for. Bots don't need it: sessions they start report back to them.
   *
   * @param {string} sessionID
   * @param {SessionWaitParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SessionWaitResponse>} Wait for a session
   *
   * @example
   * ```ts
   * const session = await client.sessions.wait('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   timeoutSeconds: 50,
   * });
   * ```
   */
  wait(
    sessionID: string,
    query: SessionWaitParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SessionWaitResponse> {
    return this._client.get(__scalarPath`/v1/sessions/${sessionID}/wait`, { query, ...options });
  }
}

export interface SessionEventData {
  /**
   * @maxLength 100
   */
  type: string;
  scope?: SessionEventData.Scope;
  /**
   * @maxLength 500
   */
  source?: string;
  providerEvent?: boolean;
  delivery?: 'realtime' | 'persist';
  event?: SessionEventData.Event;
  /**
   * @minimum -9007199254740991
   * @maximum 9007199254740991
   */
  index?: number;
  /**
   * @maxLength 1000
   */
  itemId?: string;
  /**
   * @minimum -9007199254740991
   * @maximum 9007199254740991
   */
  sequenceNumber?: number;
  /**
   * @maxLength 1000000
   */
  accumulatedText?: string;
  deltaType?: 'text_delta' | 'input_json_delta';
  responsePhase?: 'commentary' | 'final_answer';
  /**
   * @maxLength 1000
   */
  toolName?: string;
  toolResult?: SessionEventData.ToolResult;
  snapshotId?: string;
  snapshotCreatedAt?: string;
  /**
   * Tokens in the model context for this call: uncached input, cache writes, and cache reads.
   * @minimum 0
   * @maximum 9007199254740991
   */
  inputTokens?: number;
  /**
   * The model's context window. Absent for auxiliary calls and models whose window Tembo doesn't know.
   * @maximum 9007199254740991
   * @exclusiveMinimum 0
   */
  contextWindow?: number;
  /**
   * Tembo model name.
   * @maxLength 500
   */
  model?: string;
  /**
   * True for helper calls outside the conversation, such as title generation.
   */
  auxiliary?: boolean;
  /**
   * Unix time in milliseconds when Tembo observed the usage.
   * @minimum 0
   * @maximum 9007199254740991
   */
  observedAt?: number;
  /**
   * The provider's ID for the model call, such as an Anthropic message ID or OpenAI response ID. A streamed call can be reported more than once; the event with the latest observedAt has its final usage.
   * @maxLength 1000
   */
  providerCallId?: string;
  /**
   * Model ID returned by the provider.
   * @maxLength 500
   */
  providerModel?: string;
  /**
   * The provider's usage object as its API returned it.
   */
  usage?: Record<string, unknown>;
}

export namespace SessionEventData {
  export interface Scope {
    kind: 'foreground' | 'subagent' | 'background';
    /**
     * @maxLength 1000
     */
    parentToolUseId?: string;
    /**
     * @maxLength 1000
     */
    taskId?: string;
  }

  export interface Event {
    /**
     * @maxLength 500
     */
    event: string;
    /**
     * @maxLength 1000000
     */
    message: string;
    /**
     * @maxLength 100
     */
    provider?: string;
    /**
     * @maxLength 1000
     */
    messageId?: string;
  }

  export interface ToolResult {
    status: 'running' | 'completed' | 'error';
    output?: string;
    exitCode?: number;
    error?: string;
  }
}

export interface SessionDocumentNode {
  /**
   * @minLength 1
   * @maxLength 100
   */
  type?: string;
  /**
   * @maxLength 1000000
   */
  text?: string;
  attrs?: Record<string, unknown>;
  /**
   * @maxItems 1000
   */
  marks?: Array<SessionDocumentNode.Mark>;
  /**
   * @maxItems 10000
   */
  content?: Array<SessionDocumentNode>;
}

export namespace SessionDocumentNode {
  export interface Mark {
    /**
     * @minLength 1
     * @maxLength 100
     */
    type: string;
    attrs?: Record<string, unknown>;
  }
}

export interface SessionListParams {
  /**
   * Filter sessions created by this automation agent.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId?: string;
  /**
   * Filter sessions started by this Bot.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId?: string;
  /**
   * Filter by whether a Bot started the session.
   */
  startedByBot?: boolean;
  /**
   * Filter by creator IDs, supplied as a comma-separated list.
   */
  createdBy?: Array<string>;
  /**
   * Only sessions created after this ISO 8601 timestamp.
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAfter?: string;
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   * @maxLength 500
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
   * Exclude sessions pinned by the authenticated user.
   */
  excludePinned?: boolean;
  /**
   * Exclude sessions shared with this team. Requires organization:team:read.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  excludeTeamId?: string;
  /**
   * Filter by external source IDs, supplied as a comma-separated list.
   */
  externalIds?: Array<string>;
  /**
   * Only sessions in this sidebar folder of the authenticated user. Takes precedence over inFolder.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  folderId?: string;
  /**
   * Filter by whether a session has an assigned project.
   */
  hasProject?: boolean;
  /**
   * Include archived sessions in the all-state view. Defaults to true; state=archived explicitly selects archived sessions.
   */
  includeArchived?: boolean;
  /**
   * Include totalCount. Not supported with state=active.
   * @default false
   */
  includeTotal?: boolean;
  /**
   * Filter by whether a session is in one of the authenticated user's sidebar folders.
   */
  inFolder?: boolean;
  /**
   * Only sessions whose running agent turn is blocked on a question for the user.
   */
  needsInput?: boolean;
  /**
   * Filter sessions created by this session.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  parentSessionId?: string;
  /**
   * Filter sessions created by any of these sessions, supplied as a comma-separated list.
   */
  parentSessionIds?: Array<string>;
  /**
   * Filter by participant IDs, supplied as a comma-separated list.
   */
  participant?: Array<string>;
  /**
   * Filter by pending reviewer keys, supplied as a comma-separated list.
   */
  pendingReviewerKeys?: Array<string>;
  /**
   * Filter by project IDs, supplied as a comma-separated list.
   */
  projectIds?: Array<string>;
  /**
   * Filter by linked pull request statuses: open, merged, or closed, supplied as a comma-separated list.
   */
  pullRequestStatuses?: Array<'open' | 'merged' | 'closed'>;
  /**
   * Filter by repository IDs, supplied as a comma-separated list.
   */
  repositoryIds?: Array<string>;
  /**
   * Search session titles, task prompts, kinds, and source names or types.
   * @minLength 1
   * @maxLength 1000
   */
  search?: string;
  /**
   * Timestamp used to sort sessions, newest first.
   * @default lastQueuedAt
   */
  sortBy?: 'lastQueuedAt' | 'createdAt' | 'updatedAt';
  /**
   * Filter by session source IDs, supplied as a comma-separated list.
   */
  sourceIds?: Array<string>;
  /**
   * Filter by session source types, supplied as a comma-separated list.
   */
  sourceTypes?: Array<string>;
  /**
   * Select all sessions, currently active work, or archived sessions. Use archived to find sessions to restore.
   * @default all
   */
  state?: 'all' | 'active' | 'archived';
  /**
   * Only sessions shared with this team. Requires organization:team:read.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  teamId?: string;
}

export interface SessionListResponse {
  items: Array<SessionListResponse.Item>;
  nextCursor: string | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  totalCount?: number;
}

export namespace SessionListResponse {
  export interface Item {
    agent: string | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    externalId: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    kind: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    lastQueuedAt: string | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    lastSeenAt: string;
    /**
     * @minimum -2147483648
     * @maximum 2147483647
     */
    level: number;
    projectId: string | null;
    title: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
    /**
     * Deprecated: `private` when shared with no one, `public` when shared with anyone. List the session’s shares for its exact audiences.
     * @deprecated
     */
    visibility: 'private' | 'public';
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    agentId: string | null;
    artifacts: Array<Item.Artifact>;
    diffSummary: Item.DiffSummary | null;
    /**
     * Sidebar folder the authenticated user filed this session in.
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    folderId: string | null;
    isPinned: boolean;
    project: Item.Project | null;
    sessionSource: Item.SessionSource;
    sourcePullRequest: Item.SourcePullRequest | null;
    state: Item.State;
  }

  export namespace Item {
    export interface Artifact {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      pullRequests: Array<Artifact.PullRequest>;
      type: 'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source';
    }

    export namespace Artifact {
      export interface PullRequest {
        agent: string | null;
        codeRepository: PullRequest.CodeRepository | null;
        /**
         * @format uuid
         * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
         */
        id: string;
        isDraft: boolean;
        status: 'open' | 'merged' | 'closed';
        /**
         * @format uri
         */
        url: string;
      }

      export namespace PullRequest {
        export interface CodeRepository {
          /**
           * @format uuid
           * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
           */
          id: string;
          provider: string;
        }
      }
    }

    export interface DiffSummary {
      /**
       * @minimum -9007199254740991
       * @maximum 9007199254740991
       */
      additions: number;
      /**
       * @minimum -9007199254740991
       * @maximum 9007199254740991
       */
      deletions: number;
    }

    export interface Project {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
      icon:
        | 'folder'
        | 'code'
        | 'terminal'
        | 'book'
        | 'brain'
        | 'bug'
        | 'building'
        | 'cloud'
        | 'globe'
        | 'idea'
        | 'tools'
        | 'magic'
        | 'processor'
        | 'sandbox'
        | 'server'
        | 'tasks'
        | 'tactics'
        | 'images'
        | 'database'
        | 'api'
        | 'mobile'
        | 'package'
        | 'megaphone'
        | 'growth'
        | 'rocket';
      color:
        | 'neutral'
        | 'red'
        | 'orange'
        | 'yellow'
        | 'green'
        | 'teal'
        | 'blue'
        | 'purple'
        | 'pink'
        | 'bot-red'
        | 'bot-orange'
        | 'bot-yellow'
        | 'bot-lime'
        | 'bot-green'
        | 'bot-teal'
        | 'bot-sky'
        | 'bot-blue'
        | 'bot-violet'
        | 'bot-pink'
        | 'bot-brown'
        | 'bot-graphite';
    }

    export interface SessionSource {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
      type: string;
      repositories: Array<SessionSource.Repository>;
    }

    export namespace SessionSource {
      export interface Repository {
        /**
         * @format uuid
         * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
         */
        id: string;
      }
    }

    export interface SourcePullRequest {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      /**
       * @format uri
       */
      url: string;
      title: string | null;
      status: 'open' | 'merged' | 'closed';
      isDraft: boolean;
    }

    export interface State {
      isQueued: boolean;
      isCancelled: boolean;
      isCompleted: boolean;
      isFailed: boolean;
      inProgress: boolean;
      needsInput: boolean;
      current?: 'inProgress' | 'queued' | 'completed' | 'failed' | 'cancelled';
    }
  }
}

export interface SessionCreateParams {
  /**
   * Initial task or prompt for the session.
   * @minLength 1
   * @maxLength 1000000
   */
  description: string;
  /**
   * Agent and model key to run, such as claudeCode:claude-fable-5-1. Omit to use the default.
   * @minLength 1
   * @maxLength 500
   */
  agent?: string;
  /**
   * Git branch to start work from. Omit or use null for the repository default.
   * @minLength 1
   * @maxLength 500
   */
  baseBranch?: string | null;
  /**
   * MCP server or connection IDs to enable for the session.
   * @default []
   * @maxItems 100
   */
  mcpServers?: Array<string>;
  /**
   * Project environment to use for the workspace. Omit or use null for the default.
   */
  projectId?: string | null;
  /**
   * VM size for the session workspace.
   */
  sandboxSize?: 'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra';
  /**
   * Default target branch for pull requests created by the session.
   * @minLength 1
   * @maxLength 500
   */
  targetBranch?: string | null;
  /**
   * Agent-specific runtime options, such as reasoning effort.
   */
  agentOptions?: SessionCreateParams.AgentOptions;
  /**
   * Git branch for this session. Omit or use null to generate a branch name.
   * @minLength 1
   * @maxLength 500
   */
  branchName?: string | null;
  /**
   * Repository IDs to make available in the session workspace.
   * @maxItems 100
   */
  codeRepositoryIds?: Array<string>;
  /**
   * Optional caller-supplied session UUID. Omit to generate one.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id?: string;
  /**
   * Optional rich-text representation of the initial task. Provide description separately.
   */
  richContent?: SessionDocumentNode & MessagesAPI.TipTapDocument;
  /**
   * Pull request to associate with the session. Requires richContent.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  pullRequestId?: string;
  /**
   * Whether to queue the initial task immediately instead of only creating the session.
   */
  queueRightAway?: boolean;
  /**
   * Size the VM automatically. Sessions are sized automatically by default, and project sessions always are.
   */
  automaticSizing?: boolean;
  /**
   * Whether to create a chat session or a terminal session.
   */
  sessionMode?: 'chat' | 'terminal';
  /**
   * Coding agent to start in a terminal session.
   */
  startupAgent?: 'claudeCode' | 'codex' | 'opencode' | 'pi' | 'amp' | 'cursor' | 'antigravity';
  /**
   * Who starts with access: private, or shared with the workspace (public). Defaults by session source; change it later by sharing.
   */
  visibility?: 'private' | 'public';
  /**
   * People, teams, or the workspace to share with atomically when creating the session.
   * @maxItems 100
   */
  sharedWith?: Array<
    SessionCreateParams.UnionMember0 | SessionCreateParams.UnionMember1 | SessionCreateParams.UnionMember2
  >;
  /**
   * Also share the new session with this team, in the same transaction that creates it.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  teamId?: string;
}

export namespace SessionCreateParams {
  export interface AgentOptions {
    /**
     * @minLength 1
     * @maxLength 100
     */
    reasoningLevel?: string;
    /**
     * Use Build (normal) to execute work or Plan (planning) to plan before writing code.
     */
    mode?: 'normal' | 'planning';
    /**
     * Preferred execution speed when supported by the selected runtime.
     */
    speed?: 'normal' | 'fast' | 'ultrafast';
    goal?: AgentOptions.Goal;
    /**
     * Whether the agent orchestrates multi-agent workflows for every task when supported by the selected runtime and model.
     */
    ultracode?: boolean;
  }

  export namespace AgentOptions {
    export interface Goal {
      enabled?: boolean;
      /**
       * @maxLength 100000
       */
      objective?: string;
    }
  }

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

export interface SessionCreateResponse {
  agent: string | null;
  artifactType: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
  baseBranch: string | null;
  branchName: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  externalId: string | null;
  externalUrl: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  kind: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastQueuedAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastSeenAt: string;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  level: number;
  mode: 'normal' | 'planning';
  /**
   * The session whose agent created this session.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  parentSessionId: string | null;
  projectId: string | null;
  sandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  sessionType: 'Chat' | 'Terminal';
  targetBranch: string | null;
  title: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * Deprecated: `private` when shared with no one, `public` when shared with anyone. List the session’s shares for its exact audiences.
   * @deprecated
   */
  visibility: 'private' | 'public';
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string | null;
  artifacts: Array<SessionCreateResponse.Artifact>;
  /**
   * Whether the session VM is sized automatically.
   */
  automaticSizing: boolean;
  description: string | null;
  diffSummary: SessionCreateResponse.DiffSummary | null;
  /**
   * Sidebar folder the authenticated user filed this session in.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  folderId: string | null;
  /**
   * @format uri
   */
  htmlUrl: string;
  isPinned: boolean;
  project: SessionCreateResponse.Project | null;
  sessionSource: SessionCreateResponse.SessionSource;
  sourcePullRequest: SessionCreateResponse.SourcePullRequest | null;
  state: SessionCreateResponse.State;
}

export namespace SessionCreateResponse {
  export interface Artifact {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    type: 'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source';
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
    pullRequests: Array<Artifact.PullRequest>;
  }

  export namespace Artifact {
    export interface PullRequest {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      /**
       * @format uri
       */
      url: string;
      title: string | null;
      status: 'open' | 'merged' | 'closed';
      isDraft: boolean;
      sourceBranch: string | null;
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      createdAt: string;
      agent: string | null;
      diff: PullRequest.Diff | null;
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      updatedAt: string;
      /**
       * @maxLength 500
       */
      baseBranch: string | null;
      /**
       * @maxLength 200
       */
      headSha: string | null;
      author: PullRequest.Author | null;
      codeRepository: PullRequest.CodeRepository | null;
    }

    export namespace PullRequest {
      export interface Diff {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        additions?: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        deletions?: number;
        /**
         * @maxLength 1000000
         */
        data?: string;
      }

      export interface Author {
        /**
         * @format uri
         */
        avatarUrl: string | null;
        /**
         * @maxLength 500
         */
        login: string | null;
      }

      export interface CodeRepository {
        /**
         * @format uuid
         * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
         */
        id: string;
        name: string;
        owner: string | null;
        baseBranch: string | null;
        provider: string;
      }
    }
  }

  export interface DiffSummary {
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    additions: number;
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    deletions: number;
  }

  export interface Project {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    icon:
      | 'folder'
      | 'code'
      | 'terminal'
      | 'book'
      | 'brain'
      | 'bug'
      | 'building'
      | 'cloud'
      | 'globe'
      | 'idea'
      | 'tools'
      | 'magic'
      | 'processor'
      | 'sandbox'
      | 'server'
      | 'tasks'
      | 'tactics'
      | 'images'
      | 'database'
      | 'api'
      | 'mobile'
      | 'package'
      | 'megaphone'
      | 'growth'
      | 'rocket';
    color:
      | 'neutral'
      | 'red'
      | 'orange'
      | 'yellow'
      | 'green'
      | 'teal'
      | 'blue'
      | 'purple'
      | 'pink'
      | 'bot-red'
      | 'bot-orange'
      | 'bot-yellow'
      | 'bot-lime'
      | 'bot-green'
      | 'bot-teal'
      | 'bot-sky'
      | 'bot-blue'
      | 'bot-violet'
      | 'bot-pink'
      | 'bot-brown'
      | 'bot-graphite';
  }

  export interface SessionSource {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    type: string;
    repositories: Array<SessionSource.Repository>;
  }

  export namespace SessionSource {
    export interface Repository {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
      provider: string;
    }
  }

  export interface SourcePullRequest {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @format uri
     */
    url: string;
    title: string | null;
    status: 'open' | 'merged' | 'closed';
    isDraft: boolean;
  }

  export interface State {
    isQueued: boolean;
    isCancelled: boolean;
    isCompleted: boolean;
    isFailed: boolean;
    inProgress: boolean;
    needsInput: boolean;
    current?: 'inProgress' | 'queued' | 'completed' | 'failed' | 'cancelled';
  }
}

export interface SessionRetrieveResponse {
  agent: string | null;
  artifactType: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
  baseBranch: string | null;
  branchName: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  externalId: string | null;
  externalUrl: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  kind: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastQueuedAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastSeenAt: string;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  level: number;
  mode: 'normal' | 'planning';
  /**
   * The session whose agent created this session.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  parentSessionId: string | null;
  projectId: string | null;
  sandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  sessionType: 'Chat' | 'Terminal';
  targetBranch: string | null;
  title: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * Deprecated: `private` when shared with no one, `public` when shared with anyone. List the session’s shares for its exact audiences.
   * @deprecated
   */
  visibility: 'private' | 'public';
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string | null;
  artifacts: Array<SessionRetrieveResponse.Artifact>;
  /**
   * Whether the session VM is sized automatically.
   */
  automaticSizing: boolean;
  description: string | null;
  diffSummary: SessionRetrieveResponse.DiffSummary | null;
  /**
   * Sidebar folder the authenticated user filed this session in.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  folderId: string | null;
  /**
   * @format uri
   */
  htmlUrl: string;
  isPinned: boolean;
  project: SessionRetrieveResponse.Project | null;
  sessionSource: SessionRetrieveResponse.SessionSource;
  sourcePullRequest: SessionRetrieveResponse.SourcePullRequest | null;
  state: SessionRetrieveResponse.State;
}

export namespace SessionRetrieveResponse {
  export interface Artifact {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    type: 'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source';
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
    pullRequests: Array<Artifact.PullRequest>;
  }

  export namespace Artifact {
    export interface PullRequest {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      /**
       * @format uri
       */
      url: string;
      title: string | null;
      status: 'open' | 'merged' | 'closed';
      isDraft: boolean;
      sourceBranch: string | null;
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      createdAt: string;
      agent: string | null;
      diff: PullRequest.Diff | null;
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      updatedAt: string;
      /**
       * @maxLength 500
       */
      baseBranch: string | null;
      /**
       * @maxLength 200
       */
      headSha: string | null;
      author: PullRequest.Author | null;
      codeRepository: PullRequest.CodeRepository | null;
    }

    export namespace PullRequest {
      export interface Diff {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        additions?: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        deletions?: number;
        /**
         * @maxLength 1000000
         */
        data?: string;
      }

      export interface Author {
        /**
         * @format uri
         */
        avatarUrl: string | null;
        /**
         * @maxLength 500
         */
        login: string | null;
      }

      export interface CodeRepository {
        /**
         * @format uuid
         * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
         */
        id: string;
        name: string;
        owner: string | null;
        baseBranch: string | null;
        provider: string;
      }
    }
  }

  export interface DiffSummary {
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    additions: number;
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    deletions: number;
  }

  export interface Project {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    icon:
      | 'folder'
      | 'code'
      | 'terminal'
      | 'book'
      | 'brain'
      | 'bug'
      | 'building'
      | 'cloud'
      | 'globe'
      | 'idea'
      | 'tools'
      | 'magic'
      | 'processor'
      | 'sandbox'
      | 'server'
      | 'tasks'
      | 'tactics'
      | 'images'
      | 'database'
      | 'api'
      | 'mobile'
      | 'package'
      | 'megaphone'
      | 'growth'
      | 'rocket';
    color:
      | 'neutral'
      | 'red'
      | 'orange'
      | 'yellow'
      | 'green'
      | 'teal'
      | 'blue'
      | 'purple'
      | 'pink'
      | 'bot-red'
      | 'bot-orange'
      | 'bot-yellow'
      | 'bot-lime'
      | 'bot-green'
      | 'bot-teal'
      | 'bot-sky'
      | 'bot-blue'
      | 'bot-violet'
      | 'bot-pink'
      | 'bot-brown'
      | 'bot-graphite';
  }

  export interface SessionSource {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    type: string;
    repositories: Array<SessionSource.Repository>;
  }

  export namespace SessionSource {
    export interface Repository {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
      provider: string;
    }
  }

  export interface SourcePullRequest {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @format uri
     */
    url: string;
    title: string | null;
    status: 'open' | 'merged' | 'closed';
    isDraft: boolean;
  }

  export interface State {
    isQueued: boolean;
    isCancelled: boolean;
    isCompleted: boolean;
    isFailed: boolean;
    inProgress: boolean;
    needsInput: boolean;
    current?: 'inProgress' | 'queued' | 'completed' | 'failed' | 'cancelled';
  }
}

export interface SessionUpdateParams {
  /**
   * Deprecated, kept until older clients update; share the session instead. `public` shares it with the workspace; `private` removes every share so only the creator reaches it. Only the session creator can change it.
   * @deprecated
   */
  visibility?: 'private' | 'public';
  /**
   * Request in-place memory growth for a running adaptive sandbox, within project limits. Submit separately from other session changes. Returns the session while the resize runs asynchronously; sandbox metrics report its progress.
   * @minimum 1024
   * @maximum 131072
   * @multipleOf 1024
   */
  memoryMb?: number;
  /**
   * Change the agent and model key. Null clears the session override.
   * @minLength 1
   * @maxLength 500
   */
  agent?: string | null;
  /**
   * Change agent-specific runtime options, such as reasoning effort.
   */
  agentOptions?: SessionUpdateParams.AgentOptions;
  /**
   * Change the starting Git branch. Null clears the session override.
   * @minLength 1
   * @maxLength 500
   */
  baseBranch?: string | null;
  /**
   * Change the session Git branch name. Null clears the stored name.
   * @minLength 1
   * @maxLength 500
   */
  branchName?: string | null;
  /**
   * Replace the initial task prompt; only the session creator can change it. Use createMessage to send a follow-up task.
   * @minLength 1
   * @maxLength 1000000
   */
  description?: string;
  /**
   * Replace the initial prompt rich-text document, or null to clear it. Only the session creator can change it.
   */
  richContent?: (SessionDocumentNode & MessagesAPI.TipTapDocument) | null;
  /**
   * Archive or restore the session and set its priority: 0 archives and stops its VM; 1 restores without restarting work; 2–100 also keep it unarchived and set its priority level. Omit to preserve the current level.
   * @minimum 0
   * @maximum 100
   */
  level?: number;
  /**
   * Replace the enabled MCP server or connection IDs. An empty array clears the selection.
   * @maxItems 100
   */
  mcpServers?: Array<string>;
  /**
   * Switch between Build (normal) and Plan (planning) modes.
   */
  mode?: 'normal' | 'planning';
  /**
   * Change the project environment used for the workspace. Null clears the session override.
   */
  projectId?: string | null;
  /**
   * Change the workspace VM size. Null clears the session override.
   */
  sandboxSize?: 'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  /**
   * Change the default pull request target branch. Null clears the session override.
   * @minLength 1
   * @maxLength 500
   */
  targetBranch?: string | null;
  /**
   * Rename the session.
   * @minLength 1
   * @maxLength 1000
   */
  title?: string;
}

export namespace SessionUpdateParams {
  export interface AgentOptions {
    /**
     * @minLength 1
     * @maxLength 100
     */
    reasoningLevel?: string;
    /**
     * Use Build (normal) to execute work or Plan (planning) to plan before writing code.
     */
    mode?: 'normal' | 'planning';
    /**
     * Preferred execution speed when supported by the selected runtime.
     */
    speed?: 'normal' | 'fast' | 'ultrafast';
    goal?: AgentOptions.Goal;
    /**
     * Whether the agent orchestrates multi-agent workflows for every task when supported by the selected runtime and model.
     */
    ultracode?: boolean;
  }

  export namespace AgentOptions {
    export interface Goal {
      enabled?: boolean;
      /**
       * @maxLength 100000
       */
      objective?: string;
    }
  }
}

export interface SessionUpdateResponse {
  agent: string | null;
  artifactType: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
  baseBranch: string | null;
  branchName: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  externalId: string | null;
  externalUrl: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  kind: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastQueuedAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastSeenAt: string;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  level: number;
  mode: 'normal' | 'planning';
  /**
   * The session whose agent created this session.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  parentSessionId: string | null;
  projectId: string | null;
  sandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  sessionType: 'Chat' | 'Terminal';
  targetBranch: string | null;
  title: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * Deprecated: `private` when shared with no one, `public` when shared with anyone. List the session’s shares for its exact audiences.
   * @deprecated
   */
  visibility: 'private' | 'public';
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string | null;
  artifacts: Array<SessionUpdateResponse.Artifact>;
  /**
   * Whether the session VM is sized automatically.
   */
  automaticSizing: boolean;
  description: string | null;
  diffSummary: SessionUpdateResponse.DiffSummary | null;
  /**
   * Sidebar folder the authenticated user filed this session in.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  folderId: string | null;
  /**
   * @format uri
   */
  htmlUrl: string;
  isPinned: boolean;
  project: SessionUpdateResponse.Project | null;
  sessionSource: SessionUpdateResponse.SessionSource;
  sourcePullRequest: SessionUpdateResponse.SourcePullRequest | null;
  state: SessionUpdateResponse.State;
}

export namespace SessionUpdateResponse {
  export interface Artifact {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    type: 'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source';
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
    pullRequests: Array<Artifact.PullRequest>;
  }

  export namespace Artifact {
    export interface PullRequest {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      /**
       * @format uri
       */
      url: string;
      title: string | null;
      status: 'open' | 'merged' | 'closed';
      isDraft: boolean;
      sourceBranch: string | null;
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      createdAt: string;
      agent: string | null;
      diff: PullRequest.Diff | null;
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      updatedAt: string;
      /**
       * @maxLength 500
       */
      baseBranch: string | null;
      /**
       * @maxLength 200
       */
      headSha: string | null;
      author: PullRequest.Author | null;
      codeRepository: PullRequest.CodeRepository | null;
    }

    export namespace PullRequest {
      export interface Diff {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        additions?: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        deletions?: number;
        /**
         * @maxLength 1000000
         */
        data?: string;
      }

      export interface Author {
        /**
         * @format uri
         */
        avatarUrl: string | null;
        /**
         * @maxLength 500
         */
        login: string | null;
      }

      export interface CodeRepository {
        /**
         * @format uuid
         * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
         */
        id: string;
        name: string;
        owner: string | null;
        baseBranch: string | null;
        provider: string;
      }
    }
  }

  export interface DiffSummary {
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    additions: number;
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    deletions: number;
  }

  export interface Project {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    icon:
      | 'folder'
      | 'code'
      | 'terminal'
      | 'book'
      | 'brain'
      | 'bug'
      | 'building'
      | 'cloud'
      | 'globe'
      | 'idea'
      | 'tools'
      | 'magic'
      | 'processor'
      | 'sandbox'
      | 'server'
      | 'tasks'
      | 'tactics'
      | 'images'
      | 'database'
      | 'api'
      | 'mobile'
      | 'package'
      | 'megaphone'
      | 'growth'
      | 'rocket';
    color:
      | 'neutral'
      | 'red'
      | 'orange'
      | 'yellow'
      | 'green'
      | 'teal'
      | 'blue'
      | 'purple'
      | 'pink'
      | 'bot-red'
      | 'bot-orange'
      | 'bot-yellow'
      | 'bot-lime'
      | 'bot-green'
      | 'bot-teal'
      | 'bot-sky'
      | 'bot-blue'
      | 'bot-violet'
      | 'bot-pink'
      | 'bot-brown'
      | 'bot-graphite';
  }

  export interface SessionSource {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    type: string;
    repositories: Array<SessionSource.Repository>;
  }

  export namespace SessionSource {
    export interface Repository {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
      provider: string;
    }
  }

  export interface SourcePullRequest {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @format uri
     */
    url: string;
    title: string | null;
    status: 'open' | 'merged' | 'closed';
    isDraft: boolean;
  }

  export interface State {
    isQueued: boolean;
    isCancelled: boolean;
    isCompleted: boolean;
    isFailed: boolean;
    inProgress: boolean;
    needsInput: boolean;
    current?: 'inProgress' | 'queued' | 'completed' | 'failed' | 'cancelled';
  }
}

export interface SessionDeleteResponse {
  deleted: true;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
}

export interface SessionForkParams {
  /**
   * Optional first task for the independent fork. Existing messages are not replayed.
   * @minLength 1
   * @maxLength 1000000
   */
  prompt?: string;
  /**
   * Display title for the forked session.
   * @minLength 1
   * @maxLength 1000
   */
  title?: string;
  /**
   * Start the supplied prompt immediately. Without a prompt, the fork waits for a new message.
   * @default true
   */
  queueRightAway?: boolean;
}

export interface SessionForkResponse {
  agent: string | null;
  artifactType: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
  baseBranch: string | null;
  branchName: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  externalId: string | null;
  externalUrl: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  kind: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastQueuedAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastSeenAt: string;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  level: number;
  mode: 'normal' | 'planning';
  /**
   * The session whose agent created this session.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  parentSessionId: string | null;
  projectId: string | null;
  sandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  sessionType: 'Chat' | 'Terminal';
  targetBranch: string | null;
  title: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * Deprecated: `private` when shared with no one, `public` when shared with anyone. List the session’s shares for its exact audiences.
   * @deprecated
   */
  visibility: 'private' | 'public';
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string | null;
  artifacts: Array<SessionForkResponse.Artifact>;
  /**
   * Whether the session VM is sized automatically.
   */
  automaticSizing: boolean;
  description: string | null;
  diffSummary: SessionForkResponse.DiffSummary | null;
  /**
   * Sidebar folder the authenticated user filed this session in.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  folderId: string | null;
  /**
   * @format uri
   */
  htmlUrl: string;
  isPinned: boolean;
  project: SessionForkResponse.Project | null;
  sessionSource: SessionForkResponse.SessionSource;
  sourcePullRequest: SessionForkResponse.SourcePullRequest | null;
  state: SessionForkResponse.State;
}

export namespace SessionForkResponse {
  export interface Artifact {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    type: 'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source';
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
    pullRequests: Array<Artifact.PullRequest>;
  }

  export namespace Artifact {
    export interface PullRequest {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      /**
       * @format uri
       */
      url: string;
      title: string | null;
      status: 'open' | 'merged' | 'closed';
      isDraft: boolean;
      sourceBranch: string | null;
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      createdAt: string;
      agent: string | null;
      diff: PullRequest.Diff | null;
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      updatedAt: string;
      /**
       * @maxLength 500
       */
      baseBranch: string | null;
      /**
       * @maxLength 200
       */
      headSha: string | null;
      author: PullRequest.Author | null;
      codeRepository: PullRequest.CodeRepository | null;
    }

    export namespace PullRequest {
      export interface Diff {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        additions?: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        deletions?: number;
        /**
         * @maxLength 1000000
         */
        data?: string;
      }

      export interface Author {
        /**
         * @format uri
         */
        avatarUrl: string | null;
        /**
         * @maxLength 500
         */
        login: string | null;
      }

      export interface CodeRepository {
        /**
         * @format uuid
         * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
         */
        id: string;
        name: string;
        owner: string | null;
        baseBranch: string | null;
        provider: string;
      }
    }
  }

  export interface DiffSummary {
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    additions: number;
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    deletions: number;
  }

  export interface Project {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    icon:
      | 'folder'
      | 'code'
      | 'terminal'
      | 'book'
      | 'brain'
      | 'bug'
      | 'building'
      | 'cloud'
      | 'globe'
      | 'idea'
      | 'tools'
      | 'magic'
      | 'processor'
      | 'sandbox'
      | 'server'
      | 'tasks'
      | 'tactics'
      | 'images'
      | 'database'
      | 'api'
      | 'mobile'
      | 'package'
      | 'megaphone'
      | 'growth'
      | 'rocket';
    color:
      | 'neutral'
      | 'red'
      | 'orange'
      | 'yellow'
      | 'green'
      | 'teal'
      | 'blue'
      | 'purple'
      | 'pink'
      | 'bot-red'
      | 'bot-orange'
      | 'bot-yellow'
      | 'bot-lime'
      | 'bot-green'
      | 'bot-teal'
      | 'bot-sky'
      | 'bot-blue'
      | 'bot-violet'
      | 'bot-pink'
      | 'bot-brown'
      | 'bot-graphite';
  }

  export interface SessionSource {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    type: string;
    repositories: Array<SessionSource.Repository>;
  }

  export namespace SessionSource {
    export interface Repository {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
      provider: string;
    }
  }

  export interface SourcePullRequest {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @format uri
     */
    url: string;
    title: string | null;
    status: 'open' | 'merged' | 'closed';
    isDraft: boolean;
  }

  export interface State {
    isQueued: boolean;
    isCancelled: boolean;
    isCompleted: boolean;
    isFailed: boolean;
    inProgress: boolean;
    needsInput: boolean;
    current?: 'inProgress' | 'queued' | 'completed' | 'failed' | 'cancelled';
  }
}

export interface SessionImportParams {
  /**
   * Application the chat is imported from.
   */
  source: 'conductor' | 'chatgpt' | 'claude' | 'devin';
  /**
   * Chat ID in the source application. Importing the same chat again returns the existing session.
   * @minLength 1
   * @maxLength 200
   */
  externalId: string;
  /**
   * Title of the chat.
   * @minLength 1
   * @maxLength 500
   */
  title: string;
  /**
   * Chat messages in the order they were sent.
   * @minItems 1
   * @maxItems 10000
   */
  messages: Array<SessionImportParams.Message>;
}

export namespace SessionImportParams {
  export interface Message {
    /**
     * @minLength 1
     * @maxLength 200
     */
    id: string;
    /**
     * Who wrote the row. Conductor assistant rows hold Claude Agent SDK JSON; local ChatGPT/Codex, Claude Code, and Devin rows hold native message JSON for API conversion.
     */
    role: 'user' | 'assistant' | 'summary';
    /**
     * @maxLength 1000000
     */
    content: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$
     */
    sentAt: string;
  }
}

export interface SessionImportResponse {
  agent: string | null;
  artifactType: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
  baseBranch: string | null;
  branchName: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  externalId: string | null;
  externalUrl: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  kind: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastQueuedAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastSeenAt: string;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  level: number;
  mode: 'normal' | 'planning';
  /**
   * The session whose agent created this session.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  parentSessionId: string | null;
  projectId: string | null;
  sandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  sessionType: 'Chat' | 'Terminal';
  targetBranch: string | null;
  title: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * Deprecated: `private` when shared with no one, `public` when shared with anyone. List the session’s shares for its exact audiences.
   * @deprecated
   */
  visibility: 'private' | 'public';
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string | null;
  artifacts: Array<SessionImportResponse.Artifact>;
  /**
   * Whether the session VM is sized automatically.
   */
  automaticSizing: boolean;
  description: string | null;
  diffSummary: SessionImportResponse.DiffSummary | null;
  /**
   * Sidebar folder the authenticated user filed this session in.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  folderId: string | null;
  /**
   * @format uri
   */
  htmlUrl: string;
  isPinned: boolean;
  project: SessionImportResponse.Project | null;
  sessionSource: SessionImportResponse.SessionSource;
  sourcePullRequest: SessionImportResponse.SourcePullRequest | null;
  state: SessionImportResponse.State;
}

export namespace SessionImportResponse {
  export interface Artifact {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    type: 'PullRequest' | 'ToolCall' | 'Plan' | 'Response' | 'File' | 'Service' | 'Source';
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
    pullRequests: Array<Artifact.PullRequest>;
  }

  export namespace Artifact {
    export interface PullRequest {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      /**
       * @format uri
       */
      url: string;
      title: string | null;
      status: 'open' | 'merged' | 'closed';
      isDraft: boolean;
      sourceBranch: string | null;
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      createdAt: string;
      agent: string | null;
      diff: PullRequest.Diff | null;
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      updatedAt: string;
      /**
       * @maxLength 500
       */
      baseBranch: string | null;
      /**
       * @maxLength 200
       */
      headSha: string | null;
      author: PullRequest.Author | null;
      codeRepository: PullRequest.CodeRepository | null;
    }

    export namespace PullRequest {
      export interface Diff {
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        additions?: number;
        /**
         * @minimum 0
         * @maximum 9007199254740991
         */
        deletions?: number;
        /**
         * @maxLength 1000000
         */
        data?: string;
      }

      export interface Author {
        /**
         * @format uri
         */
        avatarUrl: string | null;
        /**
         * @maxLength 500
         */
        login: string | null;
      }

      export interface CodeRepository {
        /**
         * @format uuid
         * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
         */
        id: string;
        name: string;
        owner: string | null;
        baseBranch: string | null;
        provider: string;
      }
    }
  }

  export interface DiffSummary {
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    additions: number;
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    deletions: number;
  }

  export interface Project {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    icon:
      | 'folder'
      | 'code'
      | 'terminal'
      | 'book'
      | 'brain'
      | 'bug'
      | 'building'
      | 'cloud'
      | 'globe'
      | 'idea'
      | 'tools'
      | 'magic'
      | 'processor'
      | 'sandbox'
      | 'server'
      | 'tasks'
      | 'tactics'
      | 'images'
      | 'database'
      | 'api'
      | 'mobile'
      | 'package'
      | 'megaphone'
      | 'growth'
      | 'rocket';
    color:
      | 'neutral'
      | 'red'
      | 'orange'
      | 'yellow'
      | 'green'
      | 'teal'
      | 'blue'
      | 'purple'
      | 'pink'
      | 'bot-red'
      | 'bot-orange'
      | 'bot-yellow'
      | 'bot-lime'
      | 'bot-green'
      | 'bot-teal'
      | 'bot-sky'
      | 'bot-blue'
      | 'bot-violet'
      | 'bot-pink'
      | 'bot-brown'
      | 'bot-graphite';
  }

  export interface SessionSource {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    type: string;
    repositories: Array<SessionSource.Repository>;
  }

  export namespace SessionSource {
    export interface Repository {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
      provider: string;
    }
  }

  export interface SourcePullRequest {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @format uri
     */
    url: string;
    title: string | null;
    status: 'open' | 'merged' | 'closed';
    isDraft: boolean;
  }

  export interface State {
    isQueued: boolean;
    isCancelled: boolean;
    isCompleted: boolean;
    isFailed: boolean;
    inProgress: boolean;
    needsInput: boolean;
    current?: 'inProgress' | 'queued' | 'completed' | 'failed' | 'cancelled';
  }
}

export interface SessionStopParams {
  /**
   * Also cancel pending queued messages instead of continuing with the next queued message. Does not archive the session.
   */
  cancelQueued?: boolean;
}

export interface SessionStopResponse {
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  cancelledSessions: number;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  cancelledJobs: number;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  stoppedRuntimeSessions: number;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  interruptedRuntimeTurns: number;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  cancelledRuntimeTurns: number;
  /**
   * Canonical session state after stopping and reconciling queued work.
   */
  state?: SessionStopResponse.State;
}

export namespace SessionStopResponse {
  export interface State {
    isQueued: boolean;
    isCancelled: boolean;
    isCompleted: boolean;
    isFailed: boolean;
    inProgress: boolean;
    needsInput: boolean;
    current?: 'inProgress' | 'queued' | 'completed' | 'failed' | 'cancelled';
  }
}

export interface SessionListEventsParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   */
  cursor?: string | number;
  /**
   * Maximum number of items to return in one page. Use nextCursor from the response to fetch more items.
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Omit these event types from the event collection, supplied as comma-separated values.
   */
  excludeEventTypes?: Array<string>;
  /**
   * Filter by message ID, or "null" for session-level events.
   */
  messageId?: string | 'null';
  /**
   * Only return events recorded after this event ID.
   */
  after?: string | number;
}

export interface SessionListEventsResponse {
  items: Array<SessionListEventsResponse.Item>;
  nextCursor: string | null;
}

export namespace SessionListEventsResponse {
  export interface Item {
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    eventType: string;
    /**
     * @maximum 9007199254740991
     * @exclusiveMinimum 0
     */
    id: number;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    messageId: string | null;
    provider: 'anthropic' | 'openai' | 'tembo' | 'openai_responses' | 'openai_completions';
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    sessionId: string;
    eventData: SessionEventData;
  }
}

export interface SessionWaitParams {
  /**
   * How long to wait before returning timedOut, in seconds. Raise it only if your client allows requests that long; many stop at 60 seconds.
   * @default 50
   * @minimum 1
   * @maximum 240
   */
  timeoutSeconds?: number;
}

export interface SessionWaitResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * finished: no work is running or queued, and state.current says how it ended. needsInput: the agent is blocked on a question; read it with listSessionInputs and answer with updateSessionInput. timedOut: it is still working, so wait again.
   */
  outcome: 'finished' | 'needsInput' | 'timedOut';
  state: SessionWaitResponse.State;
  /**
   * The agent's final reply, when the session finished and its latest turn completed.
   */
  reply: string | null;
}

export namespace SessionWaitResponse {
  export interface State {
    isQueued: boolean;
    isCancelled: boolean;
    isCompleted: boolean;
    isFailed: boolean;
    inProgress: boolean;
    needsInput: boolean;
    current?: 'inProgress' | 'queued' | 'completed' | 'failed' | 'cancelled';
  }
}
Sessions.Sources = Sources;
Sessions.Diffs = Diffs;
Sessions.Inputs = Inputs;
Sessions.Queue = Queue;
Sessions.Commands = Commands;
Sessions.Shares = Shares;

export declare namespace Sessions {
  export {
    type SessionEventData as SessionEventData,
    type SessionDocumentNode as SessionDocumentNode,
    type SessionListResponse as SessionListResponse,
    type SessionCreateResponse as SessionCreateResponse,
    type SessionRetrieveResponse as SessionRetrieveResponse,
    type SessionUpdateResponse as SessionUpdateResponse,
    type SessionDeleteResponse as SessionDeleteResponse,
    type SessionForkResponse as SessionForkResponse,
    type SessionImportResponse as SessionImportResponse,
    type SessionStopResponse as SessionStopResponse,
    type SessionListEventsResponse as SessionListEventsResponse,
    type SessionWaitResponse as SessionWaitResponse,
    type SessionListParams as SessionListParams,
    type SessionCreateParams as SessionCreateParams,
    type SessionUpdateParams as SessionUpdateParams,
    type SessionForkParams as SessionForkParams,
    type SessionImportParams as SessionImportParams,
    type SessionStopParams as SessionStopParams,
    type SessionListEventsParams as SessionListEventsParams,
    type SessionWaitParams as SessionWaitParams,
  };

  export {
    Sources as Sources,
    type SourceListResponse as SourceListResponse,
    type SourceRetrieveResponse as SourceRetrieveResponse,
    type SourceListParams as SourceListParams,
  };

  export {
    Diffs as Diffs,
    type DiffListResponse as DiffListResponse,
    type DiffRetrieveResponse as DiffRetrieveResponse,
    type DiffListParams as DiffListParams,
    type DiffRetrieveParams as DiffRetrieveParams,
  };

  export {
    Inputs as Inputs,
    type InputListResponse as InputListResponse,
    type InputUpdateResponse as InputUpdateResponse,
    type InputUpdateParams as InputUpdateParams,
  };

  export {
    Queue as Queue,
    type QueueUpdateResponse as QueueUpdateResponse,
    type QueueUpdateParams as QueueUpdateParams,
  };

  export { Commands as Commands, type CommandListResponse as CommandListResponse };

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
