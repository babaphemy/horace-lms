/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CourseProgressResponse } from '../models/CourseProgressResponse';
import type { LessonProgress } from '../models/LessonProgress';
import type { LessonProgressRequest } from '../models/LessonProgressRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ProgressService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * Mark lesson as complete
   * Mark a lesson as 100% complete
   * @returns LessonProgress OK
   * @throws ApiError
   */
  public markLessonComplete({
    lessonId,
    topicId,
    courseId,
  }: {
    lessonId: string,
    topicId: string,
    courseId: string,
  }): CancelablePromise<LessonProgress> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/progress/mark-complete/lesson/{lessonId}',
      path: {
        'lessonId': lessonId,
      },
      query: {
        'topicId': topicId,
        'courseId': courseId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Update lesson progress
   * Track student's progress on a specific lesson
   * @returns LessonProgress OK
   * @throws ApiError
   */
  public updateLessonProgress({
    requestBody,
  }: {
    requestBody: LessonProgressRequest,
  }): CancelablePromise<LessonProgress> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/progress/lesson',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get all student progress
   * Get progress for all courses the student is enrolled in
   * @returns CourseProgressResponse OK
   * @throws ApiError
   */
  public getAllStudentProgress(): CancelablePromise<Array<CourseProgressResponse>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/progress/student',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get course progress
   * Get detailed progress for a specific course including all topics and lessons
   * @returns CourseProgressResponse OK
   * @throws ApiError
   */
  public getCourseProgress({
    courseId,
  }: {
    courseId: string,
  }): CancelablePromise<CourseProgressResponse> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/progress/course/{courseId}',
      path: {
        'courseId': courseId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get student course progress
   * @returns CourseProgressResponse OK
   * @throws ApiError
   */
  public getStudentCourseProgress({
    courseId,
    studentId,
  }: {
    courseId: string,
    studentId: string,
  }): CancelablePromise<CourseProgressResponse> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/progress/course/{courseId}/student/{studentId}',
      path: {
        'courseId': courseId,
        'studentId': studentId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get course report
   * Get bulk report for all students registered for a specific course
   * @returns CourseProgressResponse OK
   * @throws ApiError
   */
  public getCourseReport({
    courseId,
  }: {
    courseId: string,
  }): CancelablePromise<Array<CourseProgressResponse>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/progress/course/report/{courseId}',
      path: {
        'courseId': courseId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
