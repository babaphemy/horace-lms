/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerAcceptance } from './CustomerAcceptance';
import type { JsonObject } from './JsonObject';
import type { MultiUse } from './MultiUse';
import type { PaymentMethod } from './PaymentMethod';
import type { PaymentMethodDetails } from './PaymentMethodDetails';
import type { SingleUse } from './SingleUse';
import type { StripeResponse } from './StripeResponse';
export type Mandate = {
  customerAcceptance?: CustomerAcceptance;
  id?: string;
  livemode?: boolean;
  multiUse?: MultiUse;
  object?: string;
  paymentMethod?: string;
  paymentMethodDetails?: PaymentMethodDetails;
  singleUse?: SingleUse;
  status?: string;
  type?: string;
  paymentMethodObject?: PaymentMethod;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
