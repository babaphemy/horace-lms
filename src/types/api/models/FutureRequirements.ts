/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Alternative } from './Alternative';
import type { Errors } from './Errors';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type FutureRequirements = {
  alternatives?: Array<Alternative>;
  currentlyDue?: Array<string>;
  errors?: Array<Errors>;
  eventuallyDue?: Array<string>;
  pastDue?: Array<string>;
  pendingVerification?: Array<string>;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
