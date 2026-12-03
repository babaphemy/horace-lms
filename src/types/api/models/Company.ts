/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { JapanAddress } from './JapanAddress';
import type { JsonObject } from './JsonObject';
import type { OwnershipDeclaration } from './OwnershipDeclaration';
import type { StripeResponse } from './StripeResponse';
import type { Verification } from './Verification';
export type Company = {
  address?: Address;
  addressKana?: JapanAddress;
  addressKanji?: JapanAddress;
  directorsProvided?: boolean;
  executivesProvided?: boolean;
  name?: string;
  nameKana?: string;
  nameKanji?: string;
  ownershipDeclaration?: OwnershipDeclaration;
  ownersProvided?: boolean;
  phone?: string;
  structure?: string;
  taxIdProvided?: boolean;
  taxIdRegistrar?: string;
  vatIdProvided?: boolean;
  verification?: Verification;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
