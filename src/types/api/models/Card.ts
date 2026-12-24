/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Checks } from './Checks';
import type { Installments } from './Installments';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
import type { ThreeDSecure } from './ThreeDSecure';
import type { Wallet } from './Wallet';
export type Card = {
  brand?: string;
  checks?: Checks;
  country?: string;
  description?: string;
  expMonth?: number;
  expYear?: number;
  fingerprint?: string;
  funding?: string;
  iin?: string;
  installments?: Installments;
  issuer?: string;
  last4?: string;
  mandate?: string;
  moto?: boolean;
  network?: string;
  threeDSecure?: ThreeDSecure;
  wallet?: Wallet;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
