/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { PaymentMethodOptions } from './PaymentMethodOptions';
import type { StripeResponse } from './StripeResponse';
export type PaymentSettings = {
  paymentMethodOptions?: PaymentMethodOptions;
  paymentMethodTypes?: Array<string>;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
