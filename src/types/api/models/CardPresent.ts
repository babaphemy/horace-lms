/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Receipt } from './Receipt';
import type { StripeResponse } from './StripeResponse';
export type CardPresent = {
  amountAuthorized?: number;
  brand?: string;
  captureBefore?: number;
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
  incrementalAuthorizationSupported?: boolean;
  issuer?: string;
  last4?: string;
  network?: string;
  overcaptureSupported?: boolean;
  readMethod?: string;
  receipt?: Receipt;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
