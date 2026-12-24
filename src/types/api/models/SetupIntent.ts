/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Account } from './Account';
import type { Application } from './Application';
import type { Customer } from './Customer';
import type { JsonObject } from './JsonObject';
import type { Mandate } from './Mandate';
import type { NextAction } from './NextAction';
import type { PaymentMethod } from './PaymentMethod';
import type { PaymentMethodOptions } from './PaymentMethodOptions';
import type { SetupAttempt } from './SetupAttempt';
import type { StripeError } from './StripeError';
import type { StripeResponse } from './StripeResponse';
export type SetupIntent = {
  application?: string;
  cancellationReason?: string;
  clientSecret?: string;
  created?: number;
  customer?: string;
  description?: string;
  id?: string;
  lastSetupError?: StripeError;
  latestAttempt?: string;
  livemode?: boolean;
  mandate?: string;
  metadata?: Record<string, string>;
  nextAction?: NextAction;
  object?: string;
  onBehalfOf?: string;
  paymentMethod?: string;
  paymentMethodOptions?: PaymentMethodOptions;
  paymentMethodTypes?: Array<string>;
  singleUseMandate?: string;
  status?: string;
  usage?: string;
  applicationObject?: Application;
  customerObject?: Customer;
  onBehalfOfObject?: Account;
  paymentMethodObject?: PaymentMethod;
  latestAttemptObject?: SetupAttempt;
  mandateObject?: Mandate;
  singleUseMandateObject?: Mandate;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
