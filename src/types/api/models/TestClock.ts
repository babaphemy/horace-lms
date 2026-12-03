/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type TestClock = {
  created?: number;
  deleted?: boolean;
  deletesAfter?: number;
  frozenTime?: number;
  id?: string;
  livemode?: boolean;
  name?: string;
  object?: string;
  status?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
