/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type PayoutSchedule = {
  delayDays?: number;
  interval?: string;
  monthlyAnchor?: number;
  weeklyAnchor?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
