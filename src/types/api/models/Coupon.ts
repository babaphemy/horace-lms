/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AppliesTo } from './AppliesTo';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type Coupon = {
  amountOff?: number;
  appliesTo?: AppliesTo;
  created?: number;
  currency?: string;
  deleted?: boolean;
  duration?: string;
  durationInMonths?: number;
  id?: string;
  livemode?: boolean;
  maxRedemptions?: number;
  metadata?: Record<string, string>;
  name?: string;
  object?: string;
  percentOff?: number;
  redeemBy?: number;
  timesRedeemed?: number;
  valid?: boolean;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
