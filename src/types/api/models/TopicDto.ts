/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LessonBase } from './LessonBase';
export type TopicDto = {
  id?: string;
  slug?: string;
  module: string;
  description: string;
  orderIndex?: number;
  lessons?: Array<LessonBase>;
  cid: string;
  createdOn?: string;
  updatedOn?: string;
};
