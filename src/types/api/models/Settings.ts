/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BacsDebitPayments } from './BacsDebitPayments';
import type { JsonObject } from './JsonObject';
import type { SepaDebitPayments } from './SepaDebitPayments';
import type { SettingsBranding } from './SettingsBranding';
import type { SettingsCardIssuing } from './SettingsCardIssuing';
import type { SettingsCardPayments } from './SettingsCardPayments';
import type { SettingsDashboard } from './SettingsDashboard';
import type { SettingsPayments } from './SettingsPayments';
import type { SettingsPayouts } from './SettingsPayouts';
import type { StripeResponse } from './StripeResponse';
export type Settings = {
  bacsDebitPayments?: BacsDebitPayments;
  branding?: SettingsBranding;
  cardIssuing?: SettingsCardIssuing;
  cardPayments?: SettingsCardPayments;
  dashboard?: SettingsDashboard;
  payments?: SettingsPayments;
  payouts?: SettingsPayouts;
  sepaDebitPayments?: SepaDebitPayments;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
