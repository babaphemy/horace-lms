/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RubricItem } from './RubricItem';
import type { Step } from './Step';
import type { Validator } from './Validator';
export type Lab = {
  id?: string;
  courseId?: string;
  lessonId?: string;
  lessonSlug?: string;
  slug: string;
  domain?: number;
  environment: string;
  environmentType: string;
  estimatedMinutes?: number;
  objective: string;
  prerequisites: Array<string>;
  steps: Array<Step>;
  tools: Array<string>;
  fixtures?: Record<string, string>;
  deliverables: Array<string>;
  rubric: Array<RubricItem>;
  skills: Array<string>;
  validators: Array<Validator>;
  version?: number;
};
