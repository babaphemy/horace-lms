/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Account } from './Account';
import type { Application } from './Application';
import type { BalanceTransaction } from './BalanceTransaction';
import type { Charge } from './Charge';
import type { FeeRefundCollection } from './FeeRefundCollection';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type ApplicationFee = {
  account?: string;
  amount?: number;
  amountRefunded?: number;
  application?: string;
  balanceTransaction?: string;
  charge?: string;
  created?: number;
  currency?: string;
  id?: string;
  livemode?: boolean;
  object?: string;
  originatingTransaction?: string;
  refunded?: boolean;
  refunds?: FeeRefundCollection;
  applicationObject?: Application;
  balanceTransactionObject?: BalanceTransaction;
  chargeObject?: Charge;
  accountObject?: Account;
  originatingTransactionObject?: Charge;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
