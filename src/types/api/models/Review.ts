/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Charge } from './Charge';
import type { JsonObject } from './JsonObject';
import type { Location } from './Location';
import type { PaymentIntent } from './PaymentIntent';
import type { Session } from './Session';
import type { StripeResponse } from './StripeResponse';
export type Review = {
  billingZip?: string;
  charge?: string;
  closedReason?: string;
  created?: number;
  id?: string;
  ipAddress?: string;
  ipAddressLocation?: Location;
  livemode?: boolean;
  object?: string;
  open?: boolean;
  openedReason?: string;
  paymentIntent?: string;
  reason?: string;
  session?: Session;
  chargeObject?: Charge;
  paymentIntentObject?: PaymentIntent;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
