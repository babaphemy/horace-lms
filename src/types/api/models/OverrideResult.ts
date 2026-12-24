/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CertificateReview } from './CertificateReview';
export type OverrideResult = {
  id?: string;
  userId?: string;
  quizId?: string;
  definitionHash?: string;
  percent?: number;
  updatedAt?: string;
  attempts?: number;
  lastAttemptAt?: string;
  revision?: number;
  gradeOverride?: boolean;
  certificateReview?: CertificateReview;
};
