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
export type PhaseItem = {
  billingThresholds?: BillingThresholds;
  plan?: string;
  price?: string;
  quantity?: number;
  taxRates?: Array<TaxRate>;
  priceObject?: Price;
  planObject?: Plan;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
