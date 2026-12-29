// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';
import type * as MessagesAPI from '../messages';
import type * as TemplatesAPI from './templates';
import * as TemplatesAPI2 from './templates';
import {
  Templates,
  type TriggerFilters,
  type AtlassianIssueAddedToBoardFilters,
  type AtlassianIssueAssignedToUserFilters,
  type AtlassianIssueCreatedFilters,
  type AtlassianIssueLabelAddedFilters,
  type AtlassianIssueStatusChangedFilters,
  type AtlassianIssueUpdatedFilters,
  type BitbucketPullRequestOpenedFilters,
  type GithubCreateFilters,
  type GithubIssueClosedFilters,
  type GithubIssueCommentCreatedFilters,
  type GithubIssueOpenedFilters,
  type GithubPullRequestClosedFilters,
  type GithubPullRequestMergedFilters,
  type GithubPullRequestOpenedFilters,
  type GithubPullRequestReadyForReviewFilters,
  type GithubPullRequestSynchronizeFilters,
  type GithubTemboPullRequestOpenedFilters,
  type GithubWorkflowRunFailedFilters,
  type GitlabBotMergeRequestCommentFilters,
  type GitlabIssueClosedFilters,
  type GitlabIssueOpenedFilters,
  type GitlabMergeRequestClosedFilters,
  type GitlabMergeRequestMergedFilters,
  type GitlabMergeRequestOpenedFilters,
  type GitlabMergeRequestReadyForReviewFilters,
  type GitlabMergeRequestUpdatedFilters,
  type GitlabPipelineFailedFilters,
  type GitlabRefCreatedFilters,
  type LinearIssueCreateFilters,
  type LinearIssueLabelAddedFilters,
  type LinearIssueStatusChangedFilters,
  type LinearIssueUpdatedFilters,
  type SentryIssueCreatedFilters,
  type SlackMessageReactionAddedFilters,
  type SlackMessageSentInChannelFilters,
  type EmptyTriggerFilters,
  type GithubCheckSuiteCompletedFilters,
  type GithubStatusFilters,
  type GithubPushFilters,
  type GithubScanningAlertAssignedFilters,
  type TemplateListResponse,
  type TemplateRetrieveResponse,
  type TemplateListParams,
} from './templates';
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
import * as TriggersAPI from './triggers';
import {
  Triggers,
  type TriggerListResponse,
  type TriggerCreateResponse,
  type TriggerRetrieveResponse,
  type TriggerUpdateResponse,
  type TriggerDeleteResponse,
  type TriggerListParams,
  type TriggerCreateParams,
  type TriggerRetrieveParams,
  type TriggerUpdateParams,
  type TriggerDeleteParams,
} from './triggers';
import * as RunsAPI from './runs';
import {
  Runs,
  type RunListResponse,
  type RunCreateResponse,
  type RunRetrieveResponse,
  type RunListParams,
  type RunCreateParams,
  type RunRetrieveParams,
} from './runs';
import * as ContentRevisionsAPI from './content-revisions';
import {
  ContentRevisions,
  type ContentRevisionListResponse,
  type ContentRevisionRetrieveResponse,
  type ContentRevisionRestoreResponse,
  type ContentRevisionListParams,
  type ContentRevisionRetrieveParams,
  type ContentRevisionRestoreParams,
} from './content-revisions';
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

export class Automations extends APIResource {
  templates: TemplatesAPI2.Templates = new TemplatesAPI2.Templates(this._client);
  schedules: SchedulesAPI.Schedules = new SchedulesAPI.Schedules(this._client);
  triggers: TriggersAPI.Triggers = new TriggersAPI.Triggers(this._client);
  runs: RunsAPI.Runs = new RunsAPI.Runs(this._client);
  contentRevisions: ContentRevisionsAPI.ContentRevisions = new ContentRevisionsAPI.ContentRevisions(
    this._client,
  );
  shares: SharesAPI.Shares = new SharesAPI.Shares(this._client);

  /**
   * List automations available in your organization, with optional search, status, integration, and author filters.
   *
   * @param {AutomationListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<AutomationListResponse>} List automations
   *
   * @example
   * ```ts
   * const automation = await client.automations.list({
   *   limit: 50,
   * });
   * ```
   */
  list(
    query: AutomationListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AutomationListResponse> {
    return this._client.get('/v1/automations', { query, ...options });
  }

  /**
   * Create an automation from instructions, a template, or another automation. sourceAgentId cannot be combined with other fields. Template creation accepts only templateName, name, and triggers; creation from scratch requires name.
   *
   * @param {AutomationCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<AutomationCreateResponse>} Create an automation
   *
   * @example
   * ```ts
   * const automation = await client.automations.create({});
   * ```
   */
  create(body: AutomationCreateParams, options?: RequestOptions): APIPromise<AutomationCreateResponse> {
    return this._client.post('/v1/automations', { body, ...options });
  }

  /**
   * Retrieve an automation and its configuration, repository associations, and run summary.
   *
   * @param {string} agentID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<AutomationRetrieveResponse>} Retrieve an automation
   *
   * @example
   * ```ts
   * const automation = await client.automations.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieve(agentID: string, options?: RequestOptions): APIPromise<AutomationRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/automations/${agentID}`, options);
  }

  /**
   * Update automation instructions, model, workspace, repositories, or persistent state; enable or pause the automation; archive or restore it. enabled and archived also control its schedules and triggers. Supply expectedUpdatedAt to reject concurrent changes.
   *
   * @param {string} agentID
   * @param {AutomationUpdateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<AutomationUpdateResponse>} Update an automation
   *
   * @example
   * ```ts
   * const automation = await client.automations.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {});
   * ```
   */
  update(
    agentID: string,
    body: AutomationUpdateParams,
    options?: RequestOptions,
  ): APIPromise<AutomationUpdateResponse> {
    return this._client.patch(__scalarPath`/v1/automations/${agentID}`, { body, ...options });
  }

  /**
   * Archive an automation and disable its scheduled and triggered jobs without permanently deleting it. Restore with updateAutomation and archived=false.
   *
   * @param {string} agentID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<AutomationDeleteResponse>} Delete an automation
   *
   * @example
   * ```ts
   * const automation = await client.automations.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  delete(agentID: string, options?: RequestOptions): APIPromise<AutomationDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/automations/${agentID}`, options);
  }
}

/**
 * Execution settings for the selected agent runtime, including provider-specific options.
 */
export type AgentOptionsInput = AgentOptionsInput.UnionMember0 | Record<string, unknown>;

export namespace AgentOptionsInput {
  export interface UnionMember0 {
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
    goal?: UnionMember0.Goal;
    /**
     * Whether the agent orchestrates multi-agent workflows for every task when supported by the selected runtime and model.
     */
    ultracode?: boolean;
    [k: string]: unknown;
  }

  export namespace UnionMember0 {
    export interface Goal {
      enabled?: boolean;
      /**
       * @maxLength 100000
       */
      objective?: string;
    }
  }
}

/**
 * User-defined state keyed by name. Values may be any JSON value, including nested objects and arrays. No application-specific keys are required.
 */
export type AutomationState = Record<string, unknown>;

export interface AutomationListParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   * @maxLength 2000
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
   * Only automations shared with this team that the caller can reach.
   * @minLength 1
   */
  teamId?: string;
  /**
   * Filter by automation IDs, supplied as a comma-separated list.
   * @maxLength 10000
   */
  ids?: string;
  /**
   * Search automation names.
   * @minLength 1
   * @maxLength 200
   */
  search?: string;
  /**
   * true lists archived automations; false or omitted lists unarchived automations. Use this to find automations to restore.
   */
  archived?: boolean;
  /**
   * Sort automations by latest run or run count.
   */
  sort?: 'latestRun' | 'runCount';
  /**
   * Filter by enabled (running) or paused status, supplied as a comma-separated list; this is not individual run execution status.
   * @maxLength 10000
   */
  status?: string;
  /**
   * Filter by integration provider types, supplied as a comma-separated list.
   * @maxLength 10000
   */
  integration?: string;
  /**
   * Filter by creator user IDs, supplied as a comma-separated list.
   * @maxLength 10000
   */
  author?: string;
}

export interface AutomationListResponse {
  items: Array<AutomationListResponse.Item>;
  nextCursor: string | null;
  filterOptions: AutomationListResponse.FilterOptions;
}

export namespace AutomationListResponse {
  export interface Item {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    /**
     * @minLength 1
     * @maxLength 255
     */
    organizationId: string | null;
    organizationName: string | null;
    createdBy: string | null;
    name: string;
    /**
     * Instructions for the automation as a rich-text document. Mentions can reference integrations used by the automation.
     */
    instructions: MessagesAPI.TipTapDocument | null;
    /**
     * Runtime and model selection key; not the ID of an automation resource.
     */
    agent: string | null;
    /**
     * Selected MCP server identifiers, including built-in server keys.
     * @maxItems 100
     */
    mcpServers: Array<string>;
    artifactType: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    createdAt: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    archivedAt: string | null;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    enabledAt: string | null;
    lastRun: Item.LastRun | null;
    /**
     * @minimum 0
     * @maximum 9007199254740991
     */
    scheduleCount: number;
    /**
     * @minimum 0
     * @maximum 9007199254740991
     */
    triggerCount: number;
    hasPausedSchedule: boolean;
    hasPausedTrigger: boolean;
    integrationIds: Array<string>;
    integrationTypes: Array<string>;
    /**
     * @minimum 0
     * @maximum 9007199254740991
     */
    codeRepositoryCount: number;
  }

  export namespace Item {
    export interface LastRun {
      /**
       * @format uuid
       * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
       */
      id: string;
      sessionId: string | null;
      status: string;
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
       * Measured duration of the automation run in milliseconds.
       * @minimum -2147483648
       * @maximum 2147483647
       */
      durationMs: number;
      errorMessage: string | null;
    }
  }

  export interface FilterOptions {
    hasAgents: boolean;
    integrationTypes: Array<string>;
  }
}

export interface AutomationCreateParams {
  /**
   * Automation display name. Required when creating from scratch.
   * @minLength 1
   * @maxLength 200
   */
  name?: string;
  /**
   * Instructions for the automation as a rich-text document. Mentions can reference integrations used by the automation.
   */
  instructions?: MessagesAPI.TipTapDocument;
  /**
   * MCP server or connection IDs available to automation runs.
   * @maxItems 100
   */
  mcpServers?: Array<string>;
  /**
   * Coding agent and model key used for runs. Omit to use the default.
   * @minLength 1
   * @maxLength 200
   */
  agent?: string;
  /**
   * Automation-specific runtime options, such as reasoning effort.
   */
  agentOptions?: AgentOptionsInput;
  /**
   * Where runs get inference: personal (the subscription of the member a run acts for), organization (the organization subscription), api_key (organization API keys), or tembo_inference (Tembo managed inference). Null tries each in that order.
   */
  inferenceSource?: 'personal' | 'organization' | 'api_key' | 'tembo_inference' | null;
  /**
   * Workspace VM size used for automation runs.
   */
  sandboxSize?: 'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  /**
   * Project environment used for automation runs.
   */
  projectId?: string | 'tembo' | null;
  /**
   * Artifact type produced by this automation.
   */
  artifactType?: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
  /**
   * Repository IDs available to automation runs.
   * @maxItems 250
   */
  repositoryIds?: Array<string>;
  /**
   * Integration events that automatically start automation runs.
   * @maxItems 50
   */
  triggers?: Array<AutomationCreateParams.Trigger>;
  /**
   * Recurring cron schedules that automatically start automation runs.
   * @maxItems 50
   */
  schedules?: Array<AutomationCreateParams.Schedule>;
  /**
   * Create from a template discovered with listAutomationTemplates. Only name and triggers may also be supplied.
   */
  templateName?:
    | 'addTestCoverage'
    | 'addTestCoverageFromJira'
    | 'autoAgentsMdMaintainer'
    | 'autoDocsMaintainer'
    | 'publicApiReleaseMaintainer'
    | 'commitOfTheDay'
    | 'customerHealthMonitoringAgent'
    | 'deadCodeCleanup'
    | 'dependencySweepAgent'
    | 'autoFixCi'
    | 'autoFixSentryError'
    | 'dailySlackChangelog'
    | 'duplicateTicketDetector'
    | 'fixBugsReportedInSlack'
    | 'enrichGithubIssue'
    | 'enrichJiraIssue'
    | 'enrichLinearIssue'
    | 'hubspotCallTaskCoach'
    | 'hubspotEmailTaskDrafter'
    | 'hubspotTicketToLinearBug'
    | 'prDescription'
    | 'prReview'
    | 'pagePerformanceReport'
    | 'prioritizeSentry'
    | 'productFaqAgent'
    | 'productFinanceAgent'
    | 'queryPerformanceReport'
    | 'securityFixFromJira'
    | 'securityScan'
    | 'skillProgressionMap'
    | 'slackChannelListener'
    | 'slopCop'
    | 'testAudit'
    | 'staleCodeComments'
    | 'stalePullRequestNotifier'
    | 'summarizeChangesDaily'
    | 'triageNewJiraBug';
  /**
   * Duplicate an existing automation. Must be the only field; cannot be combined with templateName or overrides.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  sourceAgentId?: string;
}

export namespace AutomationCreateParams {
  export interface Trigger {
    /**
     * Integration event name. Use listIntegrationTriggers to discover supported triggers.
     * @minLength 1
     * @maxLength 200
     */
    name: string;
    /**
     * Provider type for the trigger, such as github or slack.
     * @minLength 1
     * @maxLength 100
     */
    integrationType?: string;
    /**
     * Connected integration that supplies trigger events.
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    integrationId?: string;
    /**
     * Event-specific trigger filters. Use retrieveIntegrationTrigger and listIntegrationTriggerFilterOptions to discover supported fields and values.
     */
    filters?: TemplatesAPI.TriggerFilters;
  }

  export interface Schedule {
    /**
     * Cron expression for recurring automation runs. Automation enabled and archived state controls whether the schedule runs.
     * @minLength 1
     * @maxLength 500
     */
    cron: string;
  }
}

export interface AutomationCreateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  name: string;
  key: string | null;
  sandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  projectId: string | null;
  templateId: string | null;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  contentVersion: number;
  script: string | null;
  artifactType: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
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
  archivedAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  enabledAt: string | null;
  /**
   * @minLength 1
   * @maxLength 255
   */
  organizationId: string | null;
  organizationName: string | null;
  createdBy: string | null;
  /**
   * Instructions for the automation as a rich-text document. Mentions can reference integrations used by the automation.
   */
  instructions: MessagesAPI.TipTapDocument | null;
  /**
   * Runtime and model selection key; not the ID of an automation resource.
   */
  agent: string | null;
  /**
   * Execution settings for the selected agent runtime, including provider-specific options.
   */
  agentOptions: AgentOptionsInput;
  /**
   * Where runs get inference: personal (the subscription of the member a run acts for), organization (the organization subscription), api_key (organization API keys), or tembo_inference (Tembo managed inference). Null tries each in that order.
   */
  inferenceSource: 'personal' | 'organization' | 'api_key' | 'tembo_inference' | null;
  /**
   * Selected MCP server identifiers, including built-in server keys.
   * @maxItems 100
   */
  mcpServers: Array<string>;
  /**
   * User-defined state keyed by name. Values may be any JSON value, including nested objects and arrays. No application-specific keys are required.
   */
  userState: AutomationState | null;
  /**
   * @maxItems 250
   */
  codeRepositories: Array<AutomationCreateResponse.CodeRepository>;
  lastRun: AutomationCreateResponse.LastRun | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  scheduleCount: number;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  triggerCount: number;
  hasPausedSchedule: boolean;
  hasPausedTrigger: boolean;
  integrationIds: Array<string>;
  integrationTypes: Array<string>;
}

export namespace AutomationCreateResponse {
  export interface CodeRepository {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    owner: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    integrationId: string;
    integrationType: string;
  }

  export interface LastRun {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    sessionId: string | null;
    status: string;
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
     * Measured duration of the automation run in milliseconds.
     * @minimum -2147483648
     * @maximum 2147483647
     */
    durationMs: number;
    errorMessage: string | null;
  }
}

export interface AutomationRetrieveResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  name: string;
  key: string | null;
  sandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  projectId: string | null;
  templateId: string | null;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  contentVersion: number;
  script: string | null;
  artifactType: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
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
  archivedAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  enabledAt: string | null;
  /**
   * @minLength 1
   * @maxLength 255
   */
  organizationId: string | null;
  organizationName: string | null;
  createdBy: string | null;
  /**
   * Instructions for the automation as a rich-text document. Mentions can reference integrations used by the automation.
   */
  instructions: MessagesAPI.TipTapDocument | null;
  /**
   * Runtime and model selection key; not the ID of an automation resource.
   */
  agent: string | null;
  /**
   * Execution settings for the selected agent runtime, including provider-specific options.
   */
  agentOptions: AgentOptionsInput;
  /**
   * Where runs get inference: personal (the subscription of the member a run acts for), organization (the organization subscription), api_key (organization API keys), or tembo_inference (Tembo managed inference). Null tries each in that order.
   */
  inferenceSource: 'personal' | 'organization' | 'api_key' | 'tembo_inference' | null;
  /**
   * Selected MCP server identifiers, including built-in server keys.
   * @maxItems 100
   */
  mcpServers: Array<string>;
  /**
   * User-defined state keyed by name. Values may be any JSON value, including nested objects and arrays. No application-specific keys are required.
   */
  userState: AutomationState | null;
  /**
   * @maxItems 250
   */
  codeRepositories: Array<AutomationRetrieveResponse.CodeRepository>;
  lastRun: AutomationRetrieveResponse.LastRun | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  scheduleCount: number;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  triggerCount: number;
  hasPausedSchedule: boolean;
  hasPausedTrigger: boolean;
  integrationIds: Array<string>;
  integrationTypes: Array<string>;
}

export namespace AutomationRetrieveResponse {
  export interface CodeRepository {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    owner: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    integrationId: string;
    integrationType: string;
  }

  export interface LastRun {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    sessionId: string | null;
    status: string;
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
     * Measured duration of the automation run in milliseconds.
     * @minimum -2147483648
     * @maximum 2147483647
     */
    durationMs: number;
    errorMessage: string | null;
  }
}

export interface AutomationUpdateParams {
  /**
   * Value of updatedAt from the last retrieved automation. A concurrent change causes a conflict instead of overwriting newer changes.
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  expectedUpdatedAt?: string;
  /**
   * Rename the automation.
   * @minLength 1
   * @maxLength 200
   */
  name?: string;
  /**
   * Change the automation lookup key, or null to clear it.
   * @minLength 1
   * @maxLength 200
   */
  key?: string | null;
  /**
   * Replace the automation instruction document, or null to clear it.
   */
  instructions?: MessagesAPI.TipTapDocument | null;
  /**
   * Replace the MCP server or connection IDs. An empty array clears the selection.
   * @maxItems 100
   */
  mcpServers?: Array<string>;
  /**
   * Change the coding agent and model key. Null clears the override.
   * @minLength 1
   * @maxLength 200
   */
  agent?: string | null;
  /**
   * Change agent-specific runtime options, such as reasoning effort.
   */
  agentOptions?: AgentOptionsInput;
  /**
   * Where runs get inference: personal (the subscription of the member a run acts for), organization (the organization subscription), api_key (organization API keys), or tembo_inference (Tembo managed inference). Null tries each in that order.
   */
  inferenceSource?: 'personal' | 'organization' | 'api_key' | 'tembo_inference' | null;
  /**
   * Replace the user-managed persistent automation state.
   */
  userState?: AutomationState;
  /**
   * Change the workspace VM size. Null clears the override.
   */
  sandboxSize?: 'nano' | 'micro' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  /**
   * Change the project environment for runs. Null clears the override.
   */
  projectId?: string | 'tembo' | null;
  /**
   * Change the associated automation template identifier, or null to clear it.
   * @maxLength 200
   */
  templateId?: string | null;
  /**
   * Replace the automation script, or null to clear it.
   * @maxLength 100000
   */
  script?: string | null;
  /**
   * Change the artifact type produced by the automation, or null to clear it.
   */
  artifactType?: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
  /**
   * Replace repository associations. An empty array removes all associations.
   * @maxItems 250
   */
  repositoryIds?: Array<string>;
  /**
   * Enable or pause the automation and its schedules and triggers. Archived automations remain paused until restored.
   */
  enabled?: boolean;
  /**
   * Archive with true or restore with false. Archiving disables schedules and triggers; restoring follows the automation enabled state.
   */
  archived?: boolean;
}

export interface AutomationUpdateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  name: string;
  key: string | null;
  sandboxSize: 'nano' | 'micro' | 'small' | 'medium' | 'large' | 'xl' | 'xxl' | 'ultra' | null;
  projectId: string | null;
  templateId: string | null;
  /**
   * @minimum -2147483648
   * @maximum 2147483647
   */
  contentVersion: number;
  script: string | null;
  artifactType: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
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
  archivedAt: string | null;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  enabledAt: string | null;
  /**
   * @minLength 1
   * @maxLength 255
   */
  organizationId: string | null;
  organizationName: string | null;
  createdBy: string | null;
  /**
   * Instructions for the automation as a rich-text document. Mentions can reference integrations used by the automation.
   */
  instructions: MessagesAPI.TipTapDocument | null;
  /**
   * Runtime and model selection key; not the ID of an automation resource.
   */
  agent: string | null;
  /**
   * Execution settings for the selected agent runtime, including provider-specific options.
   */
  agentOptions: AgentOptionsInput;
  /**
   * Where runs get inference: personal (the subscription of the member a run acts for), organization (the organization subscription), api_key (organization API keys), or tembo_inference (Tembo managed inference). Null tries each in that order.
   */
  inferenceSource: 'personal' | 'organization' | 'api_key' | 'tembo_inference' | null;
  /**
   * Selected MCP server identifiers, including built-in server keys.
   * @maxItems 100
   */
  mcpServers: Array<string>;
  /**
   * User-defined state keyed by name. Values may be any JSON value, including nested objects and arrays. No application-specific keys are required.
   */
  userState: AutomationState | null;
  /**
   * @maxItems 250
   */
  codeRepositories: Array<AutomationUpdateResponse.CodeRepository>;
  lastRun: AutomationUpdateResponse.LastRun | null;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  scheduleCount: number;
  /**
   * @minimum 0
   * @maximum 9007199254740991
   */
  triggerCount: number;
  hasPausedSchedule: boolean;
  hasPausedTrigger: boolean;
  integrationIds: Array<string>;
  integrationTypes: Array<string>;
}

export namespace AutomationUpdateResponse {
  export interface CodeRepository {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    name: string;
    owner: string | null;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    integrationId: string;
    integrationType: string;
  }

  export interface LastRun {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    sessionId: string | null;
    status: string;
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
     * Measured duration of the automation run in milliseconds.
     * @minimum -2147483648
     * @maximum 2147483647
     */
    durationMs: number;
    errorMessage: string | null;
  }
}

export interface AutomationDeleteResponse {
  deleted: true;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
}
Automations.Templates = Templates;
Automations.Schedules = Schedules;
Automations.Triggers = Triggers;
Automations.Runs = Runs;
Automations.ContentRevisions = ContentRevisions;
Automations.Shares = Shares;

export declare namespace Automations {
  export {
    type AgentOptionsInput as AgentOptionsInput,
    type AutomationState as AutomationState,
    type AutomationListResponse as AutomationListResponse,
    type AutomationCreateResponse as AutomationCreateResponse,
    type AutomationRetrieveResponse as AutomationRetrieveResponse,
    type AutomationUpdateResponse as AutomationUpdateResponse,
    type AutomationDeleteResponse as AutomationDeleteResponse,
    type AutomationListParams as AutomationListParams,
    type AutomationCreateParams as AutomationCreateParams,
    type AutomationUpdateParams as AutomationUpdateParams,
  };

  export {
    Templates as Templates,
    type TriggerFilters as TriggerFilters,
    type AtlassianIssueAddedToBoardFilters as AtlassianIssueAddedToBoardFilters,
    type AtlassianIssueAssignedToUserFilters as AtlassianIssueAssignedToUserFilters,
    type AtlassianIssueCreatedFilters as AtlassianIssueCreatedFilters,
    type AtlassianIssueLabelAddedFilters as AtlassianIssueLabelAddedFilters,
    type AtlassianIssueStatusChangedFilters as AtlassianIssueStatusChangedFilters,
    type AtlassianIssueUpdatedFilters as AtlassianIssueUpdatedFilters,
    type BitbucketPullRequestOpenedFilters as BitbucketPullRequestOpenedFilters,
    type GithubCreateFilters as GithubCreateFilters,
    type GithubIssueClosedFilters as GithubIssueClosedFilters,
    type GithubIssueCommentCreatedFilters as GithubIssueCommentCreatedFilters,
    type GithubIssueOpenedFilters as GithubIssueOpenedFilters,
    type GithubPullRequestClosedFilters as GithubPullRequestClosedFilters,
    type GithubPullRequestMergedFilters as GithubPullRequestMergedFilters,
    type GithubPullRequestOpenedFilters as GithubPullRequestOpenedFilters,
    type GithubPullRequestReadyForReviewFilters as GithubPullRequestReadyForReviewFilters,
    type GithubPullRequestSynchronizeFilters as GithubPullRequestSynchronizeFilters,
    type GithubTemboPullRequestOpenedFilters as GithubTemboPullRequestOpenedFilters,
    type GithubWorkflowRunFailedFilters as GithubWorkflowRunFailedFilters,
    type GitlabBotMergeRequestCommentFilters as GitlabBotMergeRequestCommentFilters,
    type GitlabIssueClosedFilters as GitlabIssueClosedFilters,
    type GitlabIssueOpenedFilters as GitlabIssueOpenedFilters,
    type GitlabMergeRequestClosedFilters as GitlabMergeRequestClosedFilters,
    type GitlabMergeRequestMergedFilters as GitlabMergeRequestMergedFilters,
    type GitlabMergeRequestOpenedFilters as GitlabMergeRequestOpenedFilters,
    type GitlabMergeRequestReadyForReviewFilters as GitlabMergeRequestReadyForReviewFilters,
    type GitlabMergeRequestUpdatedFilters as GitlabMergeRequestUpdatedFilters,
    type GitlabPipelineFailedFilters as GitlabPipelineFailedFilters,
    type GitlabRefCreatedFilters as GitlabRefCreatedFilters,
    type LinearIssueCreateFilters as LinearIssueCreateFilters,
    type LinearIssueLabelAddedFilters as LinearIssueLabelAddedFilters,
    type LinearIssueStatusChangedFilters as LinearIssueStatusChangedFilters,
    type LinearIssueUpdatedFilters as LinearIssueUpdatedFilters,
    type SentryIssueCreatedFilters as SentryIssueCreatedFilters,
    type SlackMessageReactionAddedFilters as SlackMessageReactionAddedFilters,
    type SlackMessageSentInChannelFilters as SlackMessageSentInChannelFilters,
    type EmptyTriggerFilters as EmptyTriggerFilters,
    type GithubCheckSuiteCompletedFilters as GithubCheckSuiteCompletedFilters,
    type GithubStatusFilters as GithubStatusFilters,
    type GithubPushFilters as GithubPushFilters,
    type GithubScanningAlertAssignedFilters as GithubScanningAlertAssignedFilters,
    type TemplateListResponse as TemplateListResponse,
    type TemplateRetrieveResponse as TemplateRetrieveResponse,
    type TemplateListParams as TemplateListParams,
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
    Triggers as Triggers,
    type TriggerListResponse as TriggerListResponse,
    type TriggerCreateResponse as TriggerCreateResponse,
    type TriggerRetrieveResponse as TriggerRetrieveResponse,
    type TriggerUpdateResponse as TriggerUpdateResponse,
    type TriggerDeleteResponse as TriggerDeleteResponse,
    type TriggerListParams as TriggerListParams,
    type TriggerCreateParams as TriggerCreateParams,
    type TriggerRetrieveParams as TriggerRetrieveParams,
    type TriggerUpdateParams as TriggerUpdateParams,
    type TriggerDeleteParams as TriggerDeleteParams,
  };

  export {
    Runs as Runs,
    type RunListResponse as RunListResponse,
    type RunCreateResponse as RunCreateResponse,
    type RunRetrieveResponse as RunRetrieveResponse,
    type RunListParams as RunListParams,
    type RunCreateParams as RunCreateParams,
    type RunRetrieveParams as RunRetrieveParams,
  };

  export {
    ContentRevisions as ContentRevisions,
    type ContentRevisionListResponse as ContentRevisionListResponse,
    type ContentRevisionRetrieveResponse as ContentRevisionRetrieveResponse,
    type ContentRevisionRestoreResponse as ContentRevisionRestoreResponse,
    type ContentRevisionListParams as ContentRevisionListParams,
    type ContentRevisionRetrieveParams as ContentRevisionRetrieveParams,
    type ContentRevisionRestoreParams as ContentRevisionRestoreParams,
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
