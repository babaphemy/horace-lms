/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AmexExpressCheckout } from './AmexExpressCheckout';
import type { ApplePay } from './ApplePay';
import type { GooglePay } from './GooglePay';
import type { JsonObject } from './JsonObject';
import type { Masterpass } from './Masterpass';
import type { SamsungPay } from './SamsungPay';
import type { StripeResponse } from './StripeResponse';
import type { VisaCheckout } from './VisaCheckout';
export type Wallet = {
  amexExpressCheckout?: AmexExpressCheckout;
  applePay?: ApplePay;
  dynamicLast4?: string;
  googlePay?: GooglePay;
  masterpass?: Masterpass;
  samsungPay?: SamsungPay;
  type?: string;
  visaCheckout?: VisaCheckout;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
