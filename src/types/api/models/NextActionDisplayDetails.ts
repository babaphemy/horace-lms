/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EmailSent } from './EmailSent';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type NextActionDisplayDetails = {
  emailSent?: EmailSent;
  expiresAt?: number;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
