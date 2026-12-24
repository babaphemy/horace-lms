/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ObjectiveCoverage } from './ObjectiveCoverage';
export type Coverage = {
  code?: string;
  edition?: string;
  title?: string;
  sourceUrl?: string;
  coveredObjectives?: number;
  totalObjectives?: number;
  objectives?: Array<ObjectiveCoverage>;
};
