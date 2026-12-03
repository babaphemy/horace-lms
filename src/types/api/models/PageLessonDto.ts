/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LessonDto } from './LessonDto';
import type { PageableObject } from './PageableObject';
import type { SortObject } from './SortObject';
export type PageLessonDto = {
  totalElements?: number;
  totalPages?: number;
  size?: number;
  content?: Array<LessonDto>;
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
};
