/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Lab } from '../models/Lab';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class LabConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns Lab OK
   * @throws ApiError
   */
  public revision({
    courseId,
    lessonSlug,
    version,
  }: {
    courseId: string,
    lessonSlug: string,
    version: number,
  }): CancelablePromise<Lab> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/courses/{courseId}/lessons/{lessonSlug}/lab/{version}',
      path: {
        'courseId': courseId,
        'lessonSlug': lessonSlug,
        'version': version,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Lab OK
   * @throws ApiError
   */
  public put1({
    courseId,
    lessonSlug,
    version,
    requestBody,
  }: {
    courseId: string,
    lessonSlug: string,
    version: number,
    requestBody: Lab,
  }): CancelablePromise<Lab> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/courses/{courseId}/lessons/{lessonSlug}/lab/{version}',
      path: {
        'courseId': courseId,
        'lessonSlug': lessonSlug,
        'version': version,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Lab OK
   * @throws ApiError
   */
  public latest({
    courseId,
    lessonSlug,
  }: {
    courseId: string,
    lessonSlug: string,
  }): CancelablePromise<Lab> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/courses/{courseId}/lessons/{lessonSlug}/lab',
      path: {
        'courseId': courseId,
        'lessonSlug': lessonSlug,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
