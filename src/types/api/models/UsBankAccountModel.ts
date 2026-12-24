/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type UsBankAccountModel = {
  accountHolderType?: string;
  accountType?: string;
  bankName?: string;
  fingerprint?: string;
  last4?: string;
  routingNumber?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
