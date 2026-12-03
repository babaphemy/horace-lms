/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BalanceTransaction } from './BalanceTransaction';
import type { Charge } from './Charge';
import type { Evidence } from './Evidence';
import type { EvidenceDetails } from './EvidenceDetails';
import type { JsonObject } from './JsonObject';
import type { PaymentIntent } from './PaymentIntent';
import type { StripeResponse } from './StripeResponse';
export type Dispute = {
  amount?: number;
  balanceTransactions?: Array<BalanceTransaction>;
  charge?: string;
  created?: number;
  currency?: string;
  evidence?: Evidence;
  evidenceDetails?: EvidenceDetails;
  id?: string;
  isChargeRefundable?: boolean;
  livemode?: boolean;
  metadata?: Record<string, string>;
  networkReasonCode?: string;
  object?: string;
  paymentIntent?: string;
  reason?: string;
  status?: string;
  chargeObject?: Charge;
  paymentIntentObject?: PaymentIntent;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
