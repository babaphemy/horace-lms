/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Discount } from './Discount';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
import type { Tax } from './Tax';
export type Breakdown = {
  discounts?: Array<Discount>;
  taxes?: Array<Tax>;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
