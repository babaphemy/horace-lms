/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type SupportPlan = {
  id?: string;
  name: string;
  slug: string;
  description?: string;
  features?: Array<string>;
  prices: Record<string, number>;
  durationValue?: number;
  durationUnit: 'DAYS' | 'MONTHS' | 'YEARS';
  active?: boolean;
  displayOrder?: number;
  mentorSessions?: number;
  mentorAllowancePolicy?: string;
  createdOn?: string;
  updatedOn?: string;
};
