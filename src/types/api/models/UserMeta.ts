/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Appuser } from './Appuser';
import type { Onboarding } from './Onboarding';
export type UserMeta = {
  id?: string;
  user?: Appuser;
  onboarding?: Onboarding;
  general?: Record<string, any>;
  contact?: Record<string, any>;
  modifiedOn?: string;
  group?: Record<string, any>;
  courses?: Array<string>;
  friends?: Record<string, any>;
};
