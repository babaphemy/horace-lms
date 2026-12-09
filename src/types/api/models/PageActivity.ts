/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Activity } from './Activity';
import type { PageableObject } from './PageableObject';
import type { SortObject } from './SortObject';
export type PageActivity = {
  totalElements?: number;
  totalPages?: number;
  size?: number;
  content?: Array<Activity>;
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
};
