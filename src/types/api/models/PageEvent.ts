/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Event } from './Event';
import type { PageableObject } from './PageableObject';
import type { SortObject } from './SortObject';
export type PageEvent = {
  totalElements?: number;
  totalPages?: number;
  size?: number;
  content?: Array<Event>;
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
};
