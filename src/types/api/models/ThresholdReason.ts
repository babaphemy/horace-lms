/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
import type { ThresholdItemReason } from './ThresholdItemReason';
export type ThresholdReason = {
  amountGte?: number;
  itemReasons?: Array<ThresholdItemReason>;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
