/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApplicationFee } from './ApplicationFee';
import type { BalanceTransaction } from './BalanceTransaction';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type FeeRefund = {
  amount?: number;
  balanceTransaction?: string;
  created?: number;
  currency?: string;
  fee?: string;
  id?: string;
  metadata?: Record<string, string>;
  object?: string;
  feeObject?: ApplicationFee;
  balanceTransactionObject?: BalanceTransaction;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
