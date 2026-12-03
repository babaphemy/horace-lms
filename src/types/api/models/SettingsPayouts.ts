/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { PayoutSchedule } from './PayoutSchedule';
import type { StripeResponse } from './StripeResponse';
export type SettingsPayouts = {
  debitNegativeBalances?: boolean;
  schedule?: PayoutSchedule;
  statementDescriptor?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
