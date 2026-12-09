/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Breakdown } from './Breakdown';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type TotalDetails = {
  amountDiscount?: number;
  amountShipping?: number;
  amountTax?: number;
  breakdown?: Breakdown;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
