/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FileLinkCollection } from './FileLinkCollection';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type File = {
  created?: number;
  expiresAt?: number;
  filename?: string;
  id?: string;
  links?: FileLinkCollection;
  object?: string;
  purpose?: string;
  size?: number;
  title?: string;
  type?: string;
  url?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
