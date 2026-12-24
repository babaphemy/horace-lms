/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TopicDto } from './TopicDto';
import type { UserResp } from './UserResp';
export type CourseDetail = {
  id?: string;
  courseName?: string;
  brief?: string;
  overview?: string;
  category?: string;
  target?: string;
  price?: number;
  tax?: number;
  currency?: string;
  thumbnail?: string;
  draft?: boolean;
  createdOn?: string;
  updatedOn?: string;
  totalSteps?: number;
  author?: UserResp;
  topics?: Array<TopicDto>;
};
