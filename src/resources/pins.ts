// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import { path as __scalarPath } from '../internal/utils/path';

export class Pins extends APIResource {
  /**
   * List your pinned resources in pin order.
   *
   * @param {PinListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PinListResponse>} List pins
   *
   * @example
   * ```ts
   * const pin = await client.pins.list({
   *   limit: 50,
   * });
   * ```
   */
  list(query: PinListParams | null | undefined = {}, options?: RequestOptions): APIPromise<PinListResponse> {
    return this._client.get('/v1/pins', { query, ...options });
  }

  /**
   * Pin a session, pull request, or project you have permission to access, or one of your folders.
   *
   * @param {PinCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PinCreateResponse>} Create a pin
   *
   * @example
   * ```ts
   * const pin = await client.pins.create({
   *   type: 'session',
   *   id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  create(body: PinCreateParams, options?: RequestOptions): APIPromise<PinCreateResponse> {
    return this._client.post('/v1/pins', { body, ...options });
  }

  /**
   * Reorder a pinned session, pull request, project, or folder before or after another pin for the authenticated user. Use createPin to pin a resource and deletePin to unpin it.
   *
   * @param {string} resourceID - ID of the pinned session, pull request, project, or folder, not a separate pin ID.
   * @param {PinUpdateParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PinUpdateResponse>} Update a pin
   *
   * @example
   * ```ts
   * const pin = await client.pins.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   resourceType: 'session',
   *   placement: {
   *     target: {
   *       type: 'session',
   *       id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *     },
   *     position: 'before',
   *   },
   * });
   * ```
   */
  update(
    resourceID: string,
    params: PinUpdateParams,
    options?: RequestOptions,
  ): APIPromise<PinUpdateResponse> {
    const { resourceType, ...body } = params;
    return this._client.patch(__scalarPath`/v1/pins/${resourceType}/${resourceID}`, { body, ...options });
  }

  /**
   * Unpin a session, pull request, project, or folder for the authenticated user without deleting or archiving the resource.
   *
   * @param {string} resourceID - ID of the pinned session, pull request, project, or folder, not a separate pin ID.
   * @param {PinDeleteParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<PinDeleteResponse>} Delete a pin
   *
   * @example
   * ```ts
   * const pin = await client.pins.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   resourceType: 'session',
   * });
   * ```
   */
  delete(
    resourceID: string,
    params: PinDeleteParams,
    options?: RequestOptions,
  ): APIPromise<PinDeleteResponse> {
    const { resourceType } = params;
    return this._client.delete(__scalarPath`/v1/pins/${resourceType}/${resourceID}`, options);
  }
}

export interface PinListParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   * @pattern ^(session|pull_request|project|folder):[0-9a-f-]{36}$
   */
  cursor?: string;
  /**
   * Maximum number of pins returned per page.
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

export interface PinListResponse {
  /**
   * Accessible pinned resources in pin order.
   */
  resources: Array<
    | PinListResponse.UnionMember0
    | PinListResponse.UnionMember1
    | PinListResponse.UnionMember2
    | PinListResponse.UnionMember3
  >;
  /**
   * Cursor for the next page, even when resources is empty; null at the end.
   * @pattern ^(session|pull_request|project|folder):[0-9a-f-]{36}$
   */
  nextCursor: string | null;
}

export namespace PinListResponse {
  export interface UnionMember0 {
    type: 'session';
    resource: UnionMember0.Resource;
  }

  export namespace UnionMember0 {
    export interface Resource {
      id: string;
      title: string;
      kind: string;
      externalId: string | null;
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
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      lastQueuedAt: string | null;
      createdBy: string | null;
      projectId: string | null;
      /**
       * @minimum -2147483648
       * @maximum 2147483647
       */
      level: number;
      agentId: string | null;
      /**
       * Deprecated: `private` when shared with no one, `public` when shared with anyone. List the session’s shares for its exact audiences.
       * @deprecated
       */
      visibility: 'private' | 'public';
      vm: Resource.VM | null;
      sessionSource: Resource.SessionSource;
      pullRequests: Array<Resource.PullRequest>;
      diffSummary: Resource.DiffSummary | null;
      /**
       * Sidebar folder you filed this session in.
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      folderId: string | null;
      state: Resource.State;
      /**
       * Whether the latest turn finished after the caller last viewed the session.
       */
      isUnread?: boolean;
    }

    export namespace Resource {
      export interface VM {
        id: string;
        status: 'Initializing' | 'Running' | 'Warm' | 'Stopping' | 'Idle' | 'Terminated';
      }

      export interface SessionSource {
        type: string;
        name: string;
        sessionSourceCodeRepositories: Array<SessionSource.SessionSourceCodeRepository>;
      }

      export namespace SessionSource {
        export interface SessionSourceCodeRepository {
          codeRepository: SessionSourceCodeRepository.CodeRepository;
        }

        export namespace SessionSourceCodeRepository {
          export interface CodeRepository {
            id: string;
            name: string;
            integration: CodeRepository.Integration;
          }

          export namespace CodeRepository {
            export interface Integration {
              type: 'github' | 'gitlab' | 'bitbucket';
            }
          }
        }
      }

      export interface PullRequest {
        status: 'open' | 'merged' | 'closed';
        isDraft: boolean;
        diffSummary: PullRequest.DiffSummary | null;
      }

      export namespace PullRequest {
        export interface DiffSummary {
          additions: number;
          deletions: number;
        }
      }

      export interface DiffSummary {
        additions: number;
        deletions: number;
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

  export interface UnionMember1 {
    type: 'pull_request';
    resource: UnionMember1.Resource;
  }

  export namespace UnionMember1 {
    export interface Resource {
      id: string;
      url: string;
      title: string | null;
      status: 'open' | 'merged' | 'closed';
      isDraft: boolean;
      author: Resource.Author | null;
      codeRepository: Resource.CodeRepository | null;
    }

    export namespace Resource {
      export interface Author {
        login: string | null;
        avatarUrl: string | null;
      }

      export interface CodeRepository {
        name: string;
        owner: string | null;
        integration: CodeRepository.Integration;
      }

      export namespace CodeRepository {
        export interface Integration {
          type: 'github' | 'gitlab' | 'bitbucket';
        }
      }
    }
  }

  export interface UnionMember2 {
    type: 'project';
    resource: UnionMember2.Resource;
  }

  export namespace UnionMember2 {
    export interface Resource {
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
  }

  export interface UnionMember3 {
    type: 'folder';
    resource: UnionMember3.Resource;
  }

  export namespace UnionMember3 {
    export interface Resource {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
      color:
        | 'red'
        | 'orange'
        | 'yellow'
        | 'lime'
        | 'green'
        | 'teal'
        | 'sky'
        | 'blue'
        | 'violet'
        | 'pink'
        | 'brown'
        | 'graphite'
        | 'amber'
        | 'emerald'
        | 'indigo'
        | 'purple'
        | 'magenta'
        | 'olive'
        | 'slate'
        | 'neutral';
    }
  }
}

export interface PinCreateParams {
  /**
   * Kind of resource to pin or unpin: session, pull_request, project, or folder.
   */
  type: 'session' | 'pull_request' | 'project' | 'folder';
  /**
   * ID of the session, pull request, project, or folder, not a separate pin ID.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  /**
   * Position of a new pin relative to another pin. Omit to add it first. Ignored if the resource is already pinned; use updatePin to reorder.
   */
  placement?: PinCreateParams.Placement;
}

export namespace PinCreateParams {
  export interface Placement {
    /**
     * Existing pin to place this pin next to.
     */
    target: Placement.Target;
    /**
     * Whether to place this pin before or after the target.
     */
    position: 'before' | 'after';
  }

  export namespace Placement {
    export interface Target {
      /**
       * Kind of resource to pin or unpin: session, pull_request, project, or folder.
       */
      type: 'session' | 'pull_request' | 'project' | 'folder';
      /**
       * ID of the session, pull request, project, or folder, not a separate pin ID.
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
    }
  }
}

export type PinCreateResponse =
  | PinCreateResponse.UnionMember0
  | PinCreateResponse.UnionMember1
  | PinCreateResponse.UnionMember2
  | PinCreateResponse.UnionMember3;

export namespace PinCreateResponse {
  export interface UnionMember0 {
    type: 'session';
    resource: UnionMember0.Resource;
  }

  export namespace UnionMember0 {
    export interface Resource {
      id: string;
      title: string;
      kind: string;
      externalId: string | null;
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
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      lastQueuedAt: string | null;
      createdBy: string | null;
      projectId: string | null;
      /**
       * @minimum -2147483648
       * @maximum 2147483647
       */
      level: number;
      agentId: string | null;
      /**
       * Deprecated: `private` when shared with no one, `public` when shared with anyone. List the session’s shares for its exact audiences.
       * @deprecated
       */
      visibility: 'private' | 'public';
      vm: Resource.VM | null;
      sessionSource: Resource.SessionSource;
      pullRequests: Array<Resource.PullRequest>;
      diffSummary: Resource.DiffSummary | null;
      /**
       * Sidebar folder you filed this session in.
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      folderId: string | null;
      state: Resource.State;
      /**
       * Whether the latest turn finished after the caller last viewed the session.
       */
      isUnread?: boolean;
    }

    export namespace Resource {
      export interface VM {
        id: string;
        status: 'Initializing' | 'Running' | 'Warm' | 'Stopping' | 'Idle' | 'Terminated';
      }

      export interface SessionSource {
        type: string;
        name: string;
        sessionSourceCodeRepositories: Array<SessionSource.SessionSourceCodeRepository>;
      }

      export namespace SessionSource {
        export interface SessionSourceCodeRepository {
          codeRepository: SessionSourceCodeRepository.CodeRepository;
        }

        export namespace SessionSourceCodeRepository {
          export interface CodeRepository {
            id: string;
            name: string;
            integration: CodeRepository.Integration;
          }

          export namespace CodeRepository {
            export interface Integration {
              type: 'github' | 'gitlab' | 'bitbucket';
            }
          }
        }
      }

      export interface PullRequest {
        status: 'open' | 'merged' | 'closed';
        isDraft: boolean;
        diffSummary: PullRequest.DiffSummary | null;
      }

      export namespace PullRequest {
        export interface DiffSummary {
          additions: number;
          deletions: number;
        }
      }

      export interface DiffSummary {
        additions: number;
        deletions: number;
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

  export interface UnionMember1 {
    type: 'pull_request';
    resource: UnionMember1.Resource;
  }

  export namespace UnionMember1 {
    export interface Resource {
      id: string;
      url: string;
      title: string | null;
      status: 'open' | 'merged' | 'closed';
      isDraft: boolean;
      author: Resource.Author | null;
      codeRepository: Resource.CodeRepository | null;
    }

    export namespace Resource {
      export interface Author {
        login: string | null;
        avatarUrl: string | null;
      }

      export interface CodeRepository {
        name: string;
        owner: string | null;
        integration: CodeRepository.Integration;
      }

      export namespace CodeRepository {
        export interface Integration {
          type: 'github' | 'gitlab' | 'bitbucket';
        }
      }
    }
  }

  export interface UnionMember2 {
    type: 'project';
    resource: UnionMember2.Resource;
  }

  export namespace UnionMember2 {
    export interface Resource {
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
  }

  export interface UnionMember3 {
    type: 'folder';
    resource: UnionMember3.Resource;
  }

  export namespace UnionMember3 {
    export interface Resource {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      name: string;
      color:
        | 'red'
        | 'orange'
        | 'yellow'
        | 'lime'
        | 'green'
        | 'teal'
        | 'sky'
        | 'blue'
        | 'violet'
        | 'pink'
        | 'brown'
        | 'graphite'
        | 'amber'
        | 'emerald'
        | 'indigo'
        | 'purple'
        | 'magenta'
        | 'olive'
        | 'slate'
        | 'neutral';
    }
  }
}

export interface PinUpdateParams {
  /**
   * Path param: Kind of resource to pin or unpin: session, pull_request, project, or folder.
   */
  resourceType: 'session' | 'pull_request' | 'project' | 'folder';
  /**
   * Body param: Reorder an existing pin before or after another pin. Use createPin to pin a resource and deletePin to unpin it.
   */
  placement: PinUpdateParams.Placement;
}

export namespace PinUpdateParams {
  export interface Placement {
    /**
     * Existing pin to place this pin next to.
     */
    target: Placement.Target;
    /**
     * Whether to place this pin before or after the target.
     */
    position: 'before' | 'after';
  }

  export namespace Placement {
    export interface Target {
      /**
       * Kind of resource to pin or unpin: session, pull_request, project, or folder.
       */
      type: 'session' | 'pull_request' | 'project' | 'folder';
      /**
       * ID of the session, pull request, project, or folder, not a separate pin ID.
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
    }
  }
}

export interface PinUpdateResponse {
  updated: boolean;
}

export interface PinDeleteParams {
  /**
   * Kind of resource to pin or unpin: session, pull_request, project, or folder.
   */
  resourceType: 'session' | 'pull_request' | 'project' | 'folder';
}

export interface PinDeleteResponse {
  /**
   * Kind of resource to pin or unpin: session, pull_request, project, or folder.
   */
  type: 'session' | 'pull_request' | 'project' | 'folder';
  /**
   * ID of the session, pull request, project, or folder, not a separate pin ID.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  deleted: true;
}
export declare namespace Pins {
  export {
    type PinListResponse as PinListResponse,
    type PinCreateResponse as PinCreateResponse,
    type PinUpdateResponse as PinUpdateResponse,
    type PinDeleteResponse as PinDeleteResponse,
    type PinListParams as PinListParams,
    type PinCreateParams as PinCreateParams,
    type PinUpdateParams as PinUpdateParams,
    type PinDeleteParams as PinDeleteParams,
  };
}
