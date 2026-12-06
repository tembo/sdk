// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import { path as __scalarPath } from '../internal/utils/path';

export class Budgets extends APIResource {
  /**
   * List budgets. Budgets count metered usage within each UTC calendar month, from the first day at 00:00 UTC inclusive to the next month start exclusive. Unused allowance does not roll over. Recorded usage blocks further work at usage checks; concurrent or in-flight work can exceed the budget.
   *
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BudgetListResponse>} List budgets
   *
   * @example
   * ```ts
   * const budget = await client.budgets.list();
   * ```
   */
  list(options?: RequestOptions): APIPromise<BudgetListResponse> {
    return this._client.get('/v1/budgets', options);
  }

  /**
   * Create a budget. Budgets count metered usage within each UTC calendar month, from the first day at 00:00 UTC inclusive to the next month start exclusive. Unused allowance does not roll over. Recorded usage blocks further work at usage checks; concurrent or in-flight work can exceed the budget.
   *
   * @param {BudgetCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BudgetCreateResponse>} Create a budget
   *
   * @example
   * ```ts
   * const budget = await client.budgets.create({
   *   target: {
   *     scope: 'workspace',
   *   },
   *   amount: 0,
   * });
   * ```
   */
  create(body: BudgetCreateParams, options?: RequestOptions): APIPromise<BudgetCreateResponse> {
    return this._client.post('/v1/budgets', { body, ...options });
  }

  /**
   * Read a budget with current usage. Budgets count metered usage within each UTC calendar month, from the first day at 00:00 UTC inclusive to the next month start exclusive. Unused allowance does not roll over. Recorded usage blocks further work at usage checks; concurrent or in-flight work can exceed the budget.
   *
   * @param {string} budgetID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BudgetRetrieveResponse>} Read a budget with current usage
   *
   * @example
   * ```ts
   * const budget = await client.budgets.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieve(budgetID: string, options?: RequestOptions): APIPromise<BudgetRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/budgets/${budgetID}`, options);
  }

  /**
   * Update a budget. Budgets count metered usage within each UTC calendar month, from the first day at 00:00 UTC inclusive to the next month start exclusive. Unused allowance does not roll over. Recorded usage blocks further work at usage checks; concurrent or in-flight work can exceed the budget.
   *
   * @param {string} budgetID
   * @param {BudgetUpdateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BudgetUpdateResponse>} Update a budget
   *
   * @example
   * ```ts
   * const budget = await client.budgets.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
   *   amount: 0,
   * });
   * ```
   */
  update(
    budgetID: string,
    body: BudgetUpdateParams,
    options?: RequestOptions,
  ): APIPromise<BudgetUpdateResponse> {
    return this._client.patch(__scalarPath`/v1/budgets/${budgetID}`, { body, ...options });
  }

  /**
   * Delete a budget. Budgets count metered usage within each UTC calendar month, from the first day at 00:00 UTC inclusive to the next month start exclusive. Unused allowance does not roll over. Recorded usage blocks further work at usage checks; concurrent or in-flight work can exceed the budget.
   *
   * @param {string} budgetID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<BudgetDeleteResponse>} Delete a budget
   *
   * @example
   * ```ts
   * const budget = await client.budgets.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  delete(budgetID: string, options?: RequestOptions): APIPromise<BudgetDeleteResponse> {
    return this._client.delete(__scalarPath`/v1/budgets/${budgetID}`, options);
  }
}

export interface BudgetListResponse {
  items: Array<BudgetListResponse.Item>;
}

export namespace BudgetListResponse {
  export interface Item {
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    id: string;
    scope: 'workspace' | 'individual' | 'team' | 'automation';
    userId: string | null;
    teamId: string | null;
    automationId: string | null;
    /**
     * Monthly budget amount for metered usage.
     * @minimum 0
     * @maximum 2147483647
     */
    amount: number;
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
}

export interface BudgetCreateParams {
  target:
    | BudgetCreateParams.UnionMember0
    | BudgetCreateParams.UnionMember1
    | BudgetCreateParams.UnionMember2
    | BudgetCreateParams.UnionMember3;
  /**
   * Monthly budget amount for metered usage.
   * @minimum 0
   * @maximum 2147483647
   */
  amount: number;
}

export namespace BudgetCreateParams {
  export interface UnionMember0 {
    scope: 'workspace';
  }

  export interface UnionMember1 {
    scope: 'individual';
    /**
     * @minLength 1
     */
    userId: string;
  }

  export interface UnionMember2 {
    scope: 'team';
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    teamId: string;
  }

  export interface UnionMember3 {
    scope: 'automation';
    /**
     * @format uuid
     * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
     */
    automationId: string;
  }
}

export interface BudgetCreateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  scope: 'workspace' | 'individual' | 'team' | 'automation';
  userId: string | null;
  teamId: string | null;
  automationId: string | null;
  /**
   * Monthly budget amount for metered usage.
   * @minimum 0
   * @maximum 2147483647
   */
  amount: number;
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

export interface BudgetRetrieveResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  scope: 'workspace' | 'individual' | 'team' | 'automation';
  userId: string | null;
  teamId: string | null;
  automationId: string | null;
  /**
   * Monthly budget amount for metered usage.
   * @minimum 0
   * @maximum 2147483647
   */
  amount: number;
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
  used: number;
  remaining: number;
  exhausted: boolean;
  state: 'eligible' | 'exhausted';
  cycle: BudgetRetrieveResponse.Cycle;
}

export namespace BudgetRetrieveResponse {
  export interface Cycle {
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    start: string;
    /**
     * @format date-time
     * @pattern ^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$
     */
    end: string;
  }
}

export interface BudgetUpdateParams {
  /**
   * Monthly budget amount for metered usage.
   * @minimum 0
   * @maximum 2147483647
   */
  amount: number;
}

export interface BudgetUpdateResponse {
  /**
   * @format uuid
   * @pattern ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$
   */
  id: string;
  scope: 'workspace' | 'individual' | 'team' | 'automation';
  userId: string | null;
  teamId: string | null;
  automationId: string | null;
  /**
   * Monthly budget amount for metered usage.
   * @minimum 0
   * @maximum 2147483647
   */
  amount: number;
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

export interface BudgetDeleteResponse {
  id: string;
  deleted: true;
}
export declare namespace Budgets {
  export {
    type BudgetListResponse as BudgetListResponse,
    type BudgetCreateResponse as BudgetCreateResponse,
    type BudgetRetrieveResponse as BudgetRetrieveResponse,
    type BudgetUpdateResponse as BudgetUpdateResponse,
    type BudgetDeleteResponse as BudgetDeleteResponse,
    type BudgetCreateParams as BudgetCreateParams,
    type BudgetUpdateParams as BudgetUpdateParams,
  };
}
