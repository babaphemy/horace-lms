/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AutomaticTax } from './AutomaticTax';
import type { BillingThresholds } from './BillingThresholds';
import type { InvoiceSettings } from './InvoiceSettings';
import type { JsonObject } from './JsonObject';
import type { PaymentMethod } from './PaymentMethod';
import type { StripeResponse } from './StripeResponse';
import type { TransferData } from './TransferData';
export type DefaultSettings = {
  applicationFeePercent?: number;
  automaticTax?: AutomaticTax;
  billingCycleAnchor?: string;
  billingThresholds?: BillingThresholds;
  collectionMethod?: string;
  defaultPaymentMethod?: string;
  invoiceSettings?: InvoiceSettings;
  transferData?: TransferData;
  defaultPaymentMethodObject?: PaymentMethod;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
