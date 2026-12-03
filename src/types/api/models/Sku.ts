/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Inventory } from './Inventory';
import type { JsonObject } from './JsonObject';
import type { PackageDimensions } from './PackageDimensions';
import type { Product } from './Product';
import type { StripeResponse } from './StripeResponse';
export type Sku = {
  active?: boolean;
  attributes?: Record<string, string>;
  created?: number;
  currency?: string;
  deleted?: boolean;
  id?: string;
  image?: string;
  inventory?: Inventory;
  livemode?: boolean;
  metadata?: Record<string, string>;
  object?: string;
  packageDimensions?: PackageDimensions;
  price?: number;
  product?: string;
  updated?: number;
  productObject?: Product;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
