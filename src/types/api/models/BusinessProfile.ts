/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type BusinessProfile = {
  mcc?: string;
  name?: string;
  productDescription?: string;
  supportAddress?: Address;
  supportEmail?: string;
  supportPhone?: string;
  supportUrl?: string;
  url?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
