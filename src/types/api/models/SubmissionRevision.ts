/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EvidenceFile } from './EvidenceFile';
import type { StepState } from './StepState';
import type { ValidationResult } from './ValidationResult';
export type SubmissionRevision = {
  number?: number;
  attemptRevision?: number;
  reflection?: string;
  steps?: Array<StepState>;
  files?: Array<EvidenceFile>;
  validationResults?: Array<ValidationResult>;
  submittedAt?: string;
};
