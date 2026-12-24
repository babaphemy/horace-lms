/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Sku } from './Sku';
import type { StripeResponse } from './StripeResponse';
export type OrderItem = {
  amount?: number;
  currency?: string;
  description?: string;
  object?: string;
  parent?: string;
  quantity?: number;
  type?: string;
  parentObject?: Sku;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
