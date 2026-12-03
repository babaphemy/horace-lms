/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Receipt } from './Receipt';
import type { StripeResponse } from './StripeResponse';
export type InteracPresent = {
  brand?: string;
  cardholderName?: string;
  country?: string;
  description?: string;
  emvAuthData?: string;
  expMonth?: number;
  expYear?: number;
  fingerprint?: string;
  funding?: string;
  generatedCard?: string;
  iin?: string;
  issuer?: string;
  last4?: string;
  network?: string;
  preferredLocales?: Array<string>;
  readMethod?: string;
  receipt?: Receipt;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
