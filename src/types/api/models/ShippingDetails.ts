/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type ShippingDetails = {
  address?: Address;
  carrier?: string;
  name?: string;
  phone?: string;
  trackingNumber?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
