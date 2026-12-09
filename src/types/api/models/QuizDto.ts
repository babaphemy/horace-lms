/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { QuizContent } from './QuizContent';
export type QuizDto = {
  id?: string;
  title?: string;
  description?: string;
  lessonId?: string;
  timeLimit?: number;
  passingScore?: number;
  questionsCount?: number;
  createdOn?: string;
  modifiedOn?: string;
  content?: QuizContent;
};
