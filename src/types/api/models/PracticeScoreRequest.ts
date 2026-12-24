/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PracticeScoreRequest = {
  quizId?: string;
  score?: number;
  maxScore?: number;
  timeTaken?: number;
  /**
   * Unit of score/maxScore. POINTS requires a positive maxScore. Omitted units retain the existing frontend's percentage contract.
   */
  scoreUnit?: 'PERCENT' | 'POINTS';
};
