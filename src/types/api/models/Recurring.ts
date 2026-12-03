/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
import type { TotalDetails } from './TotalDetails';
export type Recurring = {
  amountSubtotal?: number;
  amountTotal?: number;
  interval?: string;
  intervalCount?: number;
  totalDetails?: TotalDetails;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
