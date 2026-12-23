// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import { path as __scalarPath } from '../internal/utils/path';
import type * as AutomationsAPI from './automations/automations';

export class Messages extends APIResource {
  /**
   * List organization messages with optional session and thread filters.
   *
   * @param {MessageListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MessageListResponse>} List messages
   *
   * @example
   * ```ts
   * const message = await client.messages.list({
   *   limit: 50,
   * });
   * ```
   */
  list(
    query: MessageListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MessageListResponse> {
    return this._client.get('/v1/messages', { query, ...options });
  }

  /**
   * Send a task or follow-up message to an existing session, resume work, or steer an active agent turn using deliveryMode. The agent works in the background: call waitForSession to be notified when it finishes.
   *
   * @param {MessageCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MessageCreateResponse>} Create a message
   *
   * @example
   * ```ts
   * const message = await client.messages.create({
   *   content: 'x',
   *   sessionId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  create(body: MessageCreateParams, options?: RequestOptions): APIPromise<MessageCreateResponse> {
    return this._client.post('/v1/messages', { body, ...options });
  }

  /**
   * Retrieve an organization message by ID.
   *
   * @param {string} messageID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MessageRetrieveResponse>} Retrieve a message
   *
   * @example
   * ```ts
   * const message = await client.messages.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieve(messageID: string, options?: RequestOptions): APIPromise<MessageRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/messages/${messageID}`, options);
  }

  /**
   * Update message content before its queued processing has started.
   *
   * @param {string} messageID
   * @param {MessageUpdateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MessageUpdateResponse>} Update a message
   *
   * @example
   * ```ts
   * const message = await client.messages.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {});
   * ```
   */
  update(
    messageID: string,
    body: MessageUpdateParams,
    options?: RequestOptions,
  ): APIPromise<MessageUpdateResponse> {
    return this._client.patch(__scalarPath`/v1/messages/${messageID}`, { body, ...options });
  }

  /**
   * Delete a message and cancel its queued jobs, runtime turns, and active sandbox sessions.
   *
   * @param {string} messageID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MessageDeleteResponse>} Delete a message
   *
   * @example
   * ```ts
   * const message = await client.messages.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  delete(messageID: string, options?: RequestOptions): APIPromise<MessageDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/messages/${messageID}`, options);
  }
}

/**
 * Rich-text document containing text, formatting, images, and mentions. A document typically has a "doc" root with nested content nodes.
 */
export type TipTapDocument =
  | TipTapImageNode
  | TipTapMentionNode
  | TipTapHeadingNode
  | TipTapOrderedListNode
  | TipTapTaskItemNode
  | TipTapCodeBlockNode
  | TipTapContentNode
  | Record<string, unknown>;

export type TipTapNode =
  | TipTapImageNode
  | TipTapMentionNode
  | TipTapHeadingNode
  | TipTapOrderedListNode
  | TipTapTaskItemNode
  | TipTapCodeBlockNode
  | TipTapContentNode;

export interface TipTapImageNode {
  type: 'image';
  /**
   * @maxLength 1000000
   */
  text?: string;
  /**
   * @maxItems 1000
   */
  marks?: Array<TipTapLinkMark | TipTapMark>;
  attrs?: TipTapImageAttributes;
  /**
   * @maxItems 10000
   */
  content?: Array<TipTapNode>;
  [k: string]: unknown;
}

export interface TipTapMentionNode {
  type: 'mention';
  /**
   * @maxLength 1000000
   */
  text?: string;
  /**
   * @maxItems 1000
   */
  marks?: Array<TipTapLinkMark | TipTapMark>;
  attrs?: TipTapMentionAttributes;
  /**
   * @maxItems 10000
   */
  content?: Array<TipTapNode>;
  [k: string]: unknown;
}

export interface TipTapHeadingNode {
  type: 'heading';
  /**
   * @maxLength 1000000
   */
  text?: string;
  /**
   * @maxItems 1000
   */
  marks?: Array<TipTapLinkMark | TipTapMark>;
  attrs?: TipTapHeadingNode.Attrs;
  /**
   * @maxItems 10000
   */
  content?: Array<TipTapNode>;
  [k: string]: unknown;
}

export namespace TipTapHeadingNode {
  export interface Attrs {
    /**
     * @minimum 1
     * @maximum 6
     */
    level?: number;
    [k: string]: unknown;
  }
}

export interface TipTapOrderedListNode {
  type: 'orderedList';
  /**
   * @maxLength 1000000
   */
  text?: string;
  /**
   * @maxItems 1000
   */
  marks?: Array<TipTapLinkMark | TipTapMark>;
  attrs?: TipTapOrderedListNode.Attrs;
  /**
   * @maxItems 10000
   */
  content?: Array<TipTapNode>;
  [k: string]: unknown;
}

export namespace TipTapOrderedListNode {
  export interface Attrs {
    /**
     * @minimum -9007199254740991
     * @maximum 9007199254740991
     */
    start?: number;
    type?: string | null;
    [k: string]: unknown;
  }
}

export interface TipTapTaskItemNode {
  type: 'taskItem';
  /**
   * @maxLength 1000000
   */
  text?: string;
  /**
   * @maxItems 1000
   */
  marks?: Array<TipTapLinkMark | TipTapMark>;
  attrs?: TipTapTaskItemNode.Attrs;
  /**
   * @maxItems 10000
   */
  content?: Array<TipTapNode>;
  [k: string]: unknown;
}

export namespace TipTapTaskItemNode {
  export interface Attrs {
    checked?: boolean;
    [k: string]: unknown;
  }
}

export interface TipTapCodeBlockNode {
  type: 'codeBlock';
  /**
   * @maxLength 1000000
   */
  text?: string;
  /**
   * @maxItems 1000
   */
  marks?: Array<TipTapLinkMark | TipTapMark>;
  attrs?: TipTapCodeBlockNode.Attrs;
  /**
   * @maxItems 10000
   */
  content?: Array<TipTapNode>;
  [k: string]: unknown;
}

export namespace TipTapCodeBlockNode {
  export interface Attrs {
    language?: string | null;
    [k: string]: unknown;
  }
}

export interface TipTapContentNode {
  /**
   * @maxLength 1000000
   */
  text?: string;
  /**
   * @maxItems 1000
   */
  marks?: Array<TipTapLinkMark | TipTapMark>;
  /**
   * @minLength 1
   * @maxLength 100
   */
  type?: string;
  attrs?: TipTapExtensionAttributes;
  /**
   * @maxItems 10000
   */
  content?: Array<TipTapNode>;
  [k: string]: unknown;
}

export interface TipTapLinkMark {
  type: 'link';
  attrs?: TipTapLinkMark.Attrs;
  [k: string]: unknown;
}

export namespace TipTapLinkMark {
  export interface Attrs {
    href?: string | null;
    target?: string | null;
    rel?: string | null;
    class?: string | null;
    title?: string | null;
    [k: string]: unknown;
  }
}

export interface TipTapMark {
  /**
   * @minLength 1
   * @maxLength 100
   */
  type: string;
  attrs?: TipTapExtensionAttributes;
  [k: string]: unknown;
}

export interface TipTapImageAttributes {
  src?: string | null;
  alt?: string | null;
  title?: string | null;
  width?: string | null;
  'data-uploading'?: string | null;
  'data-placeholder-id'?: string | null;
  'upload-progress'?: string | null;
  [k: string]: unknown;
}

export interface TipTapMentionAttributes {
  id?: string | null;
  label?: string | null;
  type?: string | null;
  mentionSuggestionChar?: string | null;
  metadata?: TipTapMentionAttributes.Metadata | null;
  [k: string]: unknown;
}

export namespace TipTapMentionAttributes {
  export interface Metadata {
    integrationType?: string;
    codeRepositoryId?: string;
    isHeader?: boolean;
    argumentHint?: string;
    commandName?: string;
    source?: string;
    [k: string]: unknown;
  }
}

export type TipTapExtensionAttributes = Record<string, unknown>;

export interface MessageListParams {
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
   * Filter messages belonging to this session.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sessionId?: string;
  /**
   * Filter messages belonging to this thread.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  threadId?: string;
}

export interface MessageListResponse {
  items: Array<MessageListResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  nextCursor: string | null;
}

export namespace MessageListResponse {
  export interface Item {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    artifactId: string | null;
    content: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    createdBy: string | null;
    externalAvatarUrl: string | null;
    externalUrl: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    parentMessageId: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    pullRequestId: string | null;
    role: 'user' | 'assistant' | 'system';
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    sessionId: string | null;
    type: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
    /**
     * Rich-text representation of the message, including formatting and mentions. The content field contains its text representation.
     */
    richContent: TipTapDocument | null;
    slashCommand: Item.SlashCommand | null;
    /**
     * @maxLength 100
     */
    source: string | null;
    /**
     * The session whose agent sent this message, when another session's agent sent it.
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    sourceSessionId: string | null;
    /**
     * The Bot that sent this message on its owner's behalf, if any.
     */
    bot: Item.Bot | null;
  }

  export namespace Item {
    export interface SlashCommand {
      /**
       * @minLength 1
       * @maxLength 200
       */
      command: string;
      /**
       * @maxLength 100000
       */
      arguments?: string;
    }

    export interface Bot {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
    }
  }
}

export interface MessageCreateParams {
  /**
   * Text of the task, follow-up, or steering instruction to send to the session agent.
   * @minLength 1
   * @maxLength 1000000
   */
  content: string;
  /**
   * Session to receive this message. Use this operation to continue work in an existing session.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sessionId: string;
  /**
   * Artifact to associate with this message.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  artifactId?: string;
  /**
   * MCP server or connection IDs selected for this message.
   * @maxItems 100
   */
  mcpServers?: Array<string>;
  /**
   * Pull request to associate with this message.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  pullRequestId?: string;
  /**
   * Agent-specific runtime options for this message, such as reasoning effort.
   */
  agentOptions?: AutomationsAPI.AgentOptionsInput;
  /**
   * queue adds a follow-up task; steer sends guidance to an active agent turn when supported.
   */
  deliveryMode?: 'queue' | 'steer';
  /**
   * Optional rich-text representation of the message. Provide the required text content separately.
   */
  richContent?: TipTapDocument;
  /**
   * Structured slash command to execute with this message.
   */
  slashCommand?: MessageCreateParams.SlashCommand;
}

export namespace MessageCreateParams {
  export interface SlashCommand {
    /**
     * @minLength 1
     * @maxLength 200
     */
    command: string;
    /**
     * @maxLength 100000
     */
    arguments?: string;
  }
}

export interface MessageCreateResponse {
  hotPath: MessageCreateResponse.HotPath | null;
  job: MessageCreateResponse.Job | null;
  message: MessageCreateResponse.Message;
  session: MessageCreateResponse.Session;
}

export namespace MessageCreateResponse {
  export interface HotPath {
    activeProviderTurnId?: string | null;
    mode?: 'started' | 'steered' | 'queued';
    providerSessionId?: string | null;
    queuedTurnId?: string | null;
    transport?: string;
  }

  export interface Job {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    task: string;
  }

  export interface Message {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    artifactId: string | null;
    content: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    createdBy: string | null;
    externalAvatarUrl: string | null;
    externalUrl: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    parentMessageId: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    pullRequestId: string | null;
    role: 'user' | 'assistant' | 'system';
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    sessionId: string | null;
    type: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
    /**
     * Rich-text representation of the message, including formatting and mentions. The content field contains its text representation.
     */
    richContent: TipTapDocument | null;
    slashCommand: Message.SlashCommand | null;
    /**
     * @maxLength 100
     */
    source: string | null;
    /**
     * The session whose agent sent this message, when another session's agent sent it.
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    sourceSessionId: string | null;
    /**
     * The Bot that sent this message on its owner's behalf, if any.
     */
    bot: Message.Bot | null;
    isQueued: boolean;
  }

  export namespace Message {
    export interface SlashCommand {
      /**
       * @minLength 1
       * @maxLength 200
       */
      command: string;
      /**
       * @maxLength 100000
       */
      arguments?: string;
    }

    export interface Bot {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
    }
  }

  export interface Session {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    title: string;
  }
}

export interface MessageRetrieveResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  artifactId: string | null;
  content: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  createdBy: string | null;
  externalAvatarUrl: string | null;
  externalUrl: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  parentMessageId: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  pullRequestId: string | null;
  role: 'user' | 'assistant' | 'system';
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sessionId: string | null;
  type: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * Rich-text representation of the message, including formatting and mentions. The content field contains its text representation.
   */
  richContent: TipTapDocument | null;
  slashCommand: MessageRetrieveResponse.SlashCommand | null;
  /**
   * @maxLength 100
   */
  source: string | null;
  /**
   * The session whose agent sent this message, when another session's agent sent it.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sourceSessionId: string | null;
  /**
   * The Bot that sent this message on its owner's behalf, if any.
   */
  bot: MessageRetrieveResponse.Bot | null;
}

export namespace MessageRetrieveResponse {
  export interface SlashCommand {
    /**
     * @minLength 1
     * @maxLength 200
     */
    command: string;
    /**
     * @maxLength 100000
     */
    arguments?: string;
  }

  export interface Bot {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
  }
}

export interface MessageUpdateParams {
  /**
   * Replace the text of a queued message before processing starts.
   * @minLength 1
   * @maxLength 1000000
   */
  content?: string;
  /**
   * Replace the queued message rich-text document, or null to clear it.
   */
  richContent?: TipTapDocument | null;
}

export interface MessageUpdateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  artifactId: string | null;
  content: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  createdBy: string | null;
  externalAvatarUrl: string | null;
  externalUrl: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  parentMessageId: string | null;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  pullRequestId: string | null;
  role: 'user' | 'assistant' | 'system';
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sessionId: string | null;
  type: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  /**
   * Rich-text representation of the message, including formatting and mentions. The content field contains its text representation.
   */
  richContent: TipTapDocument | null;
  slashCommand: MessageUpdateResponse.SlashCommand | null;
  /**
   * @maxLength 100
   */
  source: string | null;
  /**
   * The session whose agent sent this message, when another session's agent sent it.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sourceSessionId: string | null;
  /**
   * The Bot that sent this message on its owner's behalf, if any.
   */
  bot: MessageUpdateResponse.Bot | null;
}

export namespace MessageUpdateResponse {
  export interface SlashCommand {
    /**
     * @minLength 1
     * @maxLength 200
     */
    command: string;
    /**
     * @maxLength 100000
     */
    arguments?: string;
  }

  export interface Bot {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
  }
}

export interface MessageDeleteResponse {
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  cancelledJobsCount: number;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  cancelledSessionsCount: number;
  deleted: true;
  deletedJobsCount: 0;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
}
export declare namespace Messages {
  export {
    type TipTapDocument as TipTapDocument,
    type TipTapNode as TipTapNode,
    type TipTapImageNode as TipTapImageNode,
    type TipTapMentionNode as TipTapMentionNode,
    type TipTapHeadingNode as TipTapHeadingNode,
    type TipTapOrderedListNode as TipTapOrderedListNode,
    type TipTapTaskItemNode as TipTapTaskItemNode,
    type TipTapCodeBlockNode as TipTapCodeBlockNode,
    type TipTapContentNode as TipTapContentNode,
    type TipTapLinkMark as TipTapLinkMark,
    type TipTapMark as TipTapMark,
    type TipTapImageAttributes as TipTapImageAttributes,
    type TipTapMentionAttributes as TipTapMentionAttributes,
    type TipTapExtensionAttributes as TipTapExtensionAttributes,
    type MessageListResponse as MessageListResponse,
    type MessageCreateResponse as MessageCreateResponse,
    type MessageRetrieveResponse as MessageRetrieveResponse,
    type MessageUpdateResponse as MessageUpdateResponse,
    type MessageDeleteResponse as MessageDeleteResponse,
    type MessageListParams as MessageListParams,
    type MessageCreateParams as MessageCreateParams,
    type MessageUpdateParams as MessageUpdateParams,
  };
}
