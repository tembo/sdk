// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';
import type * as MessagesAPI from '../messages';

export class Templates extends APIResource {
  /**
   * List reusable automation templates and their configuration requirements.
   *
   * @param {TemplateListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TemplateListResponse>} List automation templates
   *
   * @example
   * ```ts
   * const template = await client.automations.templates.list({
   *   limit: 50,
   * });
   * ```
   */
  list(
    query: TemplateListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TemplateListResponse> {
    return this._client.get('/v1/automations/templates', { query, ...options });
  }

  /**
   * Retrieve a reusable automation template by name, including its instructions and required parameters.
   *
   * @param {string} templateName
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<TemplateRetrieveResponse>} Retrieve an automation template
   *
   * @example
   * ```ts
   * const template = await client.automations.templates.retrieve('templateName');
   * ```
   */
  retrieve(templateName: string, options?: RequestOptions): APIPromise<TemplateRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/automations/templates/${templateName}`, options);
  }
}

/**
 * Conditions that determine whether the selected integration event starts the agent. Available fields depend on the integration and event type.
 */
export type TriggerFilters =
  | AtlassianIssueAddedToBoardFilters
  | AtlassianIssueAssignedToUserFilters
  | TriggerFilters.AtlassianIssueCommentCreatedFilters
  | AtlassianIssueCreatedFilters
  | AtlassianIssueLabelAddedFilters
  | AtlassianIssueStatusChangedFilters
  | AtlassianIssueUpdatedFilters
  | BitbucketPullRequestOpenedFilters
  | GithubCreateFilters
  | TriggerFilters.GithubDependabotAlertAssignedFilters
  | TriggerFilters.GithubCodeScanningAlertFilters
  | TriggerFilters.GithubSecretScanningAlertFilters
  | GithubScanningAlertAssignedFilters
  | TriggerFilters.GithubIssueAssignedFilters
  | GithubIssueClosedFilters
  | GithubIssueCommentCreatedFilters
  | GithubIssueOpenedFilters
  | TriggerFilters.GithubPullRequestClosedFilters
  | TriggerFilters.GithubPullRequestMergedFilters
  | TriggerFilters.GithubPullRequestOpenedFilters
  | TriggerFilters.GithubPullRequestReadyForReviewFilters
  | TriggerFilters.GithubPullRequestLabeledFilters
  | TriggerFilters.GithubPullRequestReviewRequestedFilters
  | TriggerFilters.GithubPullRequestReviewSubmittedFilters
  | TriggerFilters.GithubPullRequestReviewThreadFilters
  | TriggerFilters.GithubReleasePublishedFilters
  | TriggerFilters.GithubPullRequestSynchronizeFilters
  | GithubTemboPullRequestOpenedFilters
  | GithubWorkflowRunFailedFilters
  | TriggerFilters.GithubWorkflowRunCompletedFilters
  | GithubCheckSuiteCompletedFilters
  | GithubStatusFilters
  | GithubPushFilters
  | GitlabBotMergeRequestCommentFilters
  | GitlabIssueClosedFilters
  | GitlabIssueOpenedFilters
  | TriggerFilters.GitlabIssueLabelAddedFilters
  | TriggerFilters.GitlabIssueUpdatedFilters
  | GitlabMergeRequestClosedFilters
  | GitlabMergeRequestMergedFilters
  | GitlabMergeRequestOpenedFilters
  | GitlabMergeRequestUpdatedFilters
  | GitlabMergeRequestReadyForReviewFilters
  | GitlabPipelineFailedFilters
  | GitlabRefCreatedFilters
  | LinearIssueCreateFilters
  | LinearIssueLabelAddedFilters
  | LinearIssueStatusChangedFilters
  | LinearIssueUpdatedFilters
  | TriggerFilters.PagerDutyIncidentFilters
  | TriggerFilters.MsTeamsChannelMessagePostedFilters
  | TriggerFilters.SazabiIssueFilters
  | SentryIssueCreatedFilters
  | TriggerFilters.SentryIssueEventFilters
  | TriggerFilters.SentryIssueChangedFilters
  | SlackMessageReactionAddedFilters
  | SlackMessageSentInChannelFilters
  | TriggerFilters.UnionMember57
  | TriggerFilters.UnionMember58
  | TriggerFilters.UnionMember59
  | TriggerFilters.UnionMember60
  | TriggerFilters.UnionMember61
  | EmptyTriggerFilters;

export namespace TriggerFilters {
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

  export interface GithubPullRequestClosedFilters {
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
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     * @default true
     */
    temboPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestMergedFilters {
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
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     * @default true
     */
    temboPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestOpenedFilters {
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
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     * @default true
     */
    temboPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReadyForReviewFilters {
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
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     * @default true
     */
    temboPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestLabeledFilters {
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
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     * @default true
     */
    temboPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewRequestedFilters {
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
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     * @default true
     */
    temboPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewSubmittedFilters {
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
     * Enable agent for Tembo-created pull requests (enabled by default)
     * @default true
     */
    temboPrs?: boolean;
    /**
     * Trigger also for reviews submitted by Tembo (disabled by default). Replies Tembo posts to review threads never trigger.
     */
    temboReviews?: boolean;
    [k: string]: unknown;
  }

  export interface GithubPullRequestReviewThreadFilters {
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
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     * @default true
     */
    temboPrs?: boolean;
    [k: string]: unknown;
  }

  export interface GithubReleasePublishedFilters {
    /**
     * Only trigger if the release is in one of the repositories
     */
    repositories?: Array<string>;
    [k: string]: unknown;
  }

  export interface GithubPullRequestSynchronizeFilters {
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
    /**
     * Enable agent for Tembo-created pull requests (enabled by default)
     * @default true
     */
    temboPrs?: boolean;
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

export interface AtlassianIssueAddedToBoardFilters {
  /**
   * Only trigger if the issue is in one of the specified projects
   */
  projects?: Array<string>;
  /**
   * Only trigger if the issue is on one of the specified boards
   */
  boards?: Array<string>;
  /**
   * Only trigger if the issue was moved to one of the specified statuses (board columns)
   */
  statuses?: Array<string>;
  /**
   * Only trigger if the issue is assigned to one of the specified users
   */
  assignedTo?: Array<string>;
  /**
   * Only trigger if the issue has at least one of the specified labels
   */
  labels?: Array<string>;
  /**
   * Also trigger for newly created issues (not just status changes)
   */
  includeNewIssues?: boolean;
  [k: string]: unknown;
}

export interface AtlassianIssueAssignedToUserFilters {
  /**
   * Only trigger if the issue is in one of the specified projects
   */
  projects?: Array<string>;
  /**
   * Only trigger if the issue is assigned to one of the specified users
   */
  assignedTo?: Array<string>;
  /**
   * Only trigger if the issue has at least one of the specified labels
   */
  labels?: Array<string>;
  /**
   * Also trigger for newly created issues that are already assigned
   */
  includeNewIssues?: boolean;
  [k: string]: unknown;
}

export interface AtlassianIssueCreatedFilters {
  /**
   * Only trigger if the issue is in one of the specified projects
   */
  projects?: Array<string>;
  /**
   * Only trigger if the issue is assigned to one of the specified users
   */
  assignedTo?: Array<string>;
  /**
   * Only trigger for the specified issue types, such as Story, Bug, or Sub-task.
   */
  issueTypes?: Array<string>;
  /**
   * Only trigger if the issue has at least one of the specified labels
   */
  labels?: Array<string>;
  [k: string]: unknown;
}

export interface AtlassianIssueLabelAddedFilters {
  /**
   * Only trigger if the issue is in one of the specified projects
   */
  projects?: Array<string>;
  /**
   * Only trigger if the issue belongs to one of these Jira teams. Enter exact team names or team IDs (from the team profile URL).
   */
  teams?: Array<string>;
  /**
   * Only trigger if one of the specified labels was added
   */
  labels?: Array<string>;
  [k: string]: unknown;
}

export interface AtlassianIssueStatusChangedFilters {
  /**
   * Only trigger if the issue is in one of the specified projects
   */
  projects?: Array<string>;
  /**
   * Only trigger if the issue was moved to one of the specified statuses
   */
  statuses?: Array<string>;
  /**
   * Only trigger when the issue changes from one of the specified previous statuses.
   */
  previousStatuses?: Array<string>;
  /**
   * Only trigger for the specified issue types, such as Story, Bug, or Sub-task.
   */
  issueTypes?: Array<string>;
  /**
   * Only trigger if the issue is assigned to one of the specified users
   */
  assignedTo?: Array<string>;
  /**
   * Only trigger if the issue has at least one of the specified labels
   */
  labels?: Array<string>;
  [k: string]: unknown;
}

export interface AtlassianIssueUpdatedFilters {
  /**
   * Only trigger if the issue is in one of the specified projects
   */
  projects?: Array<string>;
  /**
   * Only trigger for the specified issue types, such as Story, Bug, or Sub-task.
   */
  issueTypes?: Array<string>;
  /**
   * Only trigger if the issue is assigned to one of the specified users
   */
  assignedTo?: Array<string>;
  /**
   * Only trigger if the issue has at least one of the specified labels
   */
  labels?: Array<string>;
  [k: string]: unknown;
}

export interface BitbucketPullRequestOpenedFilters {
  /**
   * Only trigger if the pull request is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger if the pull request was opened by one of the specified users
   */
  openedBy?: Array<string>;
  /**
   * Enable agent for Tembo-created pull requests (disabled by default)
   */
  temboPrs?: boolean;
  [k: string]: unknown;
}

export interface GithubCreateFilters {
  repositories?: Array<string>;
  /**
   * Only trigger for the specified Git reference type: branch or tag.
   */
  refType?: Array<'branch' | 'tag'>;
  branchNames?: Array<string>;
  tagNames?: Array<string>;
  [k: string]: unknown;
}

export interface GithubIssueClosedFilters {
  /**
   * Only trigger if the issue is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger if the issue was opened by one of the specified users
   */
  openedBy?: Array<string>;
  /**
   * Enable agent for Tembo-created issues (disabled by default)
   */
  temboIssues?: boolean;
  [k: string]: unknown;
}

export interface GithubIssueCommentCreatedFilters {
  /**
   * Only trigger if the comment is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger if the comment was created by one of the specified users
   */
  commentedBy?: Array<string>;
  /**
   * Trigger on comments on issues, pull requests, or both
   */
  commentOn?: Array<'issues' | 'pull_requests'>;
  /**
   * Only trigger if the comment contains one of these substrings
   */
  messageContains?: Array<string>;
  /**
   * For comments on pull requests, only trigger if the pull request was opened by one of the specified users. Comments on issues are not affected.
   */
  openedBy?: Array<string>;
  /**
   * Only trigger for comments on these pull requests, written as owner/repo#number. Comments on issues never match.
   */
  pullRequests?: Array<string>;
  [k: string]: unknown;
}

export interface GithubIssueOpenedFilters {
  /**
   * Only trigger if the issue is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger if the issue was opened by one of the specified users
   */
  openedBy?: Array<string>;
  /**
   * Enable agent for Tembo-created issues (disabled by default)
   */
  temboIssues?: boolean;
  [k: string]: unknown;
}

export interface GithubPullRequestClosedFilters {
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
  /**
   * Enable agent for Tembo-created pull requests (enabled by default)
   * @default true
   */
  temboPrs?: boolean;
  [k: string]: unknown;
}

export interface GithubPullRequestMergedFilters {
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
  /**
   * Enable agent for Tembo-created pull requests (enabled by default)
   * @default true
   */
  temboPrs?: boolean;
  [k: string]: unknown;
}

export interface GithubPullRequestOpenedFilters {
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
  /**
   * Enable agent for Tembo-created pull requests (enabled by default)
   * @default true
   */
  temboPrs?: boolean;
  [k: string]: unknown;
}

export interface GithubPullRequestReadyForReviewFilters {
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
  /**
   * Enable agent for Tembo-created pull requests (enabled by default)
   * @default true
   */
  temboPrs?: boolean;
  [k: string]: unknown;
}

export interface GithubPullRequestSynchronizeFilters {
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
  /**
   * Enable agent for Tembo-created pull requests (enabled by default)
   * @default true
   */
  temboPrs?: boolean;
  [k: string]: unknown;
}

export interface GithubTemboPullRequestOpenedFilters {
  /**
   * Only trigger if the pull request is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Also trigger for draft pull requests
   */
  draftPrs?: boolean;
  [k: string]: unknown;
}

export interface GithubWorkflowRunFailedFilters {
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
  [k: string]: unknown;
}

export interface GitlabBotMergeRequestCommentFilters {
  /**
   * Only trigger if the comment is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger if the comment is from one of these bot usernames
   */
  botUsernames?: Array<string>;
  [k: string]: unknown;
}

export interface GitlabIssueClosedFilters {
  /**
   * Only trigger if the issue is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger if the issue was closed by one of the specified users
   */
  closedBy?: Array<string>;
  /**
   * Enable agent for Tembo-created issues (disabled by default)
   */
  temboIssues?: boolean;
  [k: string]: unknown;
}

export interface GitlabIssueOpenedFilters {
  /**
   * Only trigger if the issue is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger if the issue was opened by one of the specified users
   */
  openedBy?: Array<string>;
  /**
   * Enable agent for Tembo-created issues (disabled by default)
   */
  temboIssues?: boolean;
  [k: string]: unknown;
}

export interface GitlabMergeRequestClosedFilters {
  /**
   * Only trigger if the merge request is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger if the merge request was closed by one of the specified users
   */
  closedBy?: Array<string>;
  /**
   * Enable agent for Tembo-created merge requests (disabled by default)
   */
  temboMrs?: boolean;
  [k: string]: unknown;
}

export interface GitlabMergeRequestMergedFilters {
  /**
   * Only trigger if the merge request is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger if the merge request was merged by one of the specified users
   */
  mergedBy?: Array<string>;
  /**
   * Enable agent for Tembo-created merge requests (disabled by default)
   */
  temboMrs?: boolean;
  [k: string]: unknown;
}

export interface GitlabMergeRequestOpenedFilters {
  /**
   * Only trigger if the merge request is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Include draft merge requests. Drafts are excluded when omitted or false.
   */
  draftMrs?: boolean;
  /**
   * Enable agent for Tembo-created merge requests (disabled by default)
   */
  temboMrs?: boolean;
  [k: string]: unknown;
}

export interface GitlabMergeRequestReadyForReviewFilters {
  /**
   * Only trigger if the merge request is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Enable agent for Tembo-created merge requests (disabled by default)
   */
  temboMrs?: boolean;
  [k: string]: unknown;
}

export interface GitlabMergeRequestUpdatedFilters {
  /**
   * Only trigger if the merge request is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger if the commits were pushed by one of the specified users
   */
  pushedBy?: Array<string>;
  /**
   * Include draft merge requests. Drafts are excluded when omitted or false.
   */
  draftMrs?: boolean;
  /**
   * Enable agent for Tembo-created merge requests (disabled by default)
   */
  temboMrs?: boolean;
  [k: string]: unknown;
}

export interface GitlabPipelineFailedFilters {
  /**
   * Only trigger if the pipeline is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger for specific branches
   */
  branches?: Array<string>;
  [k: string]: unknown;
}

export interface GitlabRefCreatedFilters {
  repositories?: Array<string>;
  /**
   * Only trigger for the specified Git reference type: branch or tag.
   */
  refType?: Array<'branch' | 'tag'>;
  branchNames?: Array<string>;
  tagNames?: Array<string>;
  [k: string]: unknown;
}

export interface LinearIssueCreateFilters {
  /**
   * Only trigger if the issue belongs to one of the specified teams
   */
  teams?: Array<string>;
  /**
   * Only trigger if the issue is in one of the specified projects
   */
  projects?: Array<string>;
  /**
   * Only trigger if the issue state type matches one of the specified types
   */
  states?: Array<string>;
  /**
   * Only trigger if the issue was opened by one of the specified users
   */
  openedBy?: Array<string>;
  /**
   * Only trigger if the issue is assigned to one of the specified users
   */
  assignedTo?: Array<string>;
  /**
   * Only trigger if the issue has at least one of the specified labels
   */
  labels?: Array<string>;
  /**
   * Enable agent for Tembo-created issues (disabled by default)
   */
  temboIssues?: boolean;
  [k: string]: unknown;
}

export interface LinearIssueLabelAddedFilters {
  /**
   * Only trigger if the issue belongs to one of the specified teams
   */
  teams?: Array<string>;
  /**
   * Only trigger if the issue is assigned to one of the specified users
   */
  assignedTo?: Array<string>;
  /**
   * Only trigger if one of the specified labels was added to the issue
   */
  labels?: Array<string>;
  [k: string]: unknown;
}

export interface LinearIssueStatusChangedFilters {
  /**
   * Only trigger if the issue belongs to one of the specified teams
   */
  teams?: Array<string>;
  /**
   * Only trigger if the issue was moved to one of the specified statuses
   */
  statuses?: Array<string>;
  /**
   * Only trigger when the issue changes from one of the specified previous statuses.
   */
  previousStatuses?: Array<string>;
  /**
   * Only trigger if the issue is assigned to one of the specified users
   */
  assignedTo?: Array<string>;
  /**
   * Only trigger if the issue has at least one of the specified labels
   */
  labels?: Array<string>;
  [k: string]: unknown;
}

export interface LinearIssueUpdatedFilters {
  /**
   * Only trigger if the issue belongs to one of the specified teams
   */
  teams?: Array<string>;
  /**
   * Only trigger if the issue state type matches one of the specified types
   */
  states?: Array<string>;
  /**
   * Only trigger if the issue is assigned to one of the specified users
   */
  assignedTo?: Array<string>;
  /**
   * Only trigger if the issue has at least one of the specified labels
   */
  labels?: Array<string>;
  /**
   * Enable agent for Tembo-updated issues (disabled by default)
   */
  temboIssues?: boolean;
  [k: string]: unknown;
}

export interface SentryIssueCreatedFilters {
  /**
   * Only trigger if the issue has one of the specified priorities
   */
  priorities?: Array<'high' | 'medium' | 'low'>;
  /**
   * Only trigger if the issue is in one of the specified projects
   */
  projectSlugs?: Array<string>;
  [k: string]: unknown;
}

export interface SlackMessageReactionAddedFilters {
  /**
   * Only trigger if one of these emoji reactions is added
   */
  emojis?: Array<string>;
  /**
   * Only trigger if the reaction is added in one of these channels
   */
  channels?: Array<string>;
  /**
   * Only trigger if the reaction is added by one of these user names
   */
  users?: Array<string>;
  [k: string]: unknown;
}

export interface SlackMessageSentInChannelFilters {
  /**
   * Only trigger if the message is sent in one of the channels
   */
  channels?: Array<string>;
  /**
   * Only trigger if the message was sent by one of these user names
   */
  users?: Array<string>;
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

export type EmptyTriggerFilters = Record<string, unknown>;

export interface GithubCheckSuiteCompletedFilters {
  /**
   * Only trigger if the check suite is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger for checks from these GitHub Apps, by name or slug. Case-insensitive; matches the whole name and * matches any characters.
   * @maxItems 100
   */
  apps?: Array<string>;
  /**
   * Only trigger for these check suite results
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
    | 'startup_failure'
  >;
  /**
   * Trigger even if the commit belongs to a draft pull request
   */
  draftPrs?: boolean;
  /**
   * Trigger also for Tembo-created pull requests (disabled by default)
   */
  temboPrs?: boolean;
  [k: string]: unknown;
}

export interface GithubStatusFilters {
  /**
   * Only trigger if the commit is in one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger for these status contexts, the names shown next to the status on GitHub. Case-insensitive; matches the whole name and * matches any characters.
   * @maxItems 100
   */
  contexts?: Array<string>;
  /**
   * Only trigger when the status changes to one of these states
   */
  states?: Array<'pending' | 'success' | 'failure' | 'error'>;
  /**
   * Trigger even if the commit belongs to a draft pull request
   */
  draftPrs?: boolean;
  /**
   * Trigger also for Tembo-created pull requests (disabled by default)
   */
  temboPrs?: boolean;
  [k: string]: unknown;
}

export interface GithubPushFilters {
  /**
   * Only trigger if the push is to one of the repositories
   */
  repositories?: Array<string>;
  /**
   * Only trigger for pushes to these branches. Defaults to the repository's default branch. Case-insensitive; matches the whole name and * matches any characters.
   * @maxItems 100
   */
  branches?: Array<string>;
  [k: string]: unknown;
}

export interface GithubScanningAlertAssignedFilters {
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

export interface TemplateListParams {
  /**
   * Continuation cursor from the previous response nextCursor. Omit for the first page; null nextCursor means there are no more pages.
   */
  cursor?:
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
   * Maximum number of items to return in one page. Use nextCursor from the response to fetch more items.
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

export interface TemplateListResponse {
  items: Array<TemplateListResponse.Item>;
  nextCursor:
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
    | 'triageNewJiraBug'
    | null;
}

export namespace TemplateListResponse {
  export interface Item {
    name:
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
    title: string;
    description: string;
    label: 'Code Review' | 'Productivity' | 'Documentation' | 'Reporting' | 'Monitoring' | 'Management';
    /**
     * Instructions for the automation as a rich-text document. Mentions can reference integrations used by the automation.
     */
    instructions: MessagesAPI.TipTapDocument;
    connectedApps: Array<string>;
    agent: string;
    artifactType?: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
    triggers?: Array<Item.Trigger>;
    schedules?: Array<string>;
    requiredParams?: Array<'repository'>;
  }

  export namespace Item {
    export interface Trigger {
      name: string;
      displayName: string;
      integrationType: string;
      /**
       * Conditions that determine whether the selected integration event starts the agent. Available fields depend on the integration and event type.
       */
      filters?:
        | AtlassianIssueAddedToBoardFilters
        | AtlassianIssueAssignedToUserFilters
        | Trigger.AtlassianIssueCommentCreatedFilters
        | AtlassianIssueCreatedFilters
        | AtlassianIssueLabelAddedFilters
        | AtlassianIssueStatusChangedFilters
        | AtlassianIssueUpdatedFilters
        | BitbucketPullRequestOpenedFilters
        | GithubCreateFilters
        | Trigger.GithubDependabotAlertAssignedFilters
        | Trigger.GithubCodeScanningAlertFilters
        | Trigger.GithubSecretScanningAlertFilters
        | GithubScanningAlertAssignedFilters
        | Trigger.GithubIssueAssignedFilters
        | GithubIssueClosedFilters
        | GithubIssueCommentCreatedFilters
        | GithubIssueOpenedFilters
        | Trigger.GithubPullRequestClosedFiltersOutput
        | Trigger.GithubPullRequestMergedFiltersOutput
        | Trigger.GithubPullRequestOpenedFiltersOutput
        | Trigger.GithubPullRequestReadyForReviewFiltersOutput
        | Trigger.GithubPullRequestLabeledFiltersOutput
        | Trigger.GithubPullRequestReviewRequestedFiltersOutput
        | Trigger.GithubPullRequestReviewSubmittedFiltersOutput
        | Trigger.GithubPullRequestReviewThreadFiltersOutput
        | Trigger.GithubReleasePublishedFilters
        | Trigger.GithubPullRequestSynchronizeFiltersOutput
        | GithubTemboPullRequestOpenedFilters
        | GithubWorkflowRunFailedFilters
        | Trigger.GithubWorkflowRunCompletedFilters
        | GithubCheckSuiteCompletedFilters
        | GithubStatusFilters
        | GithubPushFilters
        | GitlabBotMergeRequestCommentFilters
        | GitlabIssueClosedFilters
        | GitlabIssueOpenedFilters
        | Trigger.GitlabIssueLabelAddedFilters
        | Trigger.GitlabIssueUpdatedFilters
        | GitlabMergeRequestClosedFilters
        | GitlabMergeRequestMergedFilters
        | GitlabMergeRequestOpenedFilters
        | GitlabMergeRequestUpdatedFilters
        | GitlabMergeRequestReadyForReviewFilters
        | GitlabPipelineFailedFilters
        | GitlabRefCreatedFilters
        | LinearIssueCreateFilters
        | LinearIssueLabelAddedFilters
        | LinearIssueStatusChangedFilters
        | LinearIssueUpdatedFilters
        | Trigger.PagerDutyIncidentFilters
        | Trigger.MsTeamsChannelMessagePostedFilters
        | Trigger.SazabiIssueFilters
        | SentryIssueCreatedFilters
        | Trigger.SentryIssueEventFilters
        | Trigger.SentryIssueChangedFilters
        | SlackMessageReactionAddedFilters
        | SlackMessageSentInChannelFilters
        | Trigger.UnionMember57
        | Trigger.UnionMember58
        | Trigger.UnionMember59
        | Trigger.UnionMember60
        | Trigger.UnionMember61
        | EmptyTriggerFilters;
    }

    export namespace Trigger {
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
}

export interface TemplateRetrieveResponse {
  name:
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
  title: string;
  description: string;
  label: 'Code Review' | 'Productivity' | 'Documentation' | 'Reporting' | 'Monitoring' | 'Management';
  /**
   * Instructions for the automation as a rich-text document. Mentions can reference integrations used by the automation.
   */
  instructions: MessagesAPI.TipTapDocument;
  connectedApps: Array<string>;
  agent: string;
  artifactType?: 'PullRequest' | 'ToolCall' | 'Response' | 'Plan' | 'File' | 'Source' | 'Service' | null;
  triggers?: Array<TemplateRetrieveResponse.Trigger>;
  schedules?: Array<string>;
  requiredParams?: Array<'repository'>;
}

export namespace TemplateRetrieveResponse {
  export interface Trigger {
    name: string;
    displayName: string;
    integrationType: string;
    /**
     * Conditions that determine whether the selected integration event starts the agent. Available fields depend on the integration and event type.
     */
    filters?:
      | AtlassianIssueAddedToBoardFilters
      | AtlassianIssueAssignedToUserFilters
      | Trigger.AtlassianIssueCommentCreatedFilters
      | AtlassianIssueCreatedFilters
      | AtlassianIssueLabelAddedFilters
      | AtlassianIssueStatusChangedFilters
      | AtlassianIssueUpdatedFilters
      | BitbucketPullRequestOpenedFilters
      | GithubCreateFilters
      | Trigger.GithubDependabotAlertAssignedFilters
      | Trigger.GithubCodeScanningAlertFilters
      | Trigger.GithubSecretScanningAlertFilters
      | GithubScanningAlertAssignedFilters
      | Trigger.GithubIssueAssignedFilters
      | GithubIssueClosedFilters
      | GithubIssueCommentCreatedFilters
      | GithubIssueOpenedFilters
      | Trigger.GithubPullRequestClosedFiltersOutput
      | Trigger.GithubPullRequestMergedFiltersOutput
      | Trigger.GithubPullRequestOpenedFiltersOutput
      | Trigger.GithubPullRequestReadyForReviewFiltersOutput
      | Trigger.GithubPullRequestLabeledFiltersOutput
      | Trigger.GithubPullRequestReviewRequestedFiltersOutput
      | Trigger.GithubPullRequestReviewSubmittedFiltersOutput
      | Trigger.GithubPullRequestReviewThreadFiltersOutput
      | Trigger.GithubReleasePublishedFilters
      | Trigger.GithubPullRequestSynchronizeFiltersOutput
      | GithubTemboPullRequestOpenedFilters
      | GithubWorkflowRunFailedFilters
      | Trigger.GithubWorkflowRunCompletedFilters
      | GithubCheckSuiteCompletedFilters
      | GithubStatusFilters
      | GithubPushFilters
      | GitlabBotMergeRequestCommentFilters
      | GitlabIssueClosedFilters
      | GitlabIssueOpenedFilters
      | Trigger.GitlabIssueLabelAddedFilters
      | Trigger.GitlabIssueUpdatedFilters
      | GitlabMergeRequestClosedFilters
      | GitlabMergeRequestMergedFilters
      | GitlabMergeRequestOpenedFilters
      | GitlabMergeRequestUpdatedFilters
      | GitlabMergeRequestReadyForReviewFilters
      | GitlabPipelineFailedFilters
      | GitlabRefCreatedFilters
      | LinearIssueCreateFilters
      | LinearIssueLabelAddedFilters
      | LinearIssueStatusChangedFilters
      | LinearIssueUpdatedFilters
      | Trigger.PagerDutyIncidentFilters
      | Trigger.MsTeamsChannelMessagePostedFilters
      | Trigger.SazabiIssueFilters
      | SentryIssueCreatedFilters
      | Trigger.SentryIssueEventFilters
      | Trigger.SentryIssueChangedFilters
      | SlackMessageReactionAddedFilters
      | SlackMessageSentInChannelFilters
      | Trigger.UnionMember57
      | Trigger.UnionMember58
      | Trigger.UnionMember59
      | Trigger.UnionMember60
      | Trigger.UnionMember61
      | EmptyTriggerFilters;
  }

  export namespace Trigger {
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
export declare namespace Templates {
  export {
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
}
