/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { MandateOptions } from './MandateOptions';
import type { StripeResponse } from './StripeResponse';
export type AcssDebit = {
  mandateOptions?: MandateOptions;
  setupFutureUsage?: string;
  verificationMethod?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
