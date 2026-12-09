/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DeliveryEstimate } from './DeliveryEstimate';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type ShippingMethod = {
  amount?: number;
  currency?: string;
  deliveryEstimate?: DeliveryEstimate;
  description?: string;
  id?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
