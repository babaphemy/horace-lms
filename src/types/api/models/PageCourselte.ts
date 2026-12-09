/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Courselte } from './Courselte';
import type { PageableObject } from './PageableObject';
import type { SortObject } from './SortObject';
export type PageCourselte = {
  totalElements?: number;
  totalPages?: number;
  size?: number;
  content?: Array<Courselte>;
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
};
