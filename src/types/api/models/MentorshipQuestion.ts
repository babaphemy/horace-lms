/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Attachment } from './Attachment';
export type MentorshipQuestion = {
  id?: string;
  trackId?: string;
  userId?: string;
  createdAt?: string;
  lessonId?: string;
  question?: string;
  status?: string;
  organizationId?: string;
  attemptId?: string;
  labId?: string;
  stepId?: string;
  revision?: number;
  updatedAt?: string;
  attachments?: Array<Attachment>;
};
