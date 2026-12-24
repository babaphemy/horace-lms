/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { Quote } from './Quote';
import type { StripeResponse } from './StripeResponse';
export type FromQuote = {
  isRevision?: boolean;
  quote?: string;
  quoteObject?: Quote;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
