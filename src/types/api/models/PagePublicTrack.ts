/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PageableObject } from './PageableObject';
import type { PublicTrack } from './PublicTrack';
import type { SortObject } from './SortObject';
export type PagePublicTrack = {
  totalElements?: number;
  totalPages?: number;
  size?: number;
  content?: Array<PublicTrack>;
  number?: number;
  sort?: SortObject;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  pageable?: PageableObject;
  empty?: boolean;
};
