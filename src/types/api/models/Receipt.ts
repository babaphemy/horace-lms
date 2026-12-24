/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type Receipt = {
  accountType?: string;
  applicationCryptogram?: string;
  applicationPreferredName?: string;
  authorizationCode?: string;
  authorizationResponseCode?: string;
  cardholderVerificationMethod?: string;
  dedicatedFileName?: string;
  terminalVerificationResults?: string;
  transactionStatusInformation?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
