/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ToolOutput } from './ToolOutput';
export type StepState = {
  stepId: string;
  completed?: boolean;
  notes?: string;
  links?: Array<string>;
  toolResults?: Array<ToolOutput>;
};
