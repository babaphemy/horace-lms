/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Appuser } from './Appuser';
import type { Course } from './Course';
export type Post = {
  id?: string;
  user?: Appuser;
  message?: string;
  createdOn?: string;
  modifiedOn?: string;
  type?: string;
  like?: number;
  share?: number;
  rating?: number;
  comments?: Array<Record<string, any>>;
  course?: Course;
};
