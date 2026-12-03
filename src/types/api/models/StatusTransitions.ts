/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type StatusTransitions = {
  canceled?: number;
  fulfiled?: number;
  paid?: number;
  returned?: number;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
