/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type DeclineChargeOn = {
  avsFailure?: boolean;
  cvcFailure?: boolean;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
