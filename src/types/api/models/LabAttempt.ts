/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EvidenceFile } from './EvidenceFile';
import type { StepState } from './StepState';
export type LabAttempt = {
  id?: string;
  userId?: string;
  labId?: string;
  labVersion?: number;
  status?: string;
  activeStepId?: string;
  steps?: Array<StepState>;
  files?: Array<EvidenceFile>;
  revision?: number;
  createdAt?: string;
  updatedAt?: string;
};
