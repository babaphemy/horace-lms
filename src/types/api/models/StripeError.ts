/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { PaymentIntent } from './PaymentIntent';
import type { PaymentMethod } from './PaymentMethod';
import type { PaymentSource } from './PaymentSource';
import type { SetupIntent } from './SetupIntent';
import type { StripeResponse } from './StripeResponse';
export type StripeError = {
  charge?: string;
  code?: string;
  declineCode?: string;
  docUrl?: string;
  message?: string;
  param?: string;
  paymentIntent?: PaymentIntent;
  paymentMethod?: PaymentMethod;
  paymentMethodType?: string;
  setupIntent?: SetupIntent;
  source?: PaymentSource;
  type?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
