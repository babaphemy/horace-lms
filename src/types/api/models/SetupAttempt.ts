/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Account } from './Account';
import type { Application } from './Application';
import type { Customer } from './Customer';
import type { JsonObject } from './JsonObject';
import type { PaymentMethod } from './PaymentMethod';
import type { PaymentMethodDetails } from './PaymentMethodDetails';
import type { SetupIntent } from './SetupIntent';
import type { StripeError } from './StripeError';
import type { StripeResponse } from './StripeResponse';
export type SetupAttempt = {
  application?: string;
  created?: number;
  customer?: string;
  id?: string;
  livemode?: boolean;
  object?: string;
  onBehalfOf?: string;
  paymentMethod?: string;
  paymentMethodDetails?: PaymentMethodDetails;
  setupError?: StripeError;
  setupIntent?: string;
  status?: string;
  usage?: string;
  applicationObject?: Application;
  customerObject?: Customer;
  onBehalfOfObject?: Account;
  paymentMethodObject?: PaymentMethod;
  setupIntentObject?: SetupIntent;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
