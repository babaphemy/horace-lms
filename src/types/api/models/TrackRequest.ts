/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type TrackRequest = {
  slug: string;
  title: string;
  domain: string;
  level: string;
  duration: string;
  outcomeStatement: string;
  targetRoles: Array<string>;
  prerequisites: Array<string>;
  courseIds: Array<string>;
  competencies: Array<string>;
  capstone: string;
  prices?: Record<string, number>;
  planId?: string;
  published?: boolean;
  version?: number;
};
