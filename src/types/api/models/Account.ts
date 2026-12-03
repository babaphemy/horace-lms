/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BusinessProfile } from './BusinessProfile';
import type { Capabilities } from './Capabilities';
import type { Company } from './Company';
import type { Controller } from './Controller';
import type { ExternalAccountCollection } from './ExternalAccountCollection';
import type { FutureRequirements } from './FutureRequirements';
import type { JsonObject } from './JsonObject';
import type { Person } from './Person';
import type { Requirements } from './Requirements';
import type { Settings } from './Settings';
import type { StripeResponse } from './StripeResponse';
import type { TosAcceptance } from './TosAcceptance';
export type Account = {
  businessProfile?: BusinessProfile;
  businessType?: string;
  capabilities?: Capabilities;
  chargesEnabled?: boolean;
  company?: Company;
  controller?: Controller;
  country?: string;
  created?: number;
  defaultCurrency?: string;
  deleted?: boolean;
  detailsSubmitted?: boolean;
  email?: string;
  externalAccounts?: ExternalAccountCollection;
  futureRequirements?: FutureRequirements;
  id?: string;
  individual?: Person;
  metadata?: Record<string, string>;
  object?: string;
  payoutsEnabled?: boolean;
  requirements?: Requirements;
  settings?: Settings;
  tosAcceptance?: TosAcceptance;
  type?: string;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
