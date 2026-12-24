/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TopicProgressDetail } from './TopicProgressDetail';
export type CourseProgressResponse = {
  courseId?: string;
  email?: string;
  courseName?: string;
  thumbnail?: string;
  progressPercentage?: number;
  completedLessons?: number;
  totalLessons?: number;
  completedTopics?: number;
  totalTopics?: number;
  completed?: boolean;
  enrolledOn?: string;
  lastAccessedOn?: string;
  completedOn?: string;
  topics?: Array<TopicProgressDetail>;
  totalQuizScore?: number;
  totalMaxQuizScore?: number;
  averageQuizScorePercentage?: number;
  totalQuizzesTaken?: number;
};
