/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BalanceTransactionSource } from './BalanceTransactionSource';
import type { Fee } from './Fee';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type BalanceTransaction = {
  amount?: number;
  availableOn?: number;
  created?: number;
  currency?: string;
  description?: string;
  exchangeRate?: number;
  fee?: number;
  feeDetails?: Array<Fee>;
  id?: string;
  net?: number;
  object?: string;
  reportingCategory?: string;
  source?: string;
  status?: string;
  type?: string;
  sourceObject?: BalanceTransactionSource;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
