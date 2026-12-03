/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { NextActionDisplayDetails } from './NextActionDisplayDetails';
import type { StripeResponse } from './StripeResponse';
export type NextAction = {
  displayDetails?: NextActionDisplayDetails;
  type?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
