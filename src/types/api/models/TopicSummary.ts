/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LessonSummary } from './LessonSummary';
export type TopicSummary = {
  id?: string;
  courseId?: string;
  title?: string;
  description?: string;
  orderIndex?: number;
  createdOn?: string;
  updatedOn?: string;
  lessons?: Array<LessonSummary>;
};
