/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
import type { SubscriptionItem } from './SubscriptionItem';
export type PendingUpdate = {
  billingCycleAnchor?: number;
  expiresAt?: number;
  subscriptionItems?: Array<SubscriptionItem>;
  trialEnd?: number;
  trialFromPlan?: boolean;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
