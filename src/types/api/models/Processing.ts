/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Card } from './Card';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type Processing = {
  card?: Card;
  type?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
