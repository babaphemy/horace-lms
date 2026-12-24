/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FileLink } from './FileLink';
import type { JsonObject } from './JsonObject';
import type { RequestOptions } from './RequestOptions';
import type { StripeResponse } from './StripeResponse';
export type FileLinkCollection = {
  object?: string;
  data?: Array<FileLink>;
  hasMore?: boolean;
  url?: string;
  requestParams?: Record<string, Record<string, any>>;
  requestOptions?: RequestOptions;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
