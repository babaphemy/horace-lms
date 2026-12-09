/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PageableObject } from './PageableObject';
import type { Questionnaire } from './Questionnaire';
import type { SortObject } from './SortObject';
export type PageQuestionnaire = {
  totalElements?: number;
  totalPages?: number;
  size?: number;
  content?: Array<Questionnaire>;
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
};
