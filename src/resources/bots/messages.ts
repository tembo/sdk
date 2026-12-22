// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';

export class Messages extends APIResource {
  /**
   * List Bot messages
   *
   * @param {string} botID - The Bot ID.
   * @param {MessageListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MessageListResponse>} List Bot messages
   *
   * @example
   * ```ts
   * const message = await client.bots.messages.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   limit: 50,
   * });
   * ```
   */
  list(
    botID: string,
    query: MessageListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MessageListResponse> {
    return this._client.get(__scalarPath`/v1/bots/${botID}/messages`, { query, ...options });
  }

  /**
   * Send a message to a Bot
   *
   * @param {string} botID - The Bot ID.
   * @param {MessageCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MessageCreateResponse>} Send a message to a Bot
   *
   * @example
   * ```ts
   * const message = await client.bots.messages.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   content: 'x',
   * });
   * ```
   */
  create(
    botID: string,
    body: MessageCreateParams,
    options?: RequestOptions,
  ): APIPromise<MessageCreateResponse> {
    return this._client.post(__scalarPath`/v1/bots/${botID}/messages`, { body, ...options });
  }
}

export interface MessageListParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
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

export interface MessageListResponse {
  items: Array<MessageListResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
   */
  nextCursor: string | null;
  steerable: boolean;
  runningSessions: Array<MessageListResponse.RunningSession>;
  bot: MessageListResponse.Bot;
}

export namespace MessageListResponse {
  export interface Item {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
     */
    id: string;
    role: string;
    content: string;
    createdBy: string | null;
    data: Record<string, unknown>;
    source: Item.Source | null;
    /**
     * For an `error` message: what failed and what to do.
     */
    error: Item.Error | null;
    events: Array<Item.Event>;
    processed: boolean;
    waiting: boolean;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
  }

  export namespace Item {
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

  export interface RunningSession {
    id: string;
    title: string;
    /**
     * Whether the session is paused on questions for a person.
     */
    needsInput: boolean;
  }

  export interface Bot {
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
    look: Bot.UnionMember0 | Bot.UnionMember1 | null;
    canManage: boolean;
    projectId: string | null;
    effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max' | null;
    fastMode: boolean;
    /**
     * The subscription whose limit has the Bot on Tembo managed inference, and when that limit resets.
     */
    inferenceFallback: Bot.InferenceFallback | null;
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

  export namespace Bot {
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
}

export interface MessageCreateParams {
  /**
   * The message to send to the Bot.
   * @minLength 1
   * @maxLength 20000
   */
  content: string;
  /**
   * Optional client-generated message ID for safe retries.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id?: string;
  /**
   * An answer to a question the Bot asked, referencing its message ID.
   */
  questionReply?: MessageCreateParams.QuestionReply;
  /**
   * Deprecated compatibility field; delivery is determined by the current turn.
   */
  delivery?: 'steer' | 'queue';
}

export namespace MessageCreateParams {
  export interface QuestionReply {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
     */
    messageId: string;
    answer: QuestionReply.UnionMember0 | QuestionReply.UnionMember1 | QuestionReply.UnionMember2;
  }

  export namespace QuestionReply {
    export interface UnionMember0 {
      kind: 'choices';
      /**
       * @minItems 1
       * @maxItems 5
       */
      answers: Array<UnionMember0.Answer>;
    }

    export namespace UnionMember0 {
      export interface Answer {
        /**
         * @maxItems 6
         */
        selected: Array<number>;
        /**
         * @minLength 1
         * @maxLength 2000
         */
        other?: string;
      }
    }

    export interface UnionMember1 {
      kind: 'text';
      /**
       * @minLength 1
       * @maxLength 20000
       */
      text: string;
    }

    export interface UnionMember2 {
      kind: 'skipped';
    }
  }
}

export interface MessageCreateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$
   */
  id: string;
  role: string;
  content: string;
  createdBy: string | null;
  data: Record<string, unknown>;
  source: MessageCreateResponse.Source | null;
  /**
   * For an `error` message: what failed and what to do.
   */
  error: MessageCreateResponse.Error | null;
  events: Array<MessageCreateResponse.Event>;
  processed: boolean;
  waiting: boolean;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
}

export namespace MessageCreateResponse {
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
export declare namespace Messages {
  export {
    type MessageListResponse as MessageListResponse,
    type MessageCreateResponse as MessageCreateResponse,
    type MessageListParams as MessageListParams,
    type MessageCreateParams as MessageCreateParams,
  };
}
