/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BalanceTransaction } from './BalanceTransaction';
import type { JsonObject } from './JsonObject';
import type { Refund } from './Refund';
import type { StripeResponse } from './StripeResponse';
import type { Transfer } from './Transfer';
export type TransferReversal = {
  amount?: number;
  balanceTransaction?: string;
  created?: number;
  currency?: string;
  destinationPaymentRefund?: string;
  id?: string;
  metadata?: Record<string, string>;
  object?: string;
  sourceRefund?: string;
  transfer?: string;
  balanceTransactionObject?: BalanceTransaction;
  transferObject?: Transfer;
  destinationPaymentRefundObject?: Refund;
  sourceRefundObject?: Refund;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
