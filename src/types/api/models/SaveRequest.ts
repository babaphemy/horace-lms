/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { StepState } from './StepState';
export type SaveRequest = {
  expectedRevision: number;
  activeStepId?: string;
  steps: Array<StepState>;
};
