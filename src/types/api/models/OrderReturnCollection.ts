/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { OrderReturn } from './OrderReturn';
import type { RequestOptions } from './RequestOptions';
import type { StripeResponse } from './StripeResponse';
export type OrderReturnCollection = {
  object?: string;
  data?: Array<OrderReturn>;
  hasMore?: boolean;
  url?: string;
  requestParams?: Record<string, Record<string, any>>;
  requestOptions?: RequestOptions;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
