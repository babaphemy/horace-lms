/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type MandateOptions = {
  amount?: number;
  amountType?: string;
  description?: string;
  endDate?: number;
  interval?: string;
  intervalCount?: number;
  reference?: string;
  startDate?: number;
  supportedTypes?: Array<string>;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
