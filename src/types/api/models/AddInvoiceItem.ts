/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Price } from './Price';
import type { StripeResponse } from './StripeResponse';
import type { TaxRate } from './TaxRate';
export type AddInvoiceItem = {
  price?: string;
  quantity?: number;
  taxRates?: Array<TaxRate>;
  priceObject?: Price;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
