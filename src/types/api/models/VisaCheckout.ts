/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type VisaCheckout = {
  billingAddress?: Address;
  email?: string;
  name?: string;
  shippingAddress?: Address;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
