/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Progress } from './Progress';
import type { TrackLearningPolicy } from './TrackLearningPolicy';
export type LearningCertificate = {
  id?: string;
  code?: string;
  userId?: string;
  trackId?: string;
  trackSlug?: string;
  trackTitle?: string;
  recipientName?: string;
  anonymised?: boolean;
  status?: string;
  policyVersion?: number;
  policySnapshot?: TrackLearningPolicy;
  eligibility?: Progress;
  createdAt?: string;
  issuedAt?: string;
  approvedBy?: string;
  revision?: number;
  revokedAt?: string;
  revokedBy?: string;
};
