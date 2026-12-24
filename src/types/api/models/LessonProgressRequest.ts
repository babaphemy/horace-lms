/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type LessonProgressRequest = {
  lessonId: string;
  topicId: string;
  courseId: string;
  progressPercentage?: number;
  watchTimeSeconds?: number;
  totalDurationSeconds?: number;
  completed?: boolean;
};
