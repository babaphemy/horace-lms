/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DeclineChargeOn } from './DeclineChargeOn';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type SettingsCardPayments = {
  declineOn?: DeclineChargeOn;
  statementDescriptorPrefix?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
