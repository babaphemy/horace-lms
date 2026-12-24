/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { LineItem } from './LineItem';
import type { RequestOptions } from './RequestOptions';
import type { StripeResponse } from './StripeResponse';
export type LineItemCollection = {
  object?: string;
  data?: Array<LineItem>;
  hasMore?: boolean;
  url?: string;
  requestParams?: Record<string, Record<string, any>>;
  requestOptions?: RequestOptions;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
