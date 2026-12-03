/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type Capabilities = {
  acssDebitPayments?: string;
  afterpayClearpayPayments?: string;
  auBecsDebitPayments?: string;
  bacsDebitPayments?: string;
  bancontactPayments?: string;
  bankTransferPayments?: string;
  boletoPayments?: string;
  cardIssuing?: string;
  cardPayments?: string;
  cartesBancairesPayments?: string;
  epsPayments?: string;
  fpxPayments?: string;
  giropayPayments?: string;
  grabpayPayments?: string;
  idealPayments?: string;
  jcbPayments?: string;
  klarnaPayments?: string;
  konbiniPayments?: string;
  legacyPayments?: string;
  oxxoPayments?: string;
  p24Payments?: string;
  paynowPayments?: string;
  sepaDebitPayments?: string;
  sofortPayments?: string;
  taxReportingUs1099K?: string;
  taxReportingUs1099Misc?: string;
  transfers?: string;
  usBankAccountAchPayments?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
