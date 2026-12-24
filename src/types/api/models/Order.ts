/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Charge } from './Charge';
import type { Customer } from './Customer';
import type { JsonObject } from './JsonObject';
import type { OrderItem } from './OrderItem';
import type { OrderReturnCollection } from './OrderReturnCollection';
import type { ShippingDetails } from './ShippingDetails';
import type { ShippingMethod } from './ShippingMethod';
import type { StatusTransitions } from './StatusTransitions';
import type { StripeResponse } from './StripeResponse';
export type Order = {
  amount?: number;
  amountReturned?: number;
  application?: string;
  applicationFee?: number;
  charge?: string;
  created?: number;
  currency?: string;
  customer?: string;
  email?: string;
  externalCouponCode?: string;
  id?: string;
  items?: Array<OrderItem>;
  livemode?: boolean;
  metadata?: Record<string, string>;
  object?: string;
  returns?: OrderReturnCollection;
  selectedShippingMethod?: string;
  shipping?: ShippingDetails;
  shippingMethods?: Array<ShippingMethod>;
  status?: string;
  statusTransitions?: StatusTransitions;
  updated?: number;
  upstreamId?: string;
  customerObject?: Customer;
  chargeObject?: Charge;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
