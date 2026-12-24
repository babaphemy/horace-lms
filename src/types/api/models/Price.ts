/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Product } from './Product';
import type { Recurring } from './Recurring';
import type { StripeResponse } from './StripeResponse';
import type { Tier } from './Tier';
import type { TransformQuantity } from './TransformQuantity';
export type Price = {
  active?: boolean;
  billingScheme?: string;
  created?: number;
  currency?: string;
  deleted?: boolean;
  id?: string;
  livemode?: boolean;
  lookupKey?: string;
  metadata?: Record<string, string>;
  nickname?: string;
  object?: string;
  product?: string;
  recurring?: Recurring;
  taxBehavior?: string;
  tiers?: Array<Tier>;
  tiersMode?: string;
  transformQuantity?: TransformQuantity;
  type?: string;
  unitAmount?: number;
  unitAmountDecimal?: number;
  productObject?: Product;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
