/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { RequestOptions } from './RequestOptions';
import type { StripeResponse } from './StripeResponse';
import type { Subscription } from './Subscription';
export type SubscriptionCollection = {
  object?: string;
  data?: Array<Subscription>;
  hasMore?: boolean;
  url?: string;
  requestParams?: Record<string, Record<string, any>>;
  requestOptions?: RequestOptions;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
