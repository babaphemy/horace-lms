/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExamObjective } from './ExamObjective';
export type ExamCatalog = {
  id?: string;
  organizationId?: string;
  code?: string;
  edition?: string;
  title?: string;
  sourceUrl?: string;
  objectives?: Array<ExamObjective>;
};
