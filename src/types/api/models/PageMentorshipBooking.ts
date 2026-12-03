/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MentorshipBooking } from './MentorshipBooking';
import type { PageableObject } from './PageableObject';
import type { SortObject } from './SortObject';
export type PageMentorshipBooking = {
  totalElements?: number;
  totalPages?: number;
  size?: number;
  content?: Array<MentorshipBooking>;
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
};
