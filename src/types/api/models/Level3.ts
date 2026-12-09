/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { LineItem } from './LineItem';
import type { StripeResponse } from './StripeResponse';
export type Level3 = {
  customerReference?: string;
  lineItems?: Array<LineItem>;
  merchantReference?: string;
  shippingAddressZip?: string;
  shippingAmount?: number;
  shippingFromZip?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
