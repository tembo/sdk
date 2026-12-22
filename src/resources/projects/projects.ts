// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';
import * as EnvironmentVariablesAPI from './environment-variables';
import {
  EnvironmentVariables,
  type EnvironmentVariableListResponse,
  type EnvironmentVariableCreateResponse,
  type EnvironmentVariableDeleteResponse,
  type EnvironmentVariableCreateParams,
  type EnvironmentVariableDeleteParams,
} from './environment-variables';
import * as SnapshotsAPI from './snapshots';
import {
  Snapshots,
  type SnapshotListResponse,
  type SnapshotRetrieveResponse,
  type SnapshotUpdateResponse,
  type SnapshotDeleteResponse,
  type SnapshotListParams,
  type SnapshotRetrieveParams,
  type SnapshotUpdateParams,
  type SnapshotDeleteParams,
} from './snapshots';
import * as BuildsAPI from './builds';
import {
  Builds,
  type BuildListResponse,
  type BuildCreateResponse,
  type BuildRetrieveResponse,
  type BuildCancelResponse,
  type BuildListParams,
  type BuildCreateParams,
  type BuildRetrieveParams,
  type BuildCancelParams,
} from './builds';
import * as SchedulesAPI from './schedules';
import {
  Schedules,
  type ScheduleListResponse,
  type ScheduleCreateResponse,
  type ScheduleRetrieveResponse,
  type ScheduleUpdateResponse,
  type ScheduleDeleteResponse,
  type ScheduleListParams,
  type ScheduleCreateParams,
  type ScheduleRetrieveParams,
  type ScheduleUpdateParams,
  type ScheduleDeleteParams,
} from './schedules';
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

export class Projects extends APIResource {
  environmentVariables: EnvironmentVariablesAPI.EnvironmentVariables =
    new EnvironmentVariablesAPI.EnvironmentVariables(this._client);
  snapshots: SnapshotsAPI.Snapshots = new SnapshotsAPI.Snapshots(this._client);
  builds: BuildsAPI.Builds = new BuildsAPI.Builds(this._client);
  schedules: SchedulesAPI.Schedules = new SchedulesAPI.Schedules(this._client);
  shares: SharesAPI.Shares = new SharesAPI.Shares(this._client);

  /**
   * Choose the default project and sandbox size for the organization.
   *
   * @param {ProjectUpdateDefaultsParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ProjectUpdateDefaultsResponse>} Update project defaults
   *
   * @example
   * ```ts
   * const project = await client.projects.updateDefaults({
   *   projectId: 'x',
   * });
   * ```
   */
  updateDefaults(
    body: ProjectUpdateDefaultsParams,
    options?: RequestOptions,
  ): APIPromise<ProjectUpdateDefaultsResponse> {
    return this._client.put('/v1/projects/defaults', { body, ...options });
  }

  /**
   * Get the default sandbox size and the largest size the plan allows.
   *
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ProjectRetrieveDefaultsResponse>} Retrieve project defaults
   *
   * @example
   * ```ts
   * const project = await client.projects.retrieveDefaults();
   * ```
   */
  retrieveDefaults(options?: RequestOptions): APIPromise<ProjectRetrieveDefaultsResponse> {
    return this._client.get('/v1/projects/defaults', options);
  }

  /**
   * List projects in the authenticated organization.
   *
   * @param {ProjectListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ProjectListResponse>} List projects
   *
   * @example
   * ```ts
   * const project = await client.projects.list({
   *   limit: 50,
   * });
   * ```
   */
  list(
    query: ProjectListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ProjectListResponse> {
    return this._client.get('/v1/projects', { query, ...options });
  }

  /**
   * Create a reusable project environment.
   *
   * @param {ProjectCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ProjectCreateResponse>} Create a project
   *
   * @example
   * ```ts
   * const project = await client.projects.create({
   *   name: 'x',
   * });
   * ```
   */
  create(body: ProjectCreateParams, options?: RequestOptions): APIPromise<ProjectCreateResponse> {
    return this._client.post('/v1/projects', { body, ...options });
  }

  /**
   * Retrieve project configuration. Use the project subresources to list snapshots, builds, schedules, and environment variables.
   *
   * @param {string} projectID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ProjectRetrieveResponse>} Retrieve a project
   *
   * @example
   * ```ts
   * const project = await client.projects.retrieve('projectId');
   * ```
   */
  retrieve(projectID: string, options?: RequestOptions): APIPromise<ProjectRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/projects/${projectID}`, options);
  }

  /**
   * Update project repositories, setup script, agent instructions, environment variables, VM sizes and defaults; enable or pause scheduled builds or the warm pool; rename or customize its appearance.
   *
   * @param {string} projectID
   * @param {ProjectUpdateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ProjectUpdateResponse>} Update a project
   *
   * @example
   * ```ts
   * const project = await client.projects.update('projectId', {});
   * ```
   */
  update(
    projectID: string,
    body: ProjectUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ProjectUpdateResponse> {
    return this._client.patch(__scalarPath`/v1/projects/${projectID}`, { body, ...options });
  }

  /**
   * Archive a project, remove its default VM-size assignments, and disable its build schedule. This does not permanently delete the project record.
   *
   * @param {string} projectID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ProjectDeleteResponse>} Delete a project
   *
   * @example
   * ```ts
   * const project = await client.projects.delete('projectId');
   * ```
   */
  delete(projectID: string, options?: RequestOptions): APIPromise<ProjectDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/projects/${projectID}`, options);
  }

  /**
   * Create a new project with the same configuration, environment variables, and schedule as an existing project. Snapshots are not copied.
   *
   * @param {string} projectID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ProjectDuplicateResponse>} Duplicate a project
   *
   * @example
   * ```ts
   * const project = await client.projects.duplicate('projectId');
   * ```
   */
  duplicate(projectID: string, options?: RequestOptions): APIPromise<ProjectDuplicateResponse> {
    return this._client.post(__scalarPath`/v1/projects/${projectID}/duplicate`, options);
  }
}

export interface ProjectUpdateDefaultsParams {
  /**
   * Project to make the organization default, or null to clear the default.
   * @minLength 1
   * @maxLength 255
   */
  projectId: string | null;
  /**
   * Deprecated and ignored. Projects always use automatic sizing.
   */
  sandboxSize?: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra';
}

export interface ProjectUpdateDefaultsResponse {
  /**
   * Project to make the organization default, or null to clear the default.
   * @minLength 1
   * @maxLength 255
   */
  projectId: string | null;
  /**
   * Deprecated and ignored. Projects always use automatic sizing.
   */
  sandboxSize?: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra';
}

export interface ProjectRetrieveDefaultsResponse {
  /**
   * Default workspace VM size for the organization.
   */
  sandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra';
  /**
   * Largest VM size the organization plan allows, or null when unlimited.
   */
  maxSandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
}

export interface ProjectListParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   * @minLength 1
   * @maxLength 255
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
   * Only projects configured as defaults for at least one VM size.
   */
  defaultOnly?: 'true';
  /**
   * Search project names.
   * @minLength 1
   * @maxLength 120
   */
  search?: string;
  /**
   * Projects shared with this team that the caller can read.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  teamId?: string;
}

export interface ProjectListResponse {
  hasBuiltSnapshot: boolean;
  items: Array<ProjectListResponse.Item>;
  /**
   * @minLength 1
   * @maxLength 255
   */
  nextCursor: string | null;
}

export namespace ProjectListResponse {
  export interface Item {
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * The member who created the project, if known.
     */
    createdBy: string | null;
    description: string | null;
    /**
     * @minLength 1
     * @maxLength 255
     */
    id: string;
    name: string;
    setupScript: string | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
    activeSnapshots: Array<Item.ActiveSnapshot>;
    /**
     * @minLength 1
     * @maxLength 255
     */
    hostDeviceId: string | null;
    resourceSettings: Item.UnionMember0 | Item.UnionMember1 | null;
    /**
     * @maxLength 20000
     */
    agentInstructions: string | null;
    codeRepositoryIds: Array<string> | null;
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
    defaultForSizes: Array<'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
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
    /**
     * True for the project created during onboarding until it is first edited
     */
    onboardingDefault: boolean;
    sizes: Array<'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
    warmPoolEnabled: boolean;
    warmPoolSchedule: Item.WarmPoolSchedule | null;
  }

  export namespace Item {
    export interface ActiveSnapshot {
      /**
       * @minLength 1
       * @maxLength 255
       */
      id: string;
      size: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra';
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      builtAt: string;
    }

    export interface UnionMember0 {
      automaticSizing: true;
      allocation?: UnionMember0.Allocation;
    }

    export namespace UnionMember0 {
      export interface Allocation {
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMinMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMaxMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        diskSizeGb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMin?: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMax?: number;
      }
    }

    export interface UnionMember1 {
      automaticSizing: false;
      allocation?: UnionMember1.Allocation;
    }

    export namespace UnionMember1 {
      export interface Allocation {
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMinMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMaxMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        diskSizeGb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMin?: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMax?: number;
      }
    }

    export interface WarmPoolSchedule {
      /**
       * @minLength 1
       * @maxLength 100
       */
      timezone: string;
      /**
       * @minItems 1
       * @maxItems 7
       */
      days: Array<number>;
      /**
       * @pattern ^([01]\d|2[0-3]):[0-5]\d$
       */
      startTime: string;
      /**
       * @pattern ^(?:([01]\d|2[0-3]):[0-5]\d|24:00)$
       */
      endTime: string;
    }
  }
}

export interface ProjectCreateParams {
  /**
   * Project display name.
   * @minLength 1
   * @maxLength 120
   */
  name: string;
  /**
   * Short project description, or null to clear it.
   * @maxLength 300
   */
  description?: string | null;
  /**
   * Setup script to run while building the environment, or null to clear it.
   * @maxLength 100000
   */
  setupScript?: string | null;
  /**
   * Repository IDs included in the project environment. On update, replaces the repository selection.
   */
  codeRepositoryIds?: Array<string> | null;
  /**
   * Instructions supplied to agents using this project, or null to clear them.
   * @maxLength 20000
   */
  agentInstructions?: string | null;
  /**
   * Run future sessions for this project on this device host instead of the Tembo VM fleet. Null uses Tembo VMs.
   * @minLength 1
   * @maxLength 255
   */
  hostDeviceId?: string | null;
  /**
   * Project display color.
   */
  color?:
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
  /**
   * Project display icon.
   */
  icon?:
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
  /**
   * Deprecated and ignored. Project builds always install dependencies.
   */
  includeDeps?: boolean;
  /**
   * Deprecated and ignored. Project builds always include skills.
   */
  includeSkills?: boolean;
  /**
   * Make this project the onboarding default for the organization.
   */
  onboardingDefault?: boolean;
  /**
   * Queue initial snapshot builds immediately when a build host is available. Defaults to false.
   */
  runNow?: boolean;
  /**
   * Recurring schedule for rebuilding the project environment.
   */
  schedule?: ProjectCreateParams.Schedule;
  /**
   * Deprecated and ignored. Projects always use automatic sizing.
   * @minItems 1
   */
  sizes?: Array<'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
  /**
   * Custom resource limits for automatic sizing. Omit to use the organization defaults.
   */
  resourceSettings?: ProjectCreateParams.UnionMember0 | ProjectCreateParams.UnionMember1;
}

export namespace ProjectCreateParams {
  export interface Schedule {
    /**
     * Cron expression for recurring project snapshot builds.
     * @minLength 1
     * @maxLength 120
     */
    cron: string;
    /**
     * Timezone for the cron schedule. Defaults to UTC.
     * @minLength 1
     * @maxLength 100
     */
    timezone?: string;
  }

  export interface UnionMember0 {
    automaticSizing: true;
    allocation?: UnionMember0.Allocation;
  }

  export namespace UnionMember0 {
    export interface Allocation {
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMinMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMaxMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      diskSizeGb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMin?: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMax?: number;
    }
  }

  export interface UnionMember1 {
    automaticSizing: false;
    allocation?: UnionMember1.Allocation;
  }

  export namespace UnionMember1 {
    export interface Allocation {
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMinMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMaxMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      diskSizeGb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMin?: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMax?: number;
    }
  }
}

export interface ProjectCreateResponse {
  jobIds: Array<string>;
  project: ProjectCreateResponse.Project;
}

export namespace ProjectCreateResponse {
  export interface Project {
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * The member who created the project, if known.
     */
    createdBy: string | null;
    description: string | null;
    /**
     * @minLength 1
     * @maxLength 255
     */
    id: string;
    name: string;
    setupScript: string | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
    activeSnapshots: Array<Project.ActiveSnapshot>;
    /**
     * @minLength 1
     * @maxLength 255
     */
    hostDeviceId: string | null;
    resourceSettings: Project.UnionMember0 | Project.UnionMember1 | null;
    /**
     * @maxLength 20000
     */
    agentInstructions: string | null;
    codeRepositoryIds: Array<string> | null;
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
    defaultForSizes: Array<'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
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
    /**
     * True for the project created during onboarding until it is first edited
     */
    onboardingDefault: boolean;
    sizes: Array<'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
    warmPoolEnabled: boolean;
    warmPoolSchedule: Project.WarmPoolSchedule | null;
  }

  export namespace Project {
    export interface ActiveSnapshot {
      /**
       * @minLength 1
       * @maxLength 255
       */
      id: string;
      size: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra';
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      builtAt: string;
    }

    export interface UnionMember0 {
      automaticSizing: true;
      allocation?: UnionMember0.Allocation;
    }

    export namespace UnionMember0 {
      export interface Allocation {
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMinMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMaxMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        diskSizeGb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMin?: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMax?: number;
      }
    }

    export interface UnionMember1 {
      automaticSizing: false;
      allocation?: UnionMember1.Allocation;
    }

    export namespace UnionMember1 {
      export interface Allocation {
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMinMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMaxMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        diskSizeGb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMin?: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMax?: number;
      }
    }

    export interface WarmPoolSchedule {
      /**
       * @minLength 1
       * @maxLength 100
       */
      timezone: string;
      /**
       * @minItems 1
       * @maxItems 7
       */
      days: Array<number>;
      /**
       * @pattern ^([01]\d|2[0-3]):[0-5]\d$
       */
      startTime: string;
      /**
       * @pattern ^(?:([01]\d|2[0-3]):[0-5]\d|24:00)$
       */
      endTime: string;
    }
  }
}

export interface ProjectRetrieveResponse {
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  /**
   * The member who created the project, if known.
   */
  createdBy: string | null;
  description: string | null;
  /**
   * @minLength 1
   * @maxLength 255
   */
  id: string;
  name: string;
  setupScript: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  activeSnapshots: Array<ProjectRetrieveResponse.ActiveSnapshot>;
  /**
   * @minLength 1
   * @maxLength 255
   */
  hostDeviceId: string | null;
  resourceSettings: ProjectRetrieveResponse.UnionMember0 | ProjectRetrieveResponse.UnionMember1 | null;
  /**
   * @maxLength 20000
   */
  agentInstructions: string | null;
  codeRepositoryIds: Array<string> | null;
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
  defaultForSizes: Array<'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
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
  /**
   * True for the project created during onboarding until it is first edited
   */
  onboardingDefault: boolean;
  sizes: Array<'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
  warmPoolEnabled: boolean;
  warmPoolSchedule: ProjectRetrieveResponse.WarmPoolSchedule | null;
}

export namespace ProjectRetrieveResponse {
  export interface ActiveSnapshot {
    /**
     * @minLength 1
     * @maxLength 255
     */
    id: string;
    size: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    builtAt: string;
  }

  export interface UnionMember0 {
    automaticSizing: true;
    allocation?: UnionMember0.Allocation;
  }

  export namespace UnionMember0 {
    export interface Allocation {
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMinMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMaxMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      diskSizeGb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMin?: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMax?: number;
    }
  }

  export interface UnionMember1 {
    automaticSizing: false;
    allocation?: UnionMember1.Allocation;
  }

  export namespace UnionMember1 {
    export interface Allocation {
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMinMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMaxMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      diskSizeGb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMin?: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMax?: number;
    }
  }

  export interface WarmPoolSchedule {
    /**
     * @minLength 1
     * @maxLength 100
     */
    timezone: string;
    /**
     * @minItems 1
     * @maxItems 7
     */
    days: Array<number>;
    /**
     * @pattern ^([01]\d|2[0-3]):[0-5]\d$
     */
    startTime: string;
    /**
     * @pattern ^(?:([01]\d|2[0-3]):[0-5]\d|24:00)$
     */
    endTime: string;
  }
}

export interface ProjectUpdateParams {
  /**
   * Short project description, or null to clear it.
   * @maxLength 300
   */
  description?: string | null;
  /**
   * Project display name.
   * @minLength 1
   * @maxLength 120
   */
  name?: string;
  /**
   * Setup script to run while building the environment, or null to clear it.
   * @maxLength 100000
   */
  setupScript?: string | null;
  /**
   * Repository IDs included in the project environment. On update, replaces the repository selection.
   */
  codeRepositoryIds?: Array<string> | null;
  /**
   * Instructions supplied to agents using this project, or null to clear them.
   * @maxLength 20000
   */
  agentInstructions?: string | null;
  /**
   * Run future sessions for this project on this device host instead of the Tembo VM fleet. Null uses Tembo VMs.
   * @minLength 1
   * @maxLength 255
   */
  hostDeviceId?: string | null;
  /**
   * Project display color.
   */
  color?:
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
  /**
   * Project display icon.
   */
  icon?:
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
  /**
   * Deprecated and ignored. Project builds always install dependencies.
   */
  includeDeps?: boolean;
  /**
   * Deprecated and ignored. Project builds always include skills.
   */
  includeSkills?: boolean;
  resourceSettings?: ProjectUpdateParams.UnionMember0 | ProjectUpdateParams.UnionMember1;
  /**
   * Make this project the organization default with any size, or remove its default with an empty array. Sizes are otherwise ignored.
   */
  defaultForSizes?: Array<'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
  /**
   * Replace the complete environment-variable map. Use createProjectEnvironmentVariables to add or replace individual keys instead.
   */
  environmentVariables?: Record<string, string>;
  /**
   * Change the project build schedule, including enabling or pausing it.
   * @minProperties 1
   */
  schedule?: ProjectUpdateParams.Schedule;
  /**
   * Deprecated and ignored. Projects always use automatic sizing.
   * @minItems 1
   */
  sizes?: Array<'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
  /**
   * Weekly availability for prewarmed VMs. Null means always on; days use 0=Sunday. Overnight windows end the following day.
   */
  warmPoolSchedule?: ProjectUpdateParams.WarmPoolSchedule | null;
  /**
   * Enable or disable prewarmed VMs for this project.
   */
  warmPoolEnabled?: boolean;
}

export namespace ProjectUpdateParams {
  export interface UnionMember0 {
    automaticSizing: true;
    allocation?: UnionMember0.Allocation;
  }

  export namespace UnionMember0 {
    export interface Allocation {
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMinMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMaxMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      diskSizeGb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMin?: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMax?: number;
    }
  }

  export interface UnionMember1 {
    automaticSizing: false;
    allocation?: UnionMember1.Allocation;
  }

  export namespace UnionMember1 {
    export interface Allocation {
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMinMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMaxMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      diskSizeGb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMin?: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMax?: number;
    }
  }

  export interface Schedule {
    /**
     * Replace the recurring project build cron expression.
     * @minLength 1
     * @maxLength 120
     */
    cron?: string;
    /**
     * Enable or pause scheduled project builds.
     */
    enabled?: boolean;
    /**
     * Timezone for the cron schedule, or null to clear it.
     * @minLength 1
     * @maxLength 100
     */
    timezone?: string | null;
  }

  export interface WarmPoolSchedule {
    /**
     * @minLength 1
     * @maxLength 100
     */
    timezone: string;
    /**
     * @minItems 1
     * @maxItems 7
     */
    days: Array<number>;
    /**
     * @pattern ^([01]\d|2[0-3]):[0-5]\d$
     */
    startTime: string;
    /**
     * @pattern ^(?:([01]\d|2[0-3]):[0-5]\d|24:00)$
     */
    endTime: string;
  }
}

export interface ProjectUpdateResponse {
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  createdAt: string;
  /**
   * The member who created the project, if known.
   */
  createdBy: string | null;
  description: string | null;
  /**
   * @minLength 1
   * @maxLength 255
   */
  id: string;
  name: string;
  setupScript: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  updatedAt: string;
  activeSnapshots: Array<ProjectUpdateResponse.ActiveSnapshot>;
  /**
   * @minLength 1
   * @maxLength 255
   */
  hostDeviceId: string | null;
  resourceSettings: ProjectUpdateResponse.UnionMember0 | ProjectUpdateResponse.UnionMember1 | null;
  /**
   * @maxLength 20000
   */
  agentInstructions: string | null;
  codeRepositoryIds: Array<string> | null;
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
  defaultForSizes: Array<'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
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
  /**
   * True for the project created during onboarding until it is first edited
   */
  onboardingDefault: boolean;
  sizes: Array<'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
  warmPoolEnabled: boolean;
  warmPoolSchedule: ProjectUpdateResponse.WarmPoolSchedule | null;
}

export namespace ProjectUpdateResponse {
  export interface ActiveSnapshot {
    /**
     * @minLength 1
     * @maxLength 255
     */
    id: string;
    size: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra';
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    builtAt: string;
  }

  export interface UnionMember0 {
    automaticSizing: true;
    allocation?: UnionMember0.Allocation;
  }

  export namespace UnionMember0 {
    export interface Allocation {
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMinMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMaxMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      diskSizeGb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMin?: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMax?: number;
    }
  }

  export interface UnionMember1 {
    automaticSizing: false;
    allocation?: UnionMember1.Allocation;
  }

  export namespace UnionMember1 {
    export interface Allocation {
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMinMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       * @multipleOf 1024
       */
      memoryMaxMb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      diskSizeGb: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMin?: number;
      /**
       * @maximum 9007199254740991
       * @exclusiveMinimum 0
       */
      cpuMax?: number;
    }
  }

  export interface WarmPoolSchedule {
    /**
     * @minLength 1
     * @maxLength 100
     */
    timezone: string;
    /**
     * @minItems 1
     * @maxItems 7
     */
    days: Array<number>;
    /**
     * @pattern ^([01]\d|2[0-3]):[0-5]\d$
     */
    startTime: string;
    /**
     * @pattern ^(?:([01]\d|2[0-3]):[0-5]\d|24:00)$
     */
    endTime: string;
  }
}

export interface ProjectDeleteResponse {
  deleted: true;
  /**
   * @minLength 1
   * @maxLength 255
   */
  id: string;
}

export interface ProjectDuplicateResponse {
  jobIds: Array<string>;
  project: ProjectDuplicateResponse.Project;
}

export namespace ProjectDuplicateResponse {
  export interface Project {
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * The member who created the project, if known.
     */
    createdBy: string | null;
    description: string | null;
    /**
     * @minLength 1
     * @maxLength 255
     */
    id: string;
    name: string;
    setupScript: string | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    updatedAt: string;
    activeSnapshots: Array<Project.ActiveSnapshot>;
    /**
     * @minLength 1
     * @maxLength 255
     */
    hostDeviceId: string | null;
    resourceSettings: Project.UnionMember0 | Project.UnionMember1 | null;
    /**
     * @maxLength 20000
     */
    agentInstructions: string | null;
    codeRepositoryIds: Array<string> | null;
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
    defaultForSizes: Array<'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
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
    /**
     * True for the project created during onboarding until it is first edited
     */
    onboardingDefault: boolean;
    sizes: Array<'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra'>;
    warmPoolEnabled: boolean;
    warmPoolSchedule: Project.WarmPoolSchedule | null;
  }

  export namespace Project {
    export interface ActiveSnapshot {
      /**
       * @minLength 1
       * @maxLength 255
       */
      id: string;
      size: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra';
      /**
       * @format date-time
       * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
       */
      builtAt: string;
    }

    export interface UnionMember0 {
      automaticSizing: true;
      allocation?: UnionMember0.Allocation;
    }

    export namespace UnionMember0 {
      export interface Allocation {
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMinMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMaxMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        diskSizeGb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMin?: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMax?: number;
      }
    }

    export interface UnionMember1 {
      automaticSizing: false;
      allocation?: UnionMember1.Allocation;
    }

    export namespace UnionMember1 {
      export interface Allocation {
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMinMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         * @multipleOf 1024
         */
        memoryMaxMb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        diskSizeGb: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMin?: number;
        /**
         * @maximum 9007199254740991
         * @exclusiveMinimum 0
         */
        cpuMax?: number;
      }
    }

    export interface WarmPoolSchedule {
      /**
       * @minLength 1
       * @maxLength 100
       */
      timezone: string;
      /**
       * @minItems 1
       * @maxItems 7
       */
      days: Array<number>;
      /**
       * @pattern ^([01]\d|2[0-3]):[0-5]\d$
       */
      startTime: string;
      /**
       * @pattern ^(?:([01]\d|2[0-3]):[0-5]\d|24:00)$
       */
      endTime: string;
    }
  }
}
Projects.EnvironmentVariables = EnvironmentVariables;
Projects.Snapshots = Snapshots;
Projects.Builds = Builds;
Projects.Schedules = Schedules;
Projects.Shares = Shares;

export declare namespace Projects {
  export {
    type ProjectUpdateDefaultsResponse as ProjectUpdateDefaultsResponse,
    type ProjectRetrieveDefaultsResponse as ProjectRetrieveDefaultsResponse,
    type ProjectListResponse as ProjectListResponse,
    type ProjectCreateResponse as ProjectCreateResponse,
    type ProjectRetrieveResponse as ProjectRetrieveResponse,
    type ProjectUpdateResponse as ProjectUpdateResponse,
    type ProjectDeleteResponse as ProjectDeleteResponse,
    type ProjectDuplicateResponse as ProjectDuplicateResponse,
    type ProjectUpdateDefaultsParams as ProjectUpdateDefaultsParams,
    type ProjectListParams as ProjectListParams,
    type ProjectCreateParams as ProjectCreateParams,
    type ProjectUpdateParams as ProjectUpdateParams,
  };

  export {
    EnvironmentVariables as EnvironmentVariables,
    type EnvironmentVariableListResponse as EnvironmentVariableListResponse,
    type EnvironmentVariableCreateResponse as EnvironmentVariableCreateResponse,
    type EnvironmentVariableDeleteResponse as EnvironmentVariableDeleteResponse,
    type EnvironmentVariableCreateParams as EnvironmentVariableCreateParams,
    type EnvironmentVariableDeleteParams as EnvironmentVariableDeleteParams,
  };

  export {
    Snapshots as Snapshots,
    type SnapshotListResponse as SnapshotListResponse,
    type SnapshotRetrieveResponse as SnapshotRetrieveResponse,
    type SnapshotUpdateResponse as SnapshotUpdateResponse,
    type SnapshotDeleteResponse as SnapshotDeleteResponse,
    type SnapshotListParams as SnapshotListParams,
    type SnapshotRetrieveParams as SnapshotRetrieveParams,
    type SnapshotUpdateParams as SnapshotUpdateParams,
    type SnapshotDeleteParams as SnapshotDeleteParams,
  };

  export {
    Builds as Builds,
    type BuildListResponse as BuildListResponse,
    type BuildCreateResponse as BuildCreateResponse,
    type BuildRetrieveResponse as BuildRetrieveResponse,
    type BuildCancelResponse as BuildCancelResponse,
    type BuildListParams as BuildListParams,
    type BuildCreateParams as BuildCreateParams,
    type BuildRetrieveParams as BuildRetrieveParams,
    type BuildCancelParams as BuildCancelParams,
  };

  export {
    Schedules as Schedules,
    type ScheduleListResponse as ScheduleListResponse,
    type ScheduleCreateResponse as ScheduleCreateResponse,
    type ScheduleRetrieveResponse as ScheduleRetrieveResponse,
    type ScheduleUpdateResponse as ScheduleUpdateResponse,
    type ScheduleDeleteResponse as ScheduleDeleteResponse,
    type ScheduleListParams as ScheduleListParams,
    type ScheduleCreateParams as ScheduleCreateParams,
    type ScheduleRetrieveParams as ScheduleRetrieveParams,
    type ScheduleUpdateParams as ScheduleUpdateParams,
    type ScheduleDeleteParams as ScheduleDeleteParams,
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
