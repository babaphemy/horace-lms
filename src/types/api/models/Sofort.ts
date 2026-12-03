/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Mandate } from './Mandate';
import type { PaymentMethod } from './PaymentMethod';
import type { StripeResponse } from './StripeResponse';
export type Sofort = {
  bankCode?: string;
  bankName?: string;
  bic?: string;
  country?: string;
  generatedSepaDebit?: string;
  generatedSepaDebitMandate?: string;
  ibanLast4?: string;
  preferredLanguage?: string;
  verifiedName?: string;
  generatedSepaDebitObject?: PaymentMethod;
  generatedSepaDebitMandateObject?: Mandate;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
