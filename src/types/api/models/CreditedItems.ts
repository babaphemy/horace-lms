/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type CreditedItems = {
  invoice?: string;
  invoiceLineItems?: Array<string>;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
