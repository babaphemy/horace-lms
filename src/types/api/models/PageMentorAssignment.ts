/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MentorAssignment } from './MentorAssignment';
import type { PageableObject } from './PageableObject';
import type { SortObject } from './SortObject';
export type PageMentorAssignment = {
  totalElements?: number;
  totalPages?: number;
  size?: number;
  content?: Array<MentorAssignment>;
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
};
