/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type EvidenceDetails = {
  dueBy?: number;
  hasEvidence?: boolean;
  pastDue?: boolean;
  submissionCount?: number;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
