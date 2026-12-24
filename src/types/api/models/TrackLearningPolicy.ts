/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Competency } from './Competency';
export type TrackLearningPolicy = {
  id?: string;
  trackId?: string;
  organizationId?: string;
  provisionalPolicy?: string;
  requiredLabIds: Array<string>;
  capstoneLabId: string;
  finalQuizId?: string;
  approvedQuizDefinitions?: Record<string, string>;
  passingPercent?: number;
  adminApproval?: boolean;
  competencies: Array<Competency>;
  version?: number;
  issuanceReadRevision?: number;
};
