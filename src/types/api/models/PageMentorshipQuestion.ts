/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MentorshipQuestion } from './MentorshipQuestion';
import type { PageableObject } from './PageableObject';
import type { SortObject } from './SortObject';
export type PageMentorshipQuestion = {
  totalElements?: number;
  totalPages?: number;
  size?: number;
  content?: Array<MentorshipQuestion>;
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
};
