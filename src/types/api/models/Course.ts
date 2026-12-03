/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Appuser } from './Appuser';
export type Course = {
  id?: string;
  author?: Appuser;
  courseName?: string;
  category?: string;
  target?: string;
  brief?: string;
  overview?: string;
  price?: number;
  tax?: number;
  createdOn?: string;
  thumbnail?: string;
  updatedOn?: string;
  totalSteps?: number;
  draft?: boolean;
  currency?: string;
  organizationId?: string;
  featured?: boolean;
};
