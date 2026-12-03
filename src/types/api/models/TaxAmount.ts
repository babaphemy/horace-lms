/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
import type { TaxRate } from './TaxRate';
export type TaxAmount = {
  amount?: number;
  inclusive?: boolean;
  taxRate?: string;
  taxRateObject?: TaxRate;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
