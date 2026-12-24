/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Charge } from './Charge';
import type { JsonObject } from './JsonObject';
import type { RequestOptions } from './RequestOptions';
import type { StripeResponse } from './StripeResponse';
export type ChargeCollection = {
  object?: string;
  data?: Array<Charge>;
  hasMore?: boolean;
  url?: string;
  requestParams?: Record<string, Record<string, any>>;
  requestOptions?: RequestOptions;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
