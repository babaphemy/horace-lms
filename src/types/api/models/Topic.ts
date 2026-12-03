/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Lesson } from './Lesson';
export type Topic = {
  id?: string;
  slug?: string;
  courseId?: string;
  title?: string;
  description?: string;
  orderIndex?: number;
  createdOn?: string;
  updatedOn?: string;
  lessons?: Array<Lesson>;
};
