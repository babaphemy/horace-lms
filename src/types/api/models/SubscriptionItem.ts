/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BillingThresholds } from './BillingThresholds';
import type { JsonObject } from './JsonObject';
import type { Plan } from './Plan';
import type { Price } from './Price';
import type { StripeResponse } from './StripeResponse';
import type { TaxRate } from './TaxRate';
export type SubscriptionItem = {
  billingThresholds?: BillingThresholds;
  created?: number;
  deleted?: boolean;
  id?: string;
  metadata?: Record<string, string>;
  object?: string;
  plan?: Plan;
  price?: Price;
  quantity?: number;
  subscription?: string;
  taxRates?: Array<TaxRate>;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
