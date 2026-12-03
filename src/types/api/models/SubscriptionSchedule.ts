/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurrentPhase } from './CurrentPhase';
import type { Customer } from './Customer';
import type { DefaultSettings } from './DefaultSettings';
import type { JsonObject } from './JsonObject';
import type { Phase } from './Phase';
import type { StripeResponse } from './StripeResponse';
import type { Subscription } from './Subscription';
import type { TestClock } from './TestClock';
export type SubscriptionSchedule = {
  canceledAt?: number;
  completedAt?: number;
  created?: number;
  currentPhase?: CurrentPhase;
  customer?: string;
  defaultSettings?: DefaultSettings;
  endBehavior?: string;
  id?: string;
  livemode?: boolean;
  metadata?: Record<string, string>;
  object?: string;
  phases?: Array<Phase>;
  releasedAt?: number;
  releasedSubscription?: string;
  status?: string;
  subscription?: string;
  testClock?: string;
  customerObject?: Customer;
  subscriptionObject?: Subscription;
  testClockObject?: TestClock;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
