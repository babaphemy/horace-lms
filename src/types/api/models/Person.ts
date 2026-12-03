/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { DateOfBirth } from './DateOfBirth';
import type { FutureRequirements } from './FutureRequirements';
import type { JapanAddress } from './JapanAddress';
import type { JsonObject } from './JsonObject';
import type { Relationship } from './Relationship';
import type { Requirements } from './Requirements';
import type { StripeResponse } from './StripeResponse';
import type { Verification } from './Verification';
export type Person = {
  account?: string;
  address?: Address;
  addressKana?: JapanAddress;
  addressKanji?: JapanAddress;
  created?: number;
  deleted?: boolean;
  dob?: DateOfBirth;
  email?: string;
  firstName?: string;
  firstNameKana?: string;
  firstNameKanji?: string;
  fullNameAliases?: Array<string>;
  futureRequirements?: FutureRequirements;
  gender?: string;
  id?: string;
  idNumberProvided?: boolean;
  lastName?: string;
  lastNameKana?: string;
  lastNameKanji?: string;
  maidenName?: string;
  metadata?: Record<string, string>;
  nationality?: string;
  object?: string;
  phone?: string;
  politicalExposure?: string;
  relationship?: Relationship;
  requirements?: Requirements;
  ssnLast4Provided?: boolean;
  verification?: Verification;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
