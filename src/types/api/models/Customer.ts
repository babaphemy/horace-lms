/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { Discount } from './Discount';
import type { InvoiceSettings } from './InvoiceSettings';
import type { JsonObject } from './JsonObject';
import type { PaymentSource } from './PaymentSource';
import type { PaymentSourceCollection } from './PaymentSourceCollection';
import type { ShippingDetails } from './ShippingDetails';
import type { StripeResponse } from './StripeResponse';
import type { SubscriptionCollection } from './SubscriptionCollection';
import type { Tax } from './Tax';
import type { TaxIdCollection } from './TaxIdCollection';
import type { TestClock } from './TestClock';
export type Customer = {
  address?: Address;
  balance?: number;
  created?: number;
  currency?: string;
  defaultSource?: string;
  deleted?: boolean;
  delinquent?: boolean;
  description?: string;
  discount?: Discount;
  email?: string;
  id?: string;
  invoicePrefix?: string;
  invoiceSettings?: InvoiceSettings;
  livemode?: boolean;
  metadata?: Record<string, string>;
  name?: string;
  nextInvoiceSequence?: number;
  object?: string;
  phone?: string;
  preferredLocales?: Array<string>;
  shipping?: ShippingDetails;
  sources?: PaymentSourceCollection;
  subscriptions?: SubscriptionCollection;
  tax?: Tax;
  taxExempt?: string;
  taxIds?: TaxIdCollection;
  testClock?: string;
  defaultSourceObject?: PaymentSource;
  testClockObject?: TestClock;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
