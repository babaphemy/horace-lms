/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Order } from './Order';
import type { OrderItem } from './OrderItem';
import type { Refund } from './Refund';
import type { StripeResponse } from './StripeResponse';
export type OrderReturn = {
  amount?: number;
  created?: number;
  currency?: string;
  id?: string;
  items?: Array<OrderItem>;
  livemode?: boolean;
  object?: string;
  order?: string;
  refund?: string;
  orderObject?: Order;
  refundObject?: Refund;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
