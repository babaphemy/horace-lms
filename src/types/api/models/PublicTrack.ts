/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Coverage } from './Coverage';
import type { MentorSummary } from './MentorSummary';
export type PublicTrack = {
  slug?: string;
  title?: string;
  domain?: string;
  level?: string;
  duration?: string;
  outcomeStatement?: string;
  targetRoles?: Array<string>;
  prerequisites?: Array<string>;
  courseIds?: Array<string>;
  competencies?: Array<string>;
  capstone?: string;
  mentors?: Array<MentorSummary>;
  prices?: Record<string, number>;
  planId?: string;
  examCoverage?: Array<Coverage>;
};
