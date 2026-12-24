/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Appuser } from './Appuser';
export type Tranx = {
  id?: string;
  ref?: string;
  stripeId?: string;
  amount?: number;
  refundedAmount?: number;
  currency?: string;
  callback?: string;
  type?: string;
  provider?: string;
  planId?: string;
  courseId?: string;
  status?: string;
  description?: string;
  payee?: Appuser;
  detail?: Record<string, any>;
  createdOn?: string;
  modifiedOn?: string;
};
