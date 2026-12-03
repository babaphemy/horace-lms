/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { QuestionOption } from './QuestionOption';
export type QuizQuestion = {
  id?: number;
  points?: number;
  type?: string;
  question?: string;
  options?: Array<QuestionOption>;
  correctAnswer?: string;
};
