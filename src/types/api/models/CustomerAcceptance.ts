/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Offline } from './Offline';
import type { Online } from './Online';
import type { StripeResponse } from './StripeResponse';
export type CustomerAcceptance = {
  acceptedAt?: number;
  offline?: Offline;
  online?: Online;
  type?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
