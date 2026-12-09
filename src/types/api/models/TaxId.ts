/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Customer } from './Customer';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
import type { Verification } from './Verification';
export type TaxId = {
  country?: string;
  created?: number;
  customer?: string;
  deleted?: boolean;
  id?: string;
  livemode?: boolean;
  object?: string;
  type?: string;
  value?: string;
  verification?: Verification;
  customerObject?: Customer;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
