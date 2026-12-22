// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';

export class Routines extends APIResource {
  /**
   * List Bot routines
   *
   * @param {string} botID - The Bot ID.
   * @param {RoutineListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<RoutineListResponse>} List Bot routines
   *
   * @example
   * ```ts
   * const routine = await client.bots.routines.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   limit: 50,
   * });
   * ```
   */
  list(
    botID: string,
    query: RoutineListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RoutineListResponse> {
    return this._client.get(__scalarPath`/v1/bots/${botID}/routines`, { query, ...options });
  }

  /**
   * Create a routine for a Bot
   *
   * @param {string} botID - The Bot ID.
   * @param {RoutineCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<RoutineCreateResponse>} Create a routine for a Bot
   *
   * @example
   * ```ts
   * const routine = await client.bots.routines.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   name: 'x',
   *   instructions: 'x',
   *   schedule: {
   *     type: 'once',
   *     runAt: '2024-01-01T00:00:00.000Z',
   *   },
   * });
   * ```
   */
  create(
    botID: string,
    body: RoutineCreateParams,
    options?: RequestOptions,
  ): APIPromise<RoutineCreateResponse> {
    return this._client.post(__scalarPath`/v1/bots/${botID}/routines`, { body, ...options });
  }

  /**
   * Pause or resume a Bot routine
   *
   * @param {string} routineID - The routine ID belonging to this Bot.
   * @param {RoutineUpdateParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<RoutineUpdateResponse>} Pause or resume a Bot routine
   *
   * @example
   * ```ts
   * const routine = await client.bots.routines.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   paused: false,
   * });
   * ```
   */
  update(
    routineID: string,
    params: RoutineUpdateParams,
    options?: RequestOptions,
  ): APIPromise<RoutineUpdateResponse> {
    const { botId, ...body } = params;
    return this._client.patch(__scalarPath`/v1/bots/${botId}/routines/${routineID}`, { body, ...options });
  }

  /**
   * Delete a Bot routine
   *
   * @param {string} routineID - The routine ID belonging to this Bot.
   * @param {RoutineDeleteParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<RoutineDeleteResponse>} Delete a Bot routine
   *
   * @example
   * ```ts
   * const routine = await client.bots.routines.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  delete(
    routineID: string,
    params: RoutineDeleteParams,
    options?: RequestOptions,
  ): APIPromise<RoutineDeleteResponse> {
    const { botId } = params;
    return this._client.delete(__scalarPath`/v1/bots/${botId}/routines/${routineID}`, options);
  }
}

export interface RoutineListParams {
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

export interface RoutineListResponse {
  items: Array<RoutineListResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  nextCursor: string | null;
}

export namespace RoutineListResponse {
  export interface Item {
    id: string;
    name: string;
    instructions: string;
    schedule: Item.UnionMember0 | Item.UnionMember1 | Item.UnionMember2;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    nextRunAt: string | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    lastRunAt: string | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    lastSkippedAt: string | null;
    paused: boolean;
    createdBy: string | null;
    createdAt: string;
    replyThread: Item.ReplyThread | null;
  }

  export namespace Item {
    export interface UnionMember0 {
      type: 'once';
    }

    export interface UnionMember1 {
      type: 'repeat';
      cron: string;
      timezone: string;
    }

    export interface UnionMember2 {
      type: 'trigger';
      triggerName: string;
      integrationId: string;
      integrationType: string | null;
      filters: Record<string, unknown> | null;
      eventFilter: string | null;
    }

    export interface ReplyThread {
      type: 'slack';
      channel: string | null;
      isDm: boolean;
      url: string | null;
    }
  }
}

export interface RoutineCreateParams {
  /**
   * @minLength 1
   * @maxLength 100
   */
  name: string;
  /**
   * @minLength 1
   * @maxLength 4000
   */
  instructions: string;
  schedule:
    | RoutineCreateParams.UnionMember0
    | RoutineCreateParams.UnionMember1
    | RoutineCreateParams.UnionMember2;
}

export namespace RoutineCreateParams {
  export interface UnionMember0 {
    type: 'once';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    runAt: string;
  }

  export interface UnionMember1 {
    type: 'repeat';
    /**
     * @minLength 1
     * @maxLength 100
     */
    cron: string;
    /**
     * @default UTC
     * @minLength 1
     * @maxLength 100
     */
    timezone?: string;
  }

  export interface UnionMember2 {
    type: 'trigger';
    /**
     * The integration event that runs the routine, from the integration triggers list. For new Gmail mail on a private Bot, "gmail.message.received".
     * @minLength 1
     * @maxLength 500
     */
    triggerName: string;
    /**
     * The workspace integration the event comes from; for a Gmail trigger, the owner's Gmail connection from listMcpConnections.
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    integrationId: string;
    /**
     * Filters the event must match, in the trigger's filter schema. For Gmail: from (addresses or domains) and subjectContains. With none it runs on all new mail.
     */
    filters?: Record<string, unknown>;
    /**
     * Optional. Which events count, in plain language, such as "only production outages, not staging". Before the Bot wakes, Claude Haiku checks each event the filters let through against it, seeing the event's title and a few of its fields (which can include message text), and skips the ones that don't match; on an error or timeout the Bot wakes anyway. After 60 checks in an hour, further events wake the Bot unchecked until the hour is up. Leave it out to run on every event. Only for slack, sentry, linear, atlassian triggers.
     * @maxLength 500
     */
    eventFilter?: string;
  }
}

export interface RoutineCreateResponse {
  id: string;
  name: string;
  instructions: string;
  schedule:
    | RoutineCreateResponse.UnionMember0
    | RoutineCreateResponse.UnionMember1
    | RoutineCreateResponse.UnionMember2;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  nextRunAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastRunAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastSkippedAt: string | null;
  paused: boolean;
  createdBy: string | null;
  createdAt: string;
  replyThread: RoutineCreateResponse.ReplyThread | null;
}

export namespace RoutineCreateResponse {
  export interface UnionMember0 {
    type: 'once';
  }

  export interface UnionMember1 {
    type: 'repeat';
    cron: string;
    timezone: string;
  }

  export interface UnionMember2 {
    type: 'trigger';
    triggerName: string;
    integrationId: string;
    integrationType: string | null;
    filters: Record<string, unknown> | null;
    eventFilter: string | null;
  }

  export interface ReplyThread {
    type: 'slack';
    channel: string | null;
    isDm: boolean;
    url: string | null;
  }
}

export interface RoutineUpdateParams {
  /**
   * Path param: The Bot ID.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId: string;
  /**
   * Body param
   */
  paused: boolean;
}

export interface RoutineUpdateResponse {
  id: string;
  name: string;
  instructions: string;
  schedule:
    | RoutineUpdateResponse.UnionMember0
    | RoutineUpdateResponse.UnionMember1
    | RoutineUpdateResponse.UnionMember2;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  nextRunAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastRunAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  lastSkippedAt: string | null;
  paused: boolean;
  createdBy: string | null;
  createdAt: string;
  replyThread: RoutineUpdateResponse.ReplyThread | null;
}

export namespace RoutineUpdateResponse {
  export interface UnionMember0 {
    type: 'once';
  }

  export interface UnionMember1 {
    type: 'repeat';
    cron: string;
    timezone: string;
  }

  export interface UnionMember2 {
    type: 'trigger';
    triggerName: string;
    integrationId: string;
    integrationType: string | null;
    filters: Record<string, unknown> | null;
    eventFilter: string | null;
  }

  export interface ReplyThread {
    type: 'slack';
    channel: string | null;
    isDm: boolean;
    url: string | null;
  }
}

export interface RoutineDeleteParams {
  /**
   * The Bot ID.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  botId: string;
}

export interface RoutineDeleteResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  deleted: true;
}
export declare namespace Routines {
  export {
    type RoutineListResponse as RoutineListResponse,
    type RoutineCreateResponse as RoutineCreateResponse,
    type RoutineUpdateResponse as RoutineUpdateResponse,
    type RoutineDeleteResponse as RoutineDeleteResponse,
    type RoutineListParams as RoutineListParams,
    type RoutineCreateParams as RoutineCreateParams,
    type RoutineUpdateParams as RoutineUpdateParams,
    type RoutineDeleteParams as RoutineDeleteParams,
  };
}
