// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';

export class Slack extends APIResource {
  /**
   * Whether a Bot has its own Slack app, and whether it can get one
   *
   * @param {string} botID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SlackRetrieveResponse>} Whether a Bot has its own Slack app, and whether it can get one
   *
   * @example
   * ```ts
   * const slack = await client.bots.slack.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieve(botID: string, options?: RequestOptions): APIPromise<SlackRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/bots/${botID}/slack`, options);
  }

  /**
   * Create a Bot's own Slack app, or reuse it, and return where to install it
   *
   * @param {string} botID
   * @param {SlackCreateParams} [body] - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SlackCreateResponse>} Create a Bot's own Slack app, or reuse it, and return where to install it
   *
   * @example
   * ```ts
   * const slack = await client.bots.slack.create('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  create(
    botID: string,
    body: SlackCreateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SlackCreateResponse> {
    return this._client.post(__scalarPath`/v1/bots/${botID}/slack`, { body, ...options });
  }

  /**
   * Delete a Bot's own Slack app
   *
   * @param {string} botID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SlackDeleteResponse>} Delete a Bot's own Slack app
   *
   * @example
   * ```ts
   * const slack = await client.bots.slack.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  delete(botID: string, options?: RequestOptions): APIPromise<SlackDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/bots/${botID}/slack`, options);
  }

  /**
   * Connect a Slack app configuration token, so the workspace's Bots can get their own Slack apps
   *
   * @param {SlackConnectConfigurationParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SlackConnectConfigurationResponse>} Connect a Slack app configuration token, so the workspace's Bots can get their own Slack apps
   *
   * @example
   * ```ts
   * const slack = await client.bots.slack.connectConfiguration({
   *   refreshToken: 'x',
   * });
   * ```
   */
  connectConfiguration(
    body: SlackConnectConfigurationParams,
    options?: RequestOptions,
  ): APIPromise<SlackConnectConfigurationResponse> {
    return this._client.put('/v1/bots/slack/app-configuration', { body, ...options });
  }

  /**
   * Finish installing a Bot's own Slack app, from the page Slack returns to, as the member who started it
   *
   * @param {SlackCompleteInstallParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SlackCompleteInstallResponse>} Finish installing a Bot's own Slack app, from the page Slack returns to, as the member who started it
   *
   * @example
   * ```ts
   * const slack = await client.bots.slack.completeInstall({
   *   code: 'x',
   *   state: 'x',
   * });
   * ```
   */
  completeInstall(
    body: SlackCompleteInstallParams,
    options?: RequestOptions,
  ): APIPromise<SlackCompleteInstallResponse> {
    return this._client.post('/v1/bots/slack/install', { body, ...options });
  }
}

export interface SlackRetrieveResponse {
  slackConnected: boolean;
  integrationId: string | null;
  teams: Array<SlackRetrieveResponse.Team>;
  canCreateApps: boolean;
  canConfigure: boolean;
  app: SlackRetrieveResponse.App | null;
}

export namespace SlackRetrieveResponse {
  export interface Team {
    integrationId: string;
    name: string;
    canConfigure: boolean;
  }

  export interface App {
    appId: string;
    installed: boolean;
  }
}

export interface SlackCreateParams {
  /**
   * @minLength 1
   */
  integrationId?: string;
}

export interface SlackCreateResponse {
  installUrl: string;
}

export interface SlackDeleteResponse {
  ok: true;
}

export interface SlackConnectConfigurationParams {
  /**
   * @minLength 1
   */
  refreshToken: string;
  /**
   * @minLength 1
   */
  integrationId?: string;
}

export interface SlackConnectConfigurationResponse {
  ok: true;
}

export interface SlackCompleteInstallParams {
  /**
   * @minLength 1
   */
  code: string;
  /**
   * @minLength 1
   */
  state: string;
}

export interface SlackCompleteInstallResponse {
  botId: string;
  organizationSlug: string;
}
export declare namespace Slack {
  export {
    type SlackRetrieveResponse as SlackRetrieveResponse,
    type SlackCreateResponse as SlackCreateResponse,
    type SlackDeleteResponse as SlackDeleteResponse,
    type SlackConnectConfigurationResponse as SlackConnectConfigurationResponse,
    type SlackCompleteInstallResponse as SlackCompleteInstallResponse,
    type SlackCreateParams as SlackCreateParams,
    type SlackConnectConfigurationParams as SlackConnectConfigurationParams,
    type SlackCompleteInstallParams as SlackCompleteInstallParams,
  };
}
