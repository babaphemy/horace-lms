/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { RequestOptions } from './RequestOptions';
import type { StripeResponse } from './StripeResponse';
import type { TransferReversal } from './TransferReversal';
export type TransferReversalCollection = {
  object?: string;
  data?: Array<TransferReversal>;
  hasMore?: boolean;
  url?: string;
  requestParams?: Record<string, Record<string, any>>;
  requestOptions?: RequestOptions;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
