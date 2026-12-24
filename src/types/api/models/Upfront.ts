/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { LineItemCollection } from './LineItemCollection';
import type { StripeResponse } from './StripeResponse';
import type { TotalDetails } from './TotalDetails';
export type Upfront = {
  amountSubtotal?: number;
  amountTotal?: number;
  lineItems?: LineItemCollection;
  totalDetails?: TotalDetails;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
