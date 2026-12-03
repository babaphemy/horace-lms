/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Account } from './Account';
import type { BalanceTransaction } from './BalanceTransaction';
import type { Charge } from './Charge';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
import type { TransferReversalCollection } from './TransferReversalCollection';
export type Transfer = {
  amount?: number;
  amountReversed?: number;
  balanceTransaction?: string;
  created?: number;
  currency?: string;
  description?: string;
  destination?: string;
  destinationPayment?: string;
  id?: string;
  livemode?: boolean;
  metadata?: Record<string, string>;
  object?: string;
  reversals?: TransferReversalCollection;
  reversed?: boolean;
  sourceTransaction?: string;
  sourceType?: string;
  transferGroup?: string;
  destinationPaymentObject?: Charge;
  sourceTransactionObject?: Charge;
  balanceTransactionObject?: BalanceTransaction;
  destinationObject?: Account;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
