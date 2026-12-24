/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ReviewEvent } from './ReviewEvent';
import type { SubmissionRevision } from './SubmissionRevision';
export type LabSubmission = {
  id?: string;
  trackId?: string;
  userId?: string;
  createdAt?: string;
  lessonId?: string;
  artifactUrl?: string;
  notes?: string;
  status?: string;
  portfolioPublic?: boolean;
  portfolioCode?: string;
  attemptId?: string;
  labId?: string;
  labVersion?: number;
  revision?: number;
  reviewRoutingPolicy?: string;
  updatedAt?: string;
  revisions?: Array<SubmissionRevision>;
  reviews?: Array<ReviewEvent>;
};
