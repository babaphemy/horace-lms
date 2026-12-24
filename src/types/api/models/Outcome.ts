/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Rule } from './Rule';
import type { StripeResponse } from './StripeResponse';
export type Outcome = {
  networkStatus?: string;
  reason?: string;
  riskLevel?: string;
  riskScore?: number;
  rule?: string;
  sellerMessage?: string;
  type?: string;
  ruleObject?: Rule;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
