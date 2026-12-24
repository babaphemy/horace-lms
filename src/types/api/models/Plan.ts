/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Product } from './Product';
import type { StripeResponse } from './StripeResponse';
import type { Tier } from './Tier';
import type { TransformUsage } from './TransformUsage';
export type Plan = {
  active?: boolean;
  aggregateUsage?: string;
  amount?: number;
  amountDecimal?: number;
  billingScheme?: string;
  created?: number;
  currency?: string;
  deleted?: boolean;
  id?: string;
  interval?: string;
  intervalCount?: number;
  livemode?: boolean;
  metadata?: Record<string, string>;
  nickname?: string;
  object?: string;
  product?: string;
  tiers?: Array<Tier>;
  tiersMode?: string;
  transformUsage?: TransformUsage;
  trialPeriodDays?: number;
  usageType?: string;
  productObject?: Product;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
