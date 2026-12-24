/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CompetencyProgress } from './CompetencyProgress';
export type Progress = {
  trackId?: string;
  policyVersion?: number;
  eligible?: boolean;
  missingLabs?: Array<string>;
  capstonePassed?: boolean;
  finalExamPassed?: boolean;
  competencies?: Array<CompetencyProgress>;
};
