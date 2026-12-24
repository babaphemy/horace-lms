/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type TaxRate = {
  active?: boolean;
  country?: string;
  created?: number;
  description?: string;
  displayName?: string;
  id?: string;
  inclusive?: boolean;
  jurisdiction?: string;
  livemode?: boolean;
  metadata?: Record<string, string>;
  object?: string;
  percentage?: number;
  state?: string;
  taxType?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
