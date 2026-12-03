/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Discount } from './Discount';
import type { DiscountAmount } from './DiscountAmount';
import type { InvoiceLineItemPeriod } from './InvoiceLineItemPeriod';
import type { JsonObject } from './JsonObject';
import type { Plan } from './Plan';
import type { Price } from './Price';
import type { ProrationDetails } from './ProrationDetails';
import type { StripeResponse } from './StripeResponse';
import type { TaxAmount } from './TaxAmount';
import type { TaxRate } from './TaxRate';
export type InvoiceLineItem = {
  amount?: number;
  currency?: string;
  description?: string;
  discountable?: boolean;
  discountAmounts?: Array<DiscountAmount>;
  discounts?: Array<string>;
  id?: string;
  invoiceItem?: string;
  livemode?: boolean;
  metadata?: Record<string, string>;
  object?: string;
  period?: InvoiceLineItemPeriod;
  plan?: Plan;
  price?: Price;
  proration?: boolean;
  prorationDetails?: ProrationDetails;
  quantity?: number;
  subscription?: string;
  subscriptionItem?: string;
  taxAmounts?: Array<TaxAmount>;
  taxRates?: Array<TaxRate>;
  type?: string;
  discountObjects?: Array<Discount>;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
