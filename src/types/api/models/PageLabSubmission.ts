/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LabSubmission } from './LabSubmission';
import type { PageableObject } from './PageableObject';
import type { SortObject } from './SortObject';
export type PageLabSubmission = {
  totalElements?: number;
  totalPages?: number;
  size?: number;
  content?: Array<LabSubmission>;
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
};
