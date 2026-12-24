/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddInvoiceItem } from './AddInvoiceItem';
import type { AutomaticTax } from './AutomaticTax';
import type { BillingThresholds } from './BillingThresholds';
import type { Coupon } from './Coupon';
import type { InvoiceSettings } from './InvoiceSettings';
import type { JsonObject } from './JsonObject';
import type { PaymentMethod } from './PaymentMethod';
import type { PhaseItem } from './PhaseItem';
import type { StripeResponse } from './StripeResponse';
import type { TaxRate } from './TaxRate';
import type { TransferData } from './TransferData';
export type Phase = {
  addInvoiceItems?: Array<AddInvoiceItem>;
  applicationFeePercent?: number;
  automaticTax?: AutomaticTax;
  billingCycleAnchor?: string;
  billingThresholds?: BillingThresholds;
  collectionMethod?: string;
  coupon?: string;
  defaultPaymentMethod?: string;
  defaultTaxRates?: Array<TaxRate>;
  endDate?: number;
  invoiceSettings?: InvoiceSettings;
  items?: Array<PhaseItem>;
  prorationBehavior?: string;
  startDate?: number;
  transferData?: TransferData;
  trialEnd?: number;
  defaultPaymentMethodObject?: PaymentMethod;
  couponObject?: Coupon;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
