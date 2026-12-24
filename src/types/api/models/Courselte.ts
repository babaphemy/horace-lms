/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurriculumMap } from './CurriculumMap';
import type { PostResponse } from './PostResponse';
export type Courselte = {
  author?: string;
  authorRole?: string;
  authorCompany?: string;
  id?: string;
  courseName?: string;
  brief?: string;
  overview?: string;
  createdOn?: string;
  updatedOn?: string;
  thumbnail?: string;
  category?: string;
  currency?: string;
  totalSteps?: number;
  activeStep?: number;
  students?: number;
  curriculum?: CurriculumMap;
  draft?: boolean;
  cost?: number;
  posts?: Array<PostResponse>;
};
