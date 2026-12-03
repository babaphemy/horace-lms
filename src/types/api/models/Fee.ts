/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type Fee = {
  amount?: number;
  application?: string;
  currency?: string;
  description?: string;
  type?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
