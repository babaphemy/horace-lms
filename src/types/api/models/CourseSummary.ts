/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CurriculumSummary } from './CurriculumSummary';
import type { PostResponse } from './PostResponse';
import type { UserResp } from './UserResp';
export type CourseSummary = {
  courseId?: string;
  courseName?: string;
  overview?: string;
  currency?: string;
  author?: UserResp;
  category?: string;
  target?: string;
  curriculum?: CurriculumSummary;
  brief?: string;
  price?: number;
  tax?: number;
  posts?: Array<PostResponse>;
  signed?: Array<Record<string, string>>;
  assetCount?: Record<string, number>;
  createdOn?: string;
  thumbnail?: string;
  updatedOn?: string;
  totalSteps?: number;
  draft?: boolean;
  registered?: boolean;
};
