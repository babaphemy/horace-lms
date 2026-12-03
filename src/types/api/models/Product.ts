/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { PackageDimensions } from './PackageDimensions';
import type { StripeResponse } from './StripeResponse';
import type { TaxCode } from './TaxCode';
export type Product = {
  active?: boolean;
  attributes?: Array<string>;
  caption?: string;
  created?: number;
  deactivateOn?: Array<string>;
  deleted?: boolean;
  description?: string;
  id?: string;
  images?: Array<string>;
  livemode?: boolean;
  metadata?: Record<string, string>;
  name?: string;
  object?: string;
  packageDimensions?: PackageDimensions;
  shippable?: boolean;
  statementDescriptor?: string;
  taxCode?: string;
  type?: string;
  unitLabel?: string;
  updated?: number;
  url?: string;
  taxCodeObject?: TaxCode;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
