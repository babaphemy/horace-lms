/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SupportPlan } from './SupportPlan';
export type SubscriptionSummary = {
  id?: string;
  plan?: SupportPlan;
  status?: 'PENDING' | 'ACTIVE' | 'EXPIRED' | 'CANCELLED';
  startedAt?: string;
  expiresAt?: string;
  active?: boolean;
};
