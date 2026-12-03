/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Competency } from './Competency';
export type PolicyInput = {
  version?: number;
  requiredLabIds: Array<string>;
  capstoneLabId: string;
  finalQuizId?: string;
  passingPercent?: number;
  adminApproval?: boolean;
  competencies: Array<Competency>;
};
