// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';
import type * as TemplatesAPI from './templates';

export class Triggers extends APIResource {
  /**
   * List the integration events configured to start runs of an automation.
   *
   * @param {string} agentID
   * @param {TriggerListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TriggerListResponse>} List automation triggers
   *
   * @example
   * ```ts
   * const trigger = await client.automations.triggers.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   limit: 50,
   * });
   * ```
   */
  list(
    agentID: string,
    query: TriggerListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TriggerListResponse> {
    return this._client.get(__scalarPath`/v1/automations/${agentID}/triggers`, { query, ...options });
  }

  /**
   * Configure an integration event to start automation runs. Available filters depend on the integration and event name.
   *
   * @param {string} agentID
   * @param {TriggerCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TriggerCreateResponse>} Create an automation trigger
   *
   * @example
   * ```ts
   * const trigger = await client.automations.triggers.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   name: 'x',
   * });
   * ```
   */
  create(
    agentID: string,
    body: TriggerCreateParams,
    options?: RequestOptions,
  ): APIPromise<TriggerCreateResponse> {
    return this._client.post(__scalarPath`/v1/automations/${agentID}/triggers`, { body, ...options });
  }

  /**
   * Retrieve an automation trigger and its integration event filters.
   *
   * @param {string} triggerID
   * @param {TriggerRetrieveParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TriggerRetrieveResponse>} Retrieve an automation trigger
   *
   * @example
   * ```ts
   * const trigger = await client.automations.triggers.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  retrieve(
    triggerID: string,
    params: TriggerRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<TriggerRetrieveResponse> {
    const { agentId } = params;
    return this._client.get(__scalarPath`/v1/automations/${agentId}/triggers/${triggerID}`, options);
  }

  /**
   * Change an automation trigger event, integration, or filters. Use updateAutomation with enabled to enable or pause the automation and its triggers.
   *
   * @param {string} triggerID
   * @param {TriggerUpdateParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TriggerUpdateResponse>} Update an automation trigger
   *
   * @example
   * ```ts
   * const trigger = await client.automations.triggers.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   *   name: 'x',
   * });
   * ```
   */
  update(
    triggerID: string,
    params: TriggerUpdateParams,
    options?: RequestOptions,
  ): APIPromise<TriggerUpdateResponse> {
    const { agentId, ...body } = params;
    return this._client.patch(__scalarPath`/v1/automations/${agentId}/triggers/${triggerID}`, {
      body,
      ...options,
    });
  }

  /**
   * Delete an integration event trigger for an automation.
   *
   * @param {string} triggerID
   * @param {TriggerDeleteParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TriggerDeleteResponse>} Delete an automation trigger
   *
   * @example
   * ```ts
   * const trigger = await client.automations.triggers.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
   * });
   * ```
   */
  delete(
    triggerID: string,
    params: TriggerDeleteParams,
    options?: RequestOptions,
  ): APIPromise<TriggerDeleteResponse> {
    const { agentId } = params;
    return this._client.delete(__scalarPath`/v1/automations/${agentId}/triggers/${triggerID}`, options);
  }
}

export interface TriggerListParams {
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

export interface TriggerListResponse {
  items: Array<TriggerListResponse.Item>;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  nextCursor: string | null;
}

export namespace TriggerListResponse {
  export interface Item {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    triggerName: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    enabledAt: string | null;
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
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    agentId: string;
    /**
     * @minLength 1
     * @maxLength 200
     */
    triggerDisplayName: string;
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    integrationId: string | null;
    integrationType: string | null;
    /**
     * Conditions that determine whether the selected integration event starts the agent. Available fields depend on the integration and event type.
     */
    filters:
      | TemplatesAPI.AtlassianIssueAddedToBoardFilters
      | TemplatesAPI.AtlassianIssueAssignedToUserFilters
      | Item.AtlassianIssueCommentCreatedFilters
      | TemplatesAPI.AtlassianIssueCreatedFilters
      | TemplatesAPI.AtlassianIssueLabelAddedFilters
      | TemplatesAPI.AtlassianIssueStatusChangedFilters
      | TemplatesAPI.AtlassianIssueUpdatedFilters
      | TemplatesAPI.BitbucketPullRequestOpenedFilters
      | TemplatesAPI.GithubCreateFilters
      | Item.GithubDependabotAlertAssignedFilters
      | Item.GithubCodeScanningAlertFilters
      | Item.GithubSecretScanningAlertFilters
      | TemplatesAPI.GithubScanningAlertAssignedFilters
      | Item.GithubIssueAssignedFilters
      | TemplatesAPI.GithubIssueClosedFilters
      | TemplatesAPI.GithubIssueCommentCreatedFilters
      | TemplatesAPI.GithubIssueOpenedFilters
      | Item.GithubPullRequestClosedFiltersOutput
      | Item.GithubPullRequestMergedFiltersOutput
      | Item.GithubPullRequestOpenedFiltersOutput
      | Item.GithubPullRequestReadyForReviewFiltersOutput
      | Item.GithubPullRequestLabeledFiltersOutput
      | Item.GithubPullRequestReviewRequestedFiltersOutput
      | Item.GithubPullRequestReviewSubmittedFiltersOutput
      | Item.GithubPullRequestReviewThreadFiltersOutput
      | Item.GithubReleasePublishedFilters
      | Item.GithubPullRequestSynchronizeFiltersOutput
      | TemplatesAPI.GithubTemboPullRequestOpenedFilters
      | TemplatesAPI.GithubWorkflowRunFailedFilters
      | Item.GithubWorkflowRunCompletedFilters
      | TemplatesAPI.GithubCheckSuiteCompletedFilters
      | TemplatesAPI.GithubStatusFilters
      | TemplatesAPI.GithubPushFilters
      | TemplatesAPI.GitlabBotMergeRequestCommentFilters
      | TemplatesAPI.GitlabIssueClosedFilters
      | TemplatesAPI.GitlabIssueOpenedFilters
      | Item.GitlabIssueLabelAddedFilters
      | Item.GitlabIssueUpdatedFilters
      | TemplatesAPI.GitlabMergeRequestClosedFilters
      | TemplatesAPI.GitlabMergeRequestMergedFilters
      | TemplatesAPI.GitlabMergeRequestOpenedFilters
      | TemplatesAPI.GitlabMergeRequestUpdatedFilters
      | TemplatesAPI.GitlabMergeRequestReadyForReviewFilters
      | TemplatesAPI.GitlabPipelineFailedFilters
      | TemplatesAPI.GitlabRefCreatedFilters
      | TemplatesAPI.LinearIssueCreateFilters
      | TemplatesAPI.LinearIssueLabelAddedFilters
      | TemplatesAPI.LinearIssueStatusChangedFilters
      | TemplatesAPI.LinearIssueUpdatedFilters
      | Item.PagerDutyIncidentFilters
      | Item.MsTeamsChannelMessagePostedFilters
      | Item.SazabiIssueFilters
      | TemplatesAPI.SentryIssueCreatedFilters
      | Item.SentryIssueEventFilters
      | Item.SentryIssueChangedFilters
      | TemplatesAPI.SlackMessageReactionAddedFilters
      | TemplatesAPI.SlackMessageSentInChannelFilters
      | Item.UnionMember57
      | Item.UnionMember58
      | Item.UnionMember59
      | Item.UnionMember60
      | Item.UnionMember61
      | TemplatesAPI.EmptyTriggerFilters;
  }

  export namespace Item {
    export interface AtlassianIssueCommentCreatedFilters {
      /**
       * Only trigger if the issue is in one of the specified projects
       */
      projects?: Array<string>;
      /**
       * Only trigger if the comment was added by one of the specified users
       */
      commentedBy?: Array<string>;
      /**
       * Only trigger if the comment contains one of these substrings
       */
      messageContains?: Array<string>;
      /**
       * Only trigger if the issue has at least one of the specified labels
       */
      labels?: Array<string>;
      [k: string]: unknown;
    }

    export interface GithubDependabotAlertAssignedFilters {
      /**
       * Only trigger if the alert is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger when the alert is assigned to one of the specified users
       */
      assignees?: Array<string>;
      [k: string]: unknown;
    }

    export interface GithubCodeScanningAlertFilters {
      /**
       * Only trigger if the alert is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger when one of these things happens to the alert
       */
      actions?: Array<
        'created' | 'reopened' | 'reopened_by_user' | 'appeared_in_branch' | 'fixed' | 'closed_by_user'
      >;
      /**
       * Only trigger for alerts on the repository's default branch, not on pull requests or other branches. GitHub doesn't send a branch when a user closes or reopens an alert, so those are skipped too.
       */
      defaultBranchOnly?: boolean;
      [k: string]: unknown;
    }

    export interface GithubSecretScanningAlertFilters {
      /**
       * Only trigger if the alert is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger when one of these things happens to the alert
       */
      actions?: Array<'created' | 'reopened' | 'resolved'>;
      [k: string]: unknown;
    }

    export interface GithubIssueAssignedFilters {
      /**
       * Only trigger if the issue is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger when the issue is assigned to one of the specified users
       */
      assignees?: Array<string>;
      [k: string]: unknown;
    }

    export interface GithubPullRequestClosedFiltersOutput {
      /**
       * Enable agent for Tembo-created pull requests (enabled by default)
       */
      temboPrs: boolean;
      /**
       * Only trigger if the pull request is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger if the pull request was opened by one of the specified users
       */
      openedBy?: Array<string>;
      /**
       * Only trigger for these pull requests, written as owner/repo#number
       */
      pullRequests?: Array<string>;
      [k: string]: unknown;
    }

    export interface GithubPullRequestMergedFiltersOutput {
      /**
       * Enable agent for Tembo-created pull requests (enabled by default)
       */
      temboPrs: boolean;
      /**
       * Only trigger if the pull request is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger if the pull request was merged by one of the specified users
       */
      mergedBy?: Array<string>;
      /**
       * Only trigger if the pull request was opened by one of the specified users
       */
      openedBy?: Array<string>;
      /**
       * Only trigger for these pull requests, written as owner/repo#number
       */
      pullRequests?: Array<string>;
      [k: string]: unknown;
    }

    export interface GithubPullRequestOpenedFiltersOutput {
      /**
       * Enable agent for Tembo-created pull requests (enabled by default)
       */
      temboPrs: boolean;
      /**
       * Only trigger if the pull request is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger if the pull request has at least one of the specified labels
       */
      labels?: Array<string>;
      /**
       * Only trigger if the pull request was opened by one of the specified users
       */
      openedBy?: Array<string>;
      /**
       * Only trigger if the pull request targets one of these branches
       */
      branches?: Array<string>;
      /**
       * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
       * @maxItems 100
       */
      titlePatterns?: Array<string>;
      /**
       * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
       * @maxItems 100
       */
      excludeTitlePatterns?: Array<string>;
      /**
       * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
       * @maxItems 100
       */
      sourceBranches?: Array<string>;
      /**
       * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
       * @maxItems 100
       */
      excludeSourceBranches?: Array<string>;
      /**
       * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
       * @maxItems 100
       */
      excludeAuthors?: Array<string>;
      /**
       * Trigger also for draft pull requests (disabled by default)
       */
      draftPrs?: boolean;
      [k: string]: unknown;
    }

    export interface GithubPullRequestReadyForReviewFiltersOutput {
      /**
       * Enable agent for Tembo-created pull requests (enabled by default)
       */
      temboPrs: boolean;
      /**
       * Only trigger if the pull request is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger if the pull request was opened by one of the specified users
       */
      openedBy?: Array<string>;
      /**
       * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
       * @maxItems 100
       */
      titlePatterns?: Array<string>;
      /**
       * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
       * @maxItems 100
       */
      excludeTitlePatterns?: Array<string>;
      /**
       * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
       * @maxItems 100
       */
      sourceBranches?: Array<string>;
      /**
       * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
       * @maxItems 100
       */
      excludeSourceBranches?: Array<string>;
      /**
       * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
       * @maxItems 100
       */
      excludeAuthors?: Array<string>;
      [k: string]: unknown;
    }

    export interface GithubPullRequestLabeledFiltersOutput {
      /**
       * Enable agent for Tembo-created pull requests (enabled by default)
       */
      temboPrs: boolean;
      /**
       * Only trigger if the pull request is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger when one of these labels is added
       */
      labels?: Array<string>;
      /**
       * Only trigger if the label was added by one of the specified users
       */
      labeledBy?: Array<string>;
      /**
       * Only trigger if the pull request was opened by one of the specified users
       */
      openedBy?: Array<string>;
      [k: string]: unknown;
    }

    export interface GithubPullRequestReviewRequestedFiltersOutput {
      /**
       * Enable agent for Tembo-created pull requests (enabled by default)
       */
      temboPrs: boolean;
      /**
       * Only trigger if the pull request is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger when one of these users or team slugs is requested as a reviewer
       */
      reviewers?: Array<string>;
      /**
       * Only trigger if the pull request was opened by one of the specified users
       */
      openedBy?: Array<string>;
      [k: string]: unknown;
    }

    export interface GithubPullRequestReviewSubmittedFiltersOutput {
      /**
       * Enable agent for Tembo-created pull requests (enabled by default)
       */
      temboPrs: boolean;
      /**
       * Only trigger if the pull request is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger for reviews with one of these states
       */
      reviewStates?: Array<'approved' | 'changes_requested' | 'commented'>;
      /**
       * Only trigger if the review was submitted by one of the specified users
       */
      reviewedBy?: Array<string>;
      /**
       * Only trigger if the pull request was opened by one of the specified users
       */
      openedBy?: Array<string>;
      /**
       * Only trigger for these pull requests, written as owner/repo#number
       */
      pullRequests?: Array<string>;
      /**
       * Trigger also for reviews submitted by Tembo (disabled by default). Replies Tembo posts to review threads never trigger.
       */
      temboReviews?: boolean;
      [k: string]: unknown;
    }

    export interface GithubPullRequestReviewThreadFiltersOutput {
      /**
       * Enable agent for Tembo-created pull requests (enabled by default)
       */
      temboPrs: boolean;
      /**
       * Only trigger if the pull request is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Trigger when a review thread is resolved, reopened, or both (both by default)
       */
      threadActions?: Array<'resolved' | 'reopened'>;
      /**
       * Only trigger if the pull request was opened by one of the specified users
       */
      openedBy?: Array<string>;
      /**
       * Only trigger for these pull requests, written as owner/repo#number
       */
      pullRequests?: Array<string>;
      [k: string]: unknown;
    }

    export interface GithubReleasePublishedFilters {
      /**
       * Only trigger if the release is in one of the repositories
       */
      repositories?: Array<string>;
      [k: string]: unknown;
    }

    export interface GithubPullRequestSynchronizeFiltersOutput {
      /**
       * Enable agent for Tembo-created pull requests (enabled by default)
       */
      temboPrs: boolean;
      /**
       * Only trigger if the pull request is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger if the commits were pushed by one of the specified users
       */
      pushedBy?: Array<string>;
      /**
       * Only trigger if the pull request was opened by one of the specified users
       */
      openedBy?: Array<string>;
      /**
       * Only trigger for these pull requests, written as owner/repo#number
       */
      pullRequests?: Array<string>;
      /**
       * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
       * @maxItems 100
       */
      titlePatterns?: Array<string>;
      /**
       * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
       * @maxItems 100
       */
      excludeTitlePatterns?: Array<string>;
      /**
       * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
       * @maxItems 100
       */
      sourceBranches?: Array<string>;
      /**
       * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
       * @maxItems 100
       */
      excludeSourceBranches?: Array<string>;
      /**
       * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
       * @maxItems 100
       */
      excludeAuthors?: Array<string>;
      /**
       * Trigger even if the pull request is a draft
       */
      draftPrs?: boolean;
      [k: string]: unknown;
    }

    export interface GithubWorkflowRunCompletedFilters {
      /**
       * Only trigger if the workflow run is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger for these workflow names (the workflow file's name, not its run-name)
       */
      workflowNames?: Array<string>;
      /**
       * Only trigger for these exact run names; differs from the workflow name when the workflow sets run-name
       */
      runNames?: Array<string>;
      /**
       * Only trigger for these GitHub workflow IDs
       */
      workflowIds?: Array<string>;
      /**
       * Only trigger for specific branches
       */
      branches?: Array<string>;
      /**
       * Only trigger for workflow runs of these pull requests, written as owner/repo#number
       */
      pullRequests?: Array<string>;
      /**
       * Only trigger for these completed workflow results, such as success
       */
      conclusions?: Array<
        | 'success'
        | 'failure'
        | 'neutral'
        | 'cancelled'
        | 'timed_out'
        | 'action_required'
        | 'stale'
        | 'skipped'
      >;
      /**
       * Only trigger for these originating GitHub events; use schedule for cron runs, not push or pull_request
       */
      events?: Array<string>;
      [k: string]: unknown;
    }

    export interface GitlabIssueLabelAddedFilters {
      /**
       * Only trigger if the issue is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger if one of the added labels matches these labels
       */
      labels?: Array<string>;
      /**
       * Only trigger if the label was added by one of the specified users
       */
      addedBy?: Array<string>;
      [k: string]: unknown;
    }

    export interface GitlabIssueUpdatedFilters {
      /**
       * Only trigger if the issue is in one of the repositories
       */
      repositories?: Array<string>;
      /**
       * Only trigger if the issue has at least one of the specified labels
       */
      labels?: Array<string>;
      /**
       * Only trigger if the issue was updated by one of the specified users
       */
      updatedBy?: Array<string>;
      [k: string]: unknown;
    }

    export interface PagerDutyIncidentFilters {
      /**
       * Only trigger for incidents on one of these PagerDuty services (name or ID)
       */
      services?: Array<string>;
      /**
       * Only trigger if the incident title contains one of these substrings (not case-sensitive)
       */
      titleContains?: Array<string>;
      /**
       * Skip incidents whose title contains any of these substrings (not case-sensitive)
       */
      titleNotContains?: Array<string>;
      /**
       * Only trigger if the incident has one of these urgencies
       */
      urgencies?: Array<'high' | 'low'>;
      /**
       * Only trigger if the incident has one of these statuses after the event
       */
      statuses?: Array<'triggered' | 'acknowledged' | 'resolved'>;
      /**
       * Only trigger if the incident has one of these priorities (for example, P1)
       */
      priorities?: Array<string>;
      [k: string]: unknown;
    }

    export interface MsTeamsChannelMessagePostedFilters {
      /**
       * Only trigger if the message is posted in one of these teams (team name or ID)
       */
      teams?: Array<string>;
      /**
       * Only trigger if the message is posted in one of these channels (channel name or ID)
       */
      channels?: Array<string>;
      /**
       * Only trigger if the message contains one of these substrings
       */
      messageContains?: Array<string>;
      /**
       * Skip messages containing any of these case-sensitive substrings (for example, On-call handover:)
       */
      messageNotContains?: Array<string>;
      [k: string]: unknown;
    }

    export interface SazabiIssueFilters {
      /**
       * Only trigger if the issue has one of the specified severities
       */
      severities?: Array<'critical' | 'high' | 'medium' | 'low'>;
      /**
       * Only trigger if the issue is in one of these Sazabi projects (name or ID)
       */
      projects?: Array<string>;
      /**
       * Only trigger if the issue affects one of these components (name or ID)
       */
      components?: Array<string>;
      [k: string]: unknown;
    }

    export interface SentryIssueEventFilters {
      /**
       * Only trigger if the issue has one of the specified priorities
       */
      priorities?: Array<'high' | 'medium' | 'low'>;
      /**
       * Only trigger if the issue is in one of the specified projects
       */
      projectSlugs?: Array<string>;
      /**
       * Only trigger if the issue has one of the specified levels
       */
      levels?: Array<'fatal' | 'error' | 'warning' | 'info' | 'debug'>;
      /**
       * Only trigger if the issue is assigned to one of these users or teams (name, email or ID)
       */
      assignedTo?: Array<string>;
      /**
       * Only trigger if the issue title contains one of these substrings (case-insensitive)
       */
      titleContains?: Array<string>;
      [k: string]: unknown;
    }

    export interface SentryIssueChangedFilters {
      /**
       * Only trigger if the issue has one of the specified priorities
       */
      priorities?: Array<'high' | 'medium' | 'low'>;
      /**
       * Only trigger if the issue is in one of the specified projects
       */
      projectSlugs?: Array<string>;
      /**
       * Only trigger if the issue has one of the specified levels
       */
      levels?: Array<'fatal' | 'error' | 'warning' | 'info' | 'debug'>;
      /**
       * Only trigger if the issue is assigned to one of these users or teams (name, email or ID)
       */
      assignedTo?: Array<string>;
      /**
       * Only trigger if the issue title contains one of these substrings (case-insensitive)
       */
      titleContains?: Array<string>;
      /**
       * Only trigger for the specified kinds of change
       */
      actions?: Array<'resolved' | 'assigned' | 'archived' | 'unresolved'>;
      [k: string]: unknown;
    }

    export interface UnionMember57 {
      /**
       * Only trigger if the page is in a space with one of these names or IDs
       */
      spaces?: Array<string>;
      /**
       * Only trigger if the page title contains one of these substrings
       */
      titleContains?: Array<string>;
      [k: string]: unknown;
    }

    export interface UnionMember58 {
      /**
       * Only trigger if the page is in a space with one of these names or IDs
       */
      spaces?: Array<string>;
      /**
       * Only trigger if the page title contains one of these substrings
       */
      titleContains?: Array<string>;
      /**
       * Only trigger if the page was moved from a space with one of these names or IDs
       */
      previousSpaces?: Array<string>;
      [k: string]: unknown;
    }

    export interface UnionMember59 {
      /**
       * Only trigger if the page is in a space with one of these names or IDs
       */
      spaces?: Array<string>;
      /**
       * Only trigger if the page title contains one of these substrings
       */
      titleContains?: Array<string>;
      /**
       * Only trigger for footer comments, inline comments, or both
       */
      locations?: Array<'footer' | 'inline'>;
      [k: string]: unknown;
    }

    export interface UnionMember60 {
      /**
       * Only trigger if the page is in a space with one of these names or IDs
       */
      spaces?: Array<string>;
      /**
       * Only trigger if the page title contains one of these substrings
       */
      titleContains?: Array<string>;
      /**
       * Only trigger if the added label has one of these values
       */
      labels?: Array<string>;
      /**
       * Only trigger if the comment contains one of these substrings
       */
      commentContains?: Array<string>;
      [k: string]: unknown;
    }

    export interface UnionMember61 {
      /**
       * Only trigger if the page is in a space with one of these names or IDs
       */
      spaces?: Array<string>;
      /**
       * Only trigger if the page title contains one of these substrings
       */
      titleContains?: Array<string>;
      /**
       * Only trigger if the removed label has one of these values
       */
      labels?: Array<string>;
      /**
       * Only trigger if the comment contains one of these substrings
       */
      commentContains?: Array<string>;
      [k: string]: unknown;
    }
  }
}

export interface TriggerCreateParams {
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

export interface TriggerCreateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  triggerName: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  enabledAt: string | null;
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
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string;
  /**
   * @minLength 1
   * @maxLength 200
   */
  triggerDisplayName: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  integrationId: string | null;
  integrationType: string | null;
  /**
   * Conditions that determine whether the selected integration event starts the agent. Available fields depend on the integration and event type.
   */
  filters:
    | TemplatesAPI.AtlassianIssueAddedToBoardFilters
    | TemplatesAPI.AtlassianIssueAssignedToUserFilters
    | TriggerCreateResponse.AtlassianIssueCommentCreatedFilters
    | TemplatesAPI.AtlassianIssueCreatedFilters
    | TemplatesAPI.AtlassianIssueLabelAddedFilters
    | TemplatesAPI.AtlassianIssueStatusChangedFilters
    | TemplatesAPI.AtlassianIssueUpdatedFilters
    | TemplatesAPI.BitbucketPullRequestOpenedFilters
    | TemplatesAPI.GithubCreateFilters
    | TriggerCreateResponse.GithubDependabotAlertAssignedFilters
    | TriggerCreateResponse.GithubCodeScanningAlertFilters
    | TriggerCreateResponse.GithubSecretScanningAlertFilters
    | TemplatesAPI.GithubScanningAlertAssignedFilters
    | TriggerCreateResponse.GithubIssueAssignedFilters
    | TemplatesAPI.GithubIssueClosedFilters
    | TemplatesAPI.GithubIssueCommentCreatedFilters
    | TemplatesAPI.GithubIssueOpenedFilters
    | TriggerCreateResponse.GithubPullRequestClosedFiltersOutput
    | TriggerCreateResponse.GithubPullRequestMergedFiltersOutput
    | TriggerCreateResponse.GithubPullRequestOpenedFiltersOutput
    | TriggerCreateResponse.GithubPullRequestReadyForReviewFiltersOutput
    | TriggerCreateResponse.GithubPullRequestLabeledFiltersOutput
    | TriggerCreateResponse.GithubPullRequestReviewRequestedFiltersOutput
    | TriggerCreateResponse.GithubPullRequestReviewSubmittedFiltersOutput
    | TriggerCreateResponse.GithubPullRequestReviewThreadFiltersOutput
    | TriggerCreateResponse.GithubReleasePublishedFilters
    | TriggerCreateResponse.GithubPullRequestSynchronizeFiltersOutput
    | TemplatesAPI.GithubTemboPullRequestOpenedFilters
    | TemplatesAPI.GithubWorkflowRunFailedFilters
    | TriggerCreateResponse.GithubWorkflowRunCompletedFilters
    | TemplatesAPI.GithubCheckSuiteCompletedFilters
    | TemplatesAPI.GithubStatusFilters
    | TemplatesAPI.GithubPushFilters
    | TemplatesAPI.GitlabBotMergeRequestCommentFilters
    | TemplatesAPI.GitlabIssueClosedFilters
    | TemplatesAPI.GitlabIssueOpenedFilters
    | TriggerCreateResponse.GitlabIssueLabelAddedFilters
    | TriggerCreateResponse.GitlabIssueUpdatedFilters
    | TemplatesAPI.GitlabMergeRequestClosedFilters
    | TemplatesAPI.GitlabMergeRequestMergedFilters
    | TemplatesAPI.GitlabMergeRequestOpenedFilters
    | TemplatesAPI.GitlabMergeRequestUpdatedFilters
    | TemplatesAPI.GitlabMergeRequestReadyForReviewFilters
    | TemplatesAPI.GitlabPipelineFailedFilters
    | TemplatesAPI.GitlabRefCreatedFilters
    | TemplatesAPI.LinearIssueCreateFilters
    | TemplatesAPI.LinearIssueLabelAddedFilters
    | TemplatesAPI.LinearIssueStatusChangedFilters
    | TemplatesAPI.LinearIssueUpdatedFilters
    | TriggerCreateResponse.PagerDutyIncidentFilters
    | TriggerCreateResponse.MsTeamsChannelMessagePostedFilters
    | TriggerCreateResponse.SazabiIssueFilters
    | TemplatesAPI.SentryIssueCreatedFilters
    | TriggerCreateResponse.SentryIssueEventFilters
    | TriggerCreateResponse.SentryIssueChangedFilters
    | TemplatesAPI.SlackMessageReactionAddedFilters
    | TemplatesAPI.SlackMessageSentInChannelFilters
    | TriggerCreateResponse.UnionMember57
    | TriggerCreateResponse.UnionMember58
    | TriggerCreateResponse.UnionMember59
    | TriggerCreateResponse.UnionMember60
    | TriggerCreateResponse.UnionMember61
    | TemplatesAPI.EmptyTriggerFilters;
}

export namespace TriggerCreateResponse {
  export interface AtlassianIssueCommentCreatedFilters {
    /**
     * Only trigger if the issue is in one of the specified projects
     */
    projects?: Array<string>;
    /**
     * Only trigger if the comment was added by one of the specified users
     */
    commentedBy?: Array<string>;
    /**
     * Only trigger if the comment contains one of these substrings
     */
    messageContains?: Array<string>;
    /**
     * Only trigger if the issue has at least one of the specified labels
     */
    labels?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubDependabotAlertAssignedFilters {
    /**
     * Only trigger if the alert is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when the alert is assigned to one of the specified users
     */
    assignees?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubCodeScanningAlertFilters {
    /**
     * Only trigger if the alert is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these things happens to the alert
     */
    actions?: Array<
      'created' | 'reopened' | 'reopened_by_user' | 'appeared_in_branch' | 'fixed' | 'closed_by_user'
    >;
    /**
     * Only trigger for alerts on the repository's default branch, not on pull requests or other branches. GitHub doesn't send a branch when a user closes or reopens an alert, so those are skipped too.
     */
    defaultBranchOnly?: boolean;
    [k: string]: unknown;
  }

  export interface GithubSecretScanningAlertFilters {
    /**
     * Only trigger if the alert is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these things happens to the alert
     */
    actions?: Array<'created' | 'reopened' | 'resolved'>;
    [k: string]: unknown;
  }

  export interface GithubIssueAssignedFilters {
    /**
     * Only trigger if the issue is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when the issue is assigned to one of the specified users
     */
    assignees?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestClosedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestMergedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request was merged by one of the specified users
     */
    mergedBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestOpenedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request has at least one of the specified labels
     */
    labels?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger if the pull request targets one of these branches
     */
    branches?: Array<string>;
    /**
     * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    titlePatterns?: Array<string>;
    /**
     * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    excludeTitlePatterns?: Array<string>;
    /**
     * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    sourceBranches?: Array<string>;
    /**
     * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    excludeSourceBranches?: Array<string>;
    /**
     * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
     * @maxItems 100
     */
    excludeAuthors?: Array<string>;
    /**
     * Trigger also for draft pull requests (disabled by default)
     */
    draftPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReadyForReviewFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    titlePatterns?: Array<string>;
    /**
     * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    excludeTitlePatterns?: Array<string>;
    /**
     * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    sourceBranches?: Array<string>;
    /**
     * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    excludeSourceBranches?: Array<string>;
    /**
     * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
     * @maxItems 100
     */
    excludeAuthors?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestLabeledFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these labels is added
     */
    labels?: Array<string>;
    /**
     * Only trigger if the label was added by one of the specified users
     */
    labeledBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewRequestedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these users or team slugs is requested as a reviewer
     */
    reviewers?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewSubmittedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger for reviews with one of these states
     */
    reviewStates?: Array<'approved' | 'changes_requested' | 'commented'>;
    /**
     * Only trigger if the review was submitted by one of the specified users
     */
    reviewedBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    /**
     * Trigger also for reviews submitted by Tembo (disabled by default). Replies Tembo posts to review threads never trigger.
     */
    temboReviews?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewThreadFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Trigger when a review thread is resolved, reopened, or both (both by default)
     */
    threadActions?: Array<'resolved' | 'reopened'>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubReleasePublishedFilters {
    /**
     * Only trigger if the release is in one of the repositories
     */
    repositories?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestSynchronizeFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the commits were pushed by one of the specified users
     */
    pushedBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    /**
     * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    titlePatterns?: Array<string>;
    /**
     * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    excludeTitlePatterns?: Array<string>;
    /**
     * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    sourceBranches?: Array<string>;
    /**
     * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    excludeSourceBranches?: Array<string>;
    /**
     * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
     * @maxItems 100
     */
    excludeAuthors?: Array<string>;
    /**
     * Trigger even if the pull request is a draft
     */
    draftPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubWorkflowRunCompletedFilters {
    /**
     * Only trigger if the workflow run is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger for these workflow names (the workflow file's name, not its run-name)
     */
    workflowNames?: Array<string>;
    /**
     * Only trigger for these exact run names; differs from the workflow name when the workflow sets run-name
     */
    runNames?: Array<string>;
    /**
     * Only trigger for these GitHub workflow IDs
     */
    workflowIds?: Array<string>;
    /**
     * Only trigger for specific branches
     */
    branches?: Array<string>;
    /**
     * Only trigger for workflow runs of these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    /**
     * Only trigger for these completed workflow results, such as success
     */
    conclusions?: Array<
      'success' | 'failure' | 'neutral' | 'cancelled' | 'timed_out' | 'action_required' | 'stale' | 'skipped'
    >;
    /**
     * Only trigger for these originating GitHub events; use schedule for cron runs, not push or pull_request
     */
    events?: Array<string>;
    [k: string]: unknown;
  }

  export interface GitlabIssueLabelAddedFilters {
    /**
     * Only trigger if the issue is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if one of the added labels matches these labels
     */
    labels?: Array<string>;
    /**
     * Only trigger if the label was added by one of the specified users
     */
    addedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface GitlabIssueUpdatedFilters {
    /**
     * Only trigger if the issue is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the issue has at least one of the specified labels
     */
    labels?: Array<string>;
    /**
     * Only trigger if the issue was updated by one of the specified users
     */
    updatedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface PagerDutyIncidentFilters {
    /**
     * Only trigger for incidents on one of these PagerDuty services (name or ID)
     */
    services?: Array<string>;
    /**
     * Only trigger if the incident title contains one of these substrings (not case-sensitive)
     */
    titleContains?: Array<string>;
    /**
     * Skip incidents whose title contains any of these substrings (not case-sensitive)
     */
    titleNotContains?: Array<string>;
    /**
     * Only trigger if the incident has one of these urgencies
     */
    urgencies?: Array<'high' | 'low'>;
    /**
     * Only trigger if the incident has one of these statuses after the event
     */
    statuses?: Array<'triggered' | 'acknowledged' | 'resolved'>;
    /**
     * Only trigger if the incident has one of these priorities (for example, P1)
     */
    priorities?: Array<string>;
    [k: string]: unknown;
  }

  export interface MsTeamsChannelMessagePostedFilters {
    /**
     * Only trigger if the message is posted in one of these teams (team name or ID)
     */
    teams?: Array<string>;
    /**
     * Only trigger if the message is posted in one of these channels (channel name or ID)
     */
    channels?: Array<string>;
    /**
     * Only trigger if the message contains one of these substrings
     */
    messageContains?: Array<string>;
    /**
     * Skip messages containing any of these case-sensitive substrings (for example, On-call handover:)
     */
    messageNotContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface SazabiIssueFilters {
    /**
     * Only trigger if the issue has one of the specified severities
     */
    severities?: Array<'critical' | 'high' | 'medium' | 'low'>;
    /**
     * Only trigger if the issue is in one of these Sazabi projects (name or ID)
     */
    projects?: Array<string>;
    /**
     * Only trigger if the issue affects one of these components (name or ID)
     */
    components?: Array<string>;
    [k: string]: unknown;
  }

  export interface SentryIssueEventFilters {
    /**
     * Only trigger if the issue has one of the specified priorities
     */
    priorities?: Array<'high' | 'medium' | 'low'>;
    /**
     * Only trigger if the issue is in one of the specified projects
     */
    projectSlugs?: Array<string>;
    /**
     * Only trigger if the issue has one of the specified levels
     */
    levels?: Array<'fatal' | 'error' | 'warning' | 'info' | 'debug'>;
    /**
     * Only trigger if the issue is assigned to one of these users or teams (name, email or ID)
     */
    assignedTo?: Array<string>;
    /**
     * Only trigger if the issue title contains one of these substrings (case-insensitive)
     */
    titleContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface SentryIssueChangedFilters {
    /**
     * Only trigger if the issue has one of the specified priorities
     */
    priorities?: Array<'high' | 'medium' | 'low'>;
    /**
     * Only trigger if the issue is in one of the specified projects
     */
    projectSlugs?: Array<string>;
    /**
     * Only trigger if the issue has one of the specified levels
     */
    levels?: Array<'fatal' | 'error' | 'warning' | 'info' | 'debug'>;
    /**
     * Only trigger if the issue is assigned to one of these users or teams (name, email or ID)
     */
    assignedTo?: Array<string>;
    /**
     * Only trigger if the issue title contains one of these substrings (case-insensitive)
     */
    titleContains?: Array<string>;
    /**
     * Only trigger for the specified kinds of change
     */
    actions?: Array<'resolved' | 'assigned' | 'archived' | 'unresolved'>;
    [k: string]: unknown;
  }

  export interface UnionMember57 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface UnionMember58 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger if the page was moved from a space with one of these names or IDs
     */
    previousSpaces?: Array<string>;
    [k: string]: unknown;
  }

  export interface UnionMember59 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger for footer comments, inline comments, or both
     */
    locations?: Array<'footer' | 'inline'>;
    [k: string]: unknown;
  }

  export interface UnionMember60 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger if the added label has one of these values
     */
    labels?: Array<string>;
    /**
     * Only trigger if the comment contains one of these substrings
     */
    commentContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface UnionMember61 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger if the removed label has one of these values
     */
    labels?: Array<string>;
    /**
     * Only trigger if the comment contains one of these substrings
     */
    commentContains?: Array<string>;
    [k: string]: unknown;
  }
}

export interface TriggerRetrieveParams {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string;
}

export interface TriggerRetrieveResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  triggerName: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  enabledAt: string | null;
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
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string;
  /**
   * @minLength 1
   * @maxLength 200
   */
  triggerDisplayName: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  integrationId: string | null;
  integrationType: string | null;
  /**
   * Conditions that determine whether the selected integration event starts the agent. Available fields depend on the integration and event type.
   */
  filters:
    | TemplatesAPI.AtlassianIssueAddedToBoardFilters
    | TemplatesAPI.AtlassianIssueAssignedToUserFilters
    | TriggerRetrieveResponse.AtlassianIssueCommentCreatedFilters
    | TemplatesAPI.AtlassianIssueCreatedFilters
    | TemplatesAPI.AtlassianIssueLabelAddedFilters
    | TemplatesAPI.AtlassianIssueStatusChangedFilters
    | TemplatesAPI.AtlassianIssueUpdatedFilters
    | TemplatesAPI.BitbucketPullRequestOpenedFilters
    | TemplatesAPI.GithubCreateFilters
    | TriggerRetrieveResponse.GithubDependabotAlertAssignedFilters
    | TriggerRetrieveResponse.GithubCodeScanningAlertFilters
    | TriggerRetrieveResponse.GithubSecretScanningAlertFilters
    | TemplatesAPI.GithubScanningAlertAssignedFilters
    | TriggerRetrieveResponse.GithubIssueAssignedFilters
    | TemplatesAPI.GithubIssueClosedFilters
    | TemplatesAPI.GithubIssueCommentCreatedFilters
    | TemplatesAPI.GithubIssueOpenedFilters
    | TriggerRetrieveResponse.GithubPullRequestClosedFiltersOutput
    | TriggerRetrieveResponse.GithubPullRequestMergedFiltersOutput
    | TriggerRetrieveResponse.GithubPullRequestOpenedFiltersOutput
    | TriggerRetrieveResponse.GithubPullRequestReadyForReviewFiltersOutput
    | TriggerRetrieveResponse.GithubPullRequestLabeledFiltersOutput
    | TriggerRetrieveResponse.GithubPullRequestReviewRequestedFiltersOutput
    | TriggerRetrieveResponse.GithubPullRequestReviewSubmittedFiltersOutput
    | TriggerRetrieveResponse.GithubPullRequestReviewThreadFiltersOutput
    | TriggerRetrieveResponse.GithubReleasePublishedFilters
    | TriggerRetrieveResponse.GithubPullRequestSynchronizeFiltersOutput
    | TemplatesAPI.GithubTemboPullRequestOpenedFilters
    | TemplatesAPI.GithubWorkflowRunFailedFilters
    | TriggerRetrieveResponse.GithubWorkflowRunCompletedFilters
    | TemplatesAPI.GithubCheckSuiteCompletedFilters
    | TemplatesAPI.GithubStatusFilters
    | TemplatesAPI.GithubPushFilters
    | TemplatesAPI.GitlabBotMergeRequestCommentFilters
    | TemplatesAPI.GitlabIssueClosedFilters
    | TemplatesAPI.GitlabIssueOpenedFilters
    | TriggerRetrieveResponse.GitlabIssueLabelAddedFilters
    | TriggerRetrieveResponse.GitlabIssueUpdatedFilters
    | TemplatesAPI.GitlabMergeRequestClosedFilters
    | TemplatesAPI.GitlabMergeRequestMergedFilters
    | TemplatesAPI.GitlabMergeRequestOpenedFilters
    | TemplatesAPI.GitlabMergeRequestUpdatedFilters
    | TemplatesAPI.GitlabMergeRequestReadyForReviewFilters
    | TemplatesAPI.GitlabPipelineFailedFilters
    | TemplatesAPI.GitlabRefCreatedFilters
    | TemplatesAPI.LinearIssueCreateFilters
    | TemplatesAPI.LinearIssueLabelAddedFilters
    | TemplatesAPI.LinearIssueStatusChangedFilters
    | TemplatesAPI.LinearIssueUpdatedFilters
    | TriggerRetrieveResponse.PagerDutyIncidentFilters
    | TriggerRetrieveResponse.MsTeamsChannelMessagePostedFilters
    | TriggerRetrieveResponse.SazabiIssueFilters
    | TemplatesAPI.SentryIssueCreatedFilters
    | TriggerRetrieveResponse.SentryIssueEventFilters
    | TriggerRetrieveResponse.SentryIssueChangedFilters
    | TemplatesAPI.SlackMessageReactionAddedFilters
    | TemplatesAPI.SlackMessageSentInChannelFilters
    | TriggerRetrieveResponse.UnionMember57
    | TriggerRetrieveResponse.UnionMember58
    | TriggerRetrieveResponse.UnionMember59
    | TriggerRetrieveResponse.UnionMember60
    | TriggerRetrieveResponse.UnionMember61
    | TemplatesAPI.EmptyTriggerFilters;
}

export namespace TriggerRetrieveResponse {
  export interface AtlassianIssueCommentCreatedFilters {
    /**
     * Only trigger if the issue is in one of the specified projects
     */
    projects?: Array<string>;
    /**
     * Only trigger if the comment was added by one of the specified users
     */
    commentedBy?: Array<string>;
    /**
     * Only trigger if the comment contains one of these substrings
     */
    messageContains?: Array<string>;
    /**
     * Only trigger if the issue has at least one of the specified labels
     */
    labels?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubDependabotAlertAssignedFilters {
    /**
     * Only trigger if the alert is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when the alert is assigned to one of the specified users
     */
    assignees?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubCodeScanningAlertFilters {
    /**
     * Only trigger if the alert is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these things happens to the alert
     */
    actions?: Array<
      'created' | 'reopened' | 'reopened_by_user' | 'appeared_in_branch' | 'fixed' | 'closed_by_user'
    >;
    /**
     * Only trigger for alerts on the repository's default branch, not on pull requests or other branches. GitHub doesn't send a branch when a user closes or reopens an alert, so those are skipped too.
     */
    defaultBranchOnly?: boolean;
    [k: string]: unknown;
  }

  export interface GithubSecretScanningAlertFilters {
    /**
     * Only trigger if the alert is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these things happens to the alert
     */
    actions?: Array<'created' | 'reopened' | 'resolved'>;
    [k: string]: unknown;
  }

  export interface GithubIssueAssignedFilters {
    /**
     * Only trigger if the issue is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when the issue is assigned to one of the specified users
     */
    assignees?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestClosedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestMergedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request was merged by one of the specified users
     */
    mergedBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestOpenedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request has at least one of the specified labels
     */
    labels?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger if the pull request targets one of these branches
     */
    branches?: Array<string>;
    /**
     * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    titlePatterns?: Array<string>;
    /**
     * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    excludeTitlePatterns?: Array<string>;
    /**
     * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    sourceBranches?: Array<string>;
    /**
     * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    excludeSourceBranches?: Array<string>;
    /**
     * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
     * @maxItems 100
     */
    excludeAuthors?: Array<string>;
    /**
     * Trigger also for draft pull requests (disabled by default)
     */
    draftPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReadyForReviewFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    titlePatterns?: Array<string>;
    /**
     * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    excludeTitlePatterns?: Array<string>;
    /**
     * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    sourceBranches?: Array<string>;
    /**
     * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    excludeSourceBranches?: Array<string>;
    /**
     * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
     * @maxItems 100
     */
    excludeAuthors?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestLabeledFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these labels is added
     */
    labels?: Array<string>;
    /**
     * Only trigger if the label was added by one of the specified users
     */
    labeledBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewRequestedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these users or team slugs is requested as a reviewer
     */
    reviewers?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewSubmittedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger for reviews with one of these states
     */
    reviewStates?: Array<'approved' | 'changes_requested' | 'commented'>;
    /**
     * Only trigger if the review was submitted by one of the specified users
     */
    reviewedBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    /**
     * Trigger also for reviews submitted by Tembo (disabled by default). Replies Tembo posts to review threads never trigger.
     */
    temboReviews?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewThreadFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Trigger when a review thread is resolved, reopened, or both (both by default)
     */
    threadActions?: Array<'resolved' | 'reopened'>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubReleasePublishedFilters {
    /**
     * Only trigger if the release is in one of the repositories
     */
    repositories?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestSynchronizeFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the commits were pushed by one of the specified users
     */
    pushedBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    /**
     * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    titlePatterns?: Array<string>;
    /**
     * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    excludeTitlePatterns?: Array<string>;
    /**
     * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    sourceBranches?: Array<string>;
    /**
     * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    excludeSourceBranches?: Array<string>;
    /**
     * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
     * @maxItems 100
     */
    excludeAuthors?: Array<string>;
    /**
     * Trigger even if the pull request is a draft
     */
    draftPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubWorkflowRunCompletedFilters {
    /**
     * Only trigger if the workflow run is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger for these workflow names (the workflow file's name, not its run-name)
     */
    workflowNames?: Array<string>;
    /**
     * Only trigger for these exact run names; differs from the workflow name when the workflow sets run-name
     */
    runNames?: Array<string>;
    /**
     * Only trigger for these GitHub workflow IDs
     */
    workflowIds?: Array<string>;
    /**
     * Only trigger for specific branches
     */
    branches?: Array<string>;
    /**
     * Only trigger for workflow runs of these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    /**
     * Only trigger for these completed workflow results, such as success
     */
    conclusions?: Array<
      'success' | 'failure' | 'neutral' | 'cancelled' | 'timed_out' | 'action_required' | 'stale' | 'skipped'
    >;
    /**
     * Only trigger for these originating GitHub events; use schedule for cron runs, not push or pull_request
     */
    events?: Array<string>;
    [k: string]: unknown;
  }

  export interface GitlabIssueLabelAddedFilters {
    /**
     * Only trigger if the issue is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if one of the added labels matches these labels
     */
    labels?: Array<string>;
    /**
     * Only trigger if the label was added by one of the specified users
     */
    addedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface GitlabIssueUpdatedFilters {
    /**
     * Only trigger if the issue is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the issue has at least one of the specified labels
     */
    labels?: Array<string>;
    /**
     * Only trigger if the issue was updated by one of the specified users
     */
    updatedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface PagerDutyIncidentFilters {
    /**
     * Only trigger for incidents on one of these PagerDuty services (name or ID)
     */
    services?: Array<string>;
    /**
     * Only trigger if the incident title contains one of these substrings (not case-sensitive)
     */
    titleContains?: Array<string>;
    /**
     * Skip incidents whose title contains any of these substrings (not case-sensitive)
     */
    titleNotContains?: Array<string>;
    /**
     * Only trigger if the incident has one of these urgencies
     */
    urgencies?: Array<'high' | 'low'>;
    /**
     * Only trigger if the incident has one of these statuses after the event
     */
    statuses?: Array<'triggered' | 'acknowledged' | 'resolved'>;
    /**
     * Only trigger if the incident has one of these priorities (for example, P1)
     */
    priorities?: Array<string>;
    [k: string]: unknown;
  }

  export interface MsTeamsChannelMessagePostedFilters {
    /**
     * Only trigger if the message is posted in one of these teams (team name or ID)
     */
    teams?: Array<string>;
    /**
     * Only trigger if the message is posted in one of these channels (channel name or ID)
     */
    channels?: Array<string>;
    /**
     * Only trigger if the message contains one of these substrings
     */
    messageContains?: Array<string>;
    /**
     * Skip messages containing any of these case-sensitive substrings (for example, On-call handover:)
     */
    messageNotContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface SazabiIssueFilters {
    /**
     * Only trigger if the issue has one of the specified severities
     */
    severities?: Array<'critical' | 'high' | 'medium' | 'low'>;
    /**
     * Only trigger if the issue is in one of these Sazabi projects (name or ID)
     */
    projects?: Array<string>;
    /**
     * Only trigger if the issue affects one of these components (name or ID)
     */
    components?: Array<string>;
    [k: string]: unknown;
  }

  export interface SentryIssueEventFilters {
    /**
     * Only trigger if the issue has one of the specified priorities
     */
    priorities?: Array<'high' | 'medium' | 'low'>;
    /**
     * Only trigger if the issue is in one of the specified projects
     */
    projectSlugs?: Array<string>;
    /**
     * Only trigger if the issue has one of the specified levels
     */
    levels?: Array<'fatal' | 'error' | 'warning' | 'info' | 'debug'>;
    /**
     * Only trigger if the issue is assigned to one of these users or teams (name, email or ID)
     */
    assignedTo?: Array<string>;
    /**
     * Only trigger if the issue title contains one of these substrings (case-insensitive)
     */
    titleContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface SentryIssueChangedFilters {
    /**
     * Only trigger if the issue has one of the specified priorities
     */
    priorities?: Array<'high' | 'medium' | 'low'>;
    /**
     * Only trigger if the issue is in one of the specified projects
     */
    projectSlugs?: Array<string>;
    /**
     * Only trigger if the issue has one of the specified levels
     */
    levels?: Array<'fatal' | 'error' | 'warning' | 'info' | 'debug'>;
    /**
     * Only trigger if the issue is assigned to one of these users or teams (name, email or ID)
     */
    assignedTo?: Array<string>;
    /**
     * Only trigger if the issue title contains one of these substrings (case-insensitive)
     */
    titleContains?: Array<string>;
    /**
     * Only trigger for the specified kinds of change
     */
    actions?: Array<'resolved' | 'assigned' | 'archived' | 'unresolved'>;
    [k: string]: unknown;
  }

  export interface UnionMember57 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface UnionMember58 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger if the page was moved from a space with one of these names or IDs
     */
    previousSpaces?: Array<string>;
    [k: string]: unknown;
  }

  export interface UnionMember59 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger for footer comments, inline comments, or both
     */
    locations?: Array<'footer' | 'inline'>;
    [k: string]: unknown;
  }

  export interface UnionMember60 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger if the added label has one of these values
     */
    labels?: Array<string>;
    /**
     * Only trigger if the comment contains one of these substrings
     */
    commentContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface UnionMember61 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger if the removed label has one of these values
     */
    labels?: Array<string>;
    /**
     * Only trigger if the comment contains one of these substrings
     */
    commentContains?: Array<string>;
    [k: string]: unknown;
  }
}

export interface TriggerUpdateParams {
  /**
   * Path param
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string;
  /**
   * Body param: Integration event name. Use listIntegrationTriggers to discover supported triggers.
   * @minLength 1
   * @maxLength 200
   */
  name: string;
  /**
   * Body param: Connected integration that supplies trigger events.
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  integrationId?: string;
  /**
   * Body param: Event-specific trigger filters. Use retrieveIntegrationTrigger and listIntegrationTriggerFilterOptions to discover supported fields and values.
   */
  filters?: TemplatesAPI.TriggerFilters;
}

export interface TriggerUpdateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  triggerName: string;
  /**
   * @format date-time
   * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
   */
  enabledAt: string | null;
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
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string;
  /**
   * @minLength 1
   * @maxLength 200
   */
  triggerDisplayName: string;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  integrationId: string | null;
  integrationType: string | null;
  /**
   * Conditions that determine whether the selected integration event starts the agent. Available fields depend on the integration and event type.
   */
  filters:
    | TemplatesAPI.AtlassianIssueAddedToBoardFilters
    | TemplatesAPI.AtlassianIssueAssignedToUserFilters
    | TriggerUpdateResponse.AtlassianIssueCommentCreatedFilters
    | TemplatesAPI.AtlassianIssueCreatedFilters
    | TemplatesAPI.AtlassianIssueLabelAddedFilters
    | TemplatesAPI.AtlassianIssueStatusChangedFilters
    | TemplatesAPI.AtlassianIssueUpdatedFilters
    | TemplatesAPI.BitbucketPullRequestOpenedFilters
    | TemplatesAPI.GithubCreateFilters
    | TriggerUpdateResponse.GithubDependabotAlertAssignedFilters
    | TriggerUpdateResponse.GithubCodeScanningAlertFilters
    | TriggerUpdateResponse.GithubSecretScanningAlertFilters
    | TemplatesAPI.GithubScanningAlertAssignedFilters
    | TriggerUpdateResponse.GithubIssueAssignedFilters
    | TemplatesAPI.GithubIssueClosedFilters
    | TemplatesAPI.GithubIssueCommentCreatedFilters
    | TemplatesAPI.GithubIssueOpenedFilters
    | TriggerUpdateResponse.GithubPullRequestClosedFiltersOutput
    | TriggerUpdateResponse.GithubPullRequestMergedFiltersOutput
    | TriggerUpdateResponse.GithubPullRequestOpenedFiltersOutput
    | TriggerUpdateResponse.GithubPullRequestReadyForReviewFiltersOutput
    | TriggerUpdateResponse.GithubPullRequestLabeledFiltersOutput
    | TriggerUpdateResponse.GithubPullRequestReviewRequestedFiltersOutput
    | TriggerUpdateResponse.GithubPullRequestReviewSubmittedFiltersOutput
    | TriggerUpdateResponse.GithubPullRequestReviewThreadFiltersOutput
    | TriggerUpdateResponse.GithubReleasePublishedFilters
    | TriggerUpdateResponse.GithubPullRequestSynchronizeFiltersOutput
    | TemplatesAPI.GithubTemboPullRequestOpenedFilters
    | TemplatesAPI.GithubWorkflowRunFailedFilters
    | TriggerUpdateResponse.GithubWorkflowRunCompletedFilters
    | TemplatesAPI.GithubCheckSuiteCompletedFilters
    | TemplatesAPI.GithubStatusFilters
    | TemplatesAPI.GithubPushFilters
    | TemplatesAPI.GitlabBotMergeRequestCommentFilters
    | TemplatesAPI.GitlabIssueClosedFilters
    | TemplatesAPI.GitlabIssueOpenedFilters
    | TriggerUpdateResponse.GitlabIssueLabelAddedFilters
    | TriggerUpdateResponse.GitlabIssueUpdatedFilters
    | TemplatesAPI.GitlabMergeRequestClosedFilters
    | TemplatesAPI.GitlabMergeRequestMergedFilters
    | TemplatesAPI.GitlabMergeRequestOpenedFilters
    | TemplatesAPI.GitlabMergeRequestUpdatedFilters
    | TemplatesAPI.GitlabMergeRequestReadyForReviewFilters
    | TemplatesAPI.GitlabPipelineFailedFilters
    | TemplatesAPI.GitlabRefCreatedFilters
    | TemplatesAPI.LinearIssueCreateFilters
    | TemplatesAPI.LinearIssueLabelAddedFilters
    | TemplatesAPI.LinearIssueStatusChangedFilters
    | TemplatesAPI.LinearIssueUpdatedFilters
    | TriggerUpdateResponse.PagerDutyIncidentFilters
    | TriggerUpdateResponse.MsTeamsChannelMessagePostedFilters
    | TriggerUpdateResponse.SazabiIssueFilters
    | TemplatesAPI.SentryIssueCreatedFilters
    | TriggerUpdateResponse.SentryIssueEventFilters
    | TriggerUpdateResponse.SentryIssueChangedFilters
    | TemplatesAPI.SlackMessageReactionAddedFilters
    | TemplatesAPI.SlackMessageSentInChannelFilters
    | TriggerUpdateResponse.UnionMember57
    | TriggerUpdateResponse.UnionMember58
    | TriggerUpdateResponse.UnionMember59
    | TriggerUpdateResponse.UnionMember60
    | TriggerUpdateResponse.UnionMember61
    | TemplatesAPI.EmptyTriggerFilters;
}

export namespace TriggerUpdateResponse {
  export interface AtlassianIssueCommentCreatedFilters {
    /**
     * Only trigger if the issue is in one of the specified projects
     */
    projects?: Array<string>;
    /**
     * Only trigger if the comment was added by one of the specified users
     */
    commentedBy?: Array<string>;
    /**
     * Only trigger if the comment contains one of these substrings
     */
    messageContains?: Array<string>;
    /**
     * Only trigger if the issue has at least one of the specified labels
     */
    labels?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubDependabotAlertAssignedFilters {
    /**
     * Only trigger if the alert is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when the alert is assigned to one of the specified users
     */
    assignees?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubCodeScanningAlertFilters {
    /**
     * Only trigger if the alert is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these things happens to the alert
     */
    actions?: Array<
      'created' | 'reopened' | 'reopened_by_user' | 'appeared_in_branch' | 'fixed' | 'closed_by_user'
    >;
    /**
     * Only trigger for alerts on the repository's default branch, not on pull requests or other branches. GitHub doesn't send a branch when a user closes or reopens an alert, so those are skipped too.
     */
    defaultBranchOnly?: boolean;
    [k: string]: unknown;
  }

  export interface GithubSecretScanningAlertFilters {
    /**
     * Only trigger if the alert is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these things happens to the alert
     */
    actions?: Array<'created' | 'reopened' | 'resolved'>;
    [k: string]: unknown;
  }

  export interface GithubIssueAssignedFilters {
    /**
     * Only trigger if the issue is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when the issue is assigned to one of the specified users
     */
    assignees?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestClosedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestMergedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request was merged by one of the specified users
     */
    mergedBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestOpenedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request has at least one of the specified labels
     */
    labels?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger if the pull request targets one of these branches
     */
    branches?: Array<string>;
    /**
     * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    titlePatterns?: Array<string>;
    /**
     * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    excludeTitlePatterns?: Array<string>;
    /**
     * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    sourceBranches?: Array<string>;
    /**
     * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    excludeSourceBranches?: Array<string>;
    /**
     * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
     * @maxItems 100
     */
    excludeAuthors?: Array<string>;
    /**
     * Trigger also for draft pull requests (disabled by default)
     */
    draftPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReadyForReviewFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    titlePatterns?: Array<string>;
    /**
     * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    excludeTitlePatterns?: Array<string>;
    /**
     * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    sourceBranches?: Array<string>;
    /**
     * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    excludeSourceBranches?: Array<string>;
    /**
     * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
     * @maxItems 100
     */
    excludeAuthors?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestLabeledFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these labels is added
     */
    labels?: Array<string>;
    /**
     * Only trigger if the label was added by one of the specified users
     */
    labeledBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewRequestedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger when one of these users or team slugs is requested as a reviewer
     */
    reviewers?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewSubmittedFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger for reviews with one of these states
     */
    reviewStates?: Array<'approved' | 'changes_requested' | 'commented'>;
    /**
     * Only trigger if the review was submitted by one of the specified users
     */
    reviewedBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    /**
     * Trigger also for reviews submitted by Tembo (disabled by default). Replies Tembo posts to review threads never trigger.
     */
    temboReviews?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewThreadFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Trigger when a review thread is resolved, reopened, or both (both by default)
     */
    threadActions?: Array<'resolved' | 'reopened'>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubReleasePublishedFilters {
    /**
     * Only trigger if the release is in one of the repositories
     */
    repositories?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestSynchronizeFiltersOutput {
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     */
    temboPrs: boolean;
    /**
     * Only trigger if the pull request is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the commits were pushed by one of the specified users
     */
    pushedBy?: Array<string>;
    /**
     * Only trigger if the pull request was opened by one of the specified users
     */
    openedBy?: Array<string>;
    /**
     * Only trigger for these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    /**
     * Only trigger if the pull request title contains one of these patterns, such as docs or chore(*): release. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    titlePatterns?: Array<string>;
    /**
     * Skip pull requests whose title contains any of these patterns, such as WIP, even if other filters match. Case-insensitive; * matches any characters.
     * @maxItems 100
     */
    excludeTitlePatterns?: Array<string>;
    /**
     * Only trigger if the source branch (the branch being merged, not the target) matches one of these, such as docs/*. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    sourceBranches?: Array<string>;
    /**
     * Skip pull requests whose source branch (not the target) matches any of these, such as release-please--*, even if other filters match. Case-insensitive; matches the whole name and * matches any characters.
     * @maxItems 100
     */
    excludeSourceBranches?: Array<string>;
    /**
     * Skip pull requests opened by any of these GitHub logins, such as dependabot[bot], even if other filters match. Checks the pull request author, not whoever triggered the event.
     * @maxItems 100
     */
    excludeAuthors?: Array<string>;
    /**
     * Trigger even if the pull request is a draft
     */
    draftPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubWorkflowRunCompletedFilters {
    /**
     * Only trigger if the workflow run is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger for these workflow names (the workflow file's name, not its run-name)
     */
    workflowNames?: Array<string>;
    /**
     * Only trigger for these exact run names; differs from the workflow name when the workflow sets run-name
     */
    runNames?: Array<string>;
    /**
     * Only trigger for these GitHub workflow IDs
     */
    workflowIds?: Array<string>;
    /**
     * Only trigger for specific branches
     */
    branches?: Array<string>;
    /**
     * Only trigger for workflow runs of these pull requests, written as owner/repo#number
     */
    pullRequests?: Array<string>;
    /**
     * Only trigger for these completed workflow results, such as success
     */
    conclusions?: Array<
      'success' | 'failure' | 'neutral' | 'cancelled' | 'timed_out' | 'action_required' | 'stale' | 'skipped'
    >;
    /**
     * Only trigger for these originating GitHub events; use schedule for cron runs, not push or pull_request
     */
    events?: Array<string>;
    [k: string]: unknown;
  }

  export interface GitlabIssueLabelAddedFilters {
    /**
     * Only trigger if the issue is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if one of the added labels matches these labels
     */
    labels?: Array<string>;
    /**
     * Only trigger if the label was added by one of the specified users
     */
    addedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface GitlabIssueUpdatedFilters {
    /**
     * Only trigger if the issue is in one of the repositories
     */
    repositories?: Array<string>;
    /**
     * Only trigger if the issue has at least one of the specified labels
     */
    labels?: Array<string>;
    /**
     * Only trigger if the issue was updated by one of the specified users
     */
    updatedBy?: Array<string>;
    [k: string]: unknown;
  }

  export interface PagerDutyIncidentFilters {
    /**
     * Only trigger for incidents on one of these PagerDuty services (name or ID)
     */
    services?: Array<string>;
    /**
     * Only trigger if the incident title contains one of these substrings (not case-sensitive)
     */
    titleContains?: Array<string>;
    /**
     * Skip incidents whose title contains any of these substrings (not case-sensitive)
     */
    titleNotContains?: Array<string>;
    /**
     * Only trigger if the incident has one of these urgencies
     */
    urgencies?: Array<'high' | 'low'>;
    /**
     * Only trigger if the incident has one of these statuses after the event
     */
    statuses?: Array<'triggered' | 'acknowledged' | 'resolved'>;
    /**
     * Only trigger if the incident has one of these priorities (for example, P1)
     */
    priorities?: Array<string>;
    [k: string]: unknown;
  }

  export interface MsTeamsChannelMessagePostedFilters {
    /**
     * Only trigger if the message is posted in one of these teams (team name or ID)
     */
    teams?: Array<string>;
    /**
     * Only trigger if the message is posted in one of these channels (channel name or ID)
     */
    channels?: Array<string>;
    /**
     * Only trigger if the message contains one of these substrings
     */
    messageContains?: Array<string>;
    /**
     * Skip messages containing any of these case-sensitive substrings (for example, On-call handover:)
     */
    messageNotContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface SazabiIssueFilters {
    /**
     * Only trigger if the issue has one of the specified severities
     */
    severities?: Array<'critical' | 'high' | 'medium' | 'low'>;
    /**
     * Only trigger if the issue is in one of these Sazabi projects (name or ID)
     */
    projects?: Array<string>;
    /**
     * Only trigger if the issue affects one of these components (name or ID)
     */
    components?: Array<string>;
    [k: string]: unknown;
  }

  export interface SentryIssueEventFilters {
    /**
     * Only trigger if the issue has one of the specified priorities
     */
    priorities?: Array<'high' | 'medium' | 'low'>;
    /**
     * Only trigger if the issue is in one of the specified projects
     */
    projectSlugs?: Array<string>;
    /**
     * Only trigger if the issue has one of the specified levels
     */
    levels?: Array<'fatal' | 'error' | 'warning' | 'info' | 'debug'>;
    /**
     * Only trigger if the issue is assigned to one of these users or teams (name, email or ID)
     */
    assignedTo?: Array<string>;
    /**
     * Only trigger if the issue title contains one of these substrings (case-insensitive)
     */
    titleContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface SentryIssueChangedFilters {
    /**
     * Only trigger if the issue has one of the specified priorities
     */
    priorities?: Array<'high' | 'medium' | 'low'>;
    /**
     * Only trigger if the issue is in one of the specified projects
     */
    projectSlugs?: Array<string>;
    /**
     * Only trigger if the issue has one of the specified levels
     */
    levels?: Array<'fatal' | 'error' | 'warning' | 'info' | 'debug'>;
    /**
     * Only trigger if the issue is assigned to one of these users or teams (name, email or ID)
     */
    assignedTo?: Array<string>;
    /**
     * Only trigger if the issue title contains one of these substrings (case-insensitive)
     */
    titleContains?: Array<string>;
    /**
     * Only trigger for the specified kinds of change
     */
    actions?: Array<'resolved' | 'assigned' | 'archived' | 'unresolved'>;
    [k: string]: unknown;
  }

  export interface UnionMember57 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface UnionMember58 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger if the page was moved from a space with one of these names or IDs
     */
    previousSpaces?: Array<string>;
    [k: string]: unknown;
  }

  export interface UnionMember59 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger for footer comments, inline comments, or both
     */
    locations?: Array<'footer' | 'inline'>;
    [k: string]: unknown;
  }

  export interface UnionMember60 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger if the added label has one of these values
     */
    labels?: Array<string>;
    /**
     * Only trigger if the comment contains one of these substrings
     */
    commentContains?: Array<string>;
    [k: string]: unknown;
  }

  export interface UnionMember61 {
    /**
     * Only trigger if the page is in a space with one of these names or IDs
     */
    spaces?: Array<string>;
    /**
     * Only trigger if the page title contains one of these substrings
     */
    titleContains?: Array<string>;
    /**
     * Only trigger if the removed label has one of these values
     */
    labels?: Array<string>;
    /**
     * Only trigger if the comment contains one of these substrings
     */
    commentContains?: Array<string>;
    [k: string]: unknown;
  }
}

export interface TriggerDeleteParams {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  agentId: string;
}

export interface TriggerDeleteResponse {
  deleted: true;
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
}
export declare namespace Triggers {
  export {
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
}
