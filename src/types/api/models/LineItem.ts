/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Discount } from './Discount';
import type { JsonObject } from './JsonObject';
import type { Price } from './Price';
import type { StripeResponse } from './StripeResponse';
import type { Tax } from './Tax';
export type LineItem = {
  amountSubtotal?: number;
  amountTotal?: number;
  currency?: string;
  deleted?: boolean;
  description?: string;
  discounts?: Array<Discount>;
  id?: string;
  object?: string;
  price?: Price;
  quantity?: number;
  taxes?: Array<Tax>;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
