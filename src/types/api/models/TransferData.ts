/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Account } from './Account';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type TransferData = {
  amount?: number;
  destination?: string;
  destinationObject?: Account;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
