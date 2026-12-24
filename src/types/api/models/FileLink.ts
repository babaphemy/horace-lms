/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { File } from './File';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type FileLink = {
  created?: number;
  expired?: boolean;
  expiresAt?: number;
  file?: string;
  id?: string;
  livemode?: boolean;
  metadata?: Record<string, string>;
  object?: string;
  url?: string;
  fileObject?: File;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
