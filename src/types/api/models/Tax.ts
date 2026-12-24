/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Location } from './Location';
import type { StripeResponse } from './StripeResponse';
export type Tax = {
  automaticTax?: string;
  ipAddress?: string;
  location?: Location;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
