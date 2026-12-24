/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Unverified learner-reported practice telemetry, never a credential result. New records store normalized percentages in percentage and score/maxScore. Submitted raw points, when declared, are stored separately as pointsEarned/pointsPossible.
 */
export type QuizScore = {
  id?: string;
  userId?: string;
  quizId?: string;
  /**
   * Explicit reported percentage for new practice records; absent for legacy records with unknown units
   */
  readonly percentage?: number;
  readonly scoreUnit?: 'PERCENT' | 'POINTS';
  readonly pointsEarned?: number;
  readonly pointsPossible?: number;
  score?: number;
  maxScore?: number;
  timeTaken?: number;
  createdOn?: string;
  modifiedOn?: string;
  readonly verified?: boolean;
};
