/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BalanceTransaction } from './BalanceTransaction';
import type { Charge } from './Charge';
import type { JsonObject } from './JsonObject';
import type { NextAction } from './NextAction';
import type { PaymentIntent } from './PaymentIntent';
import type { StripeResponse } from './StripeResponse';
import type { TransferReversal } from './TransferReversal';
export type Refund = {
  amount?: number;
  balanceTransaction?: string;
  charge?: string;
  created?: number;
  currency?: string;
  description?: string;
  failureBalanceTransaction?: string;
  failureReason?: string;
  id?: string;
  metadata?: Record<string, string>;
  nextAction?: NextAction;
  object?: string;
  paymentIntent?: string;
  reason?: string;
  receiptNumber?: string;
  sourceTransferReversal?: string;
  status?: string;
  transferReversal?: string;
  balanceTransactionObject?: BalanceTransaction;
  failureBalanceTransactionObject?: BalanceTransaction;
  chargeObject?: Charge;
  paymentIntentObject?: PaymentIntent;
  sourceTransferReversalObject?: TransferReversal;
  transferReversalObject?: TransferReversal;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
