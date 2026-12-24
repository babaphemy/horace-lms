/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type Relationship = {
  director?: boolean;
  executive?: boolean;
  owner?: boolean;
  percentOwnership?: number;
  representative?: boolean;
  title?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
