/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type SepaDebit = {
  bankCode?: string;
  branchCode?: string;
  country?: string;
  fingerprint?: string;
  last4?: string;
  mandate?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
