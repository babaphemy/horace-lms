/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ModulePrerequisiteConfiguration } from '../models/ModulePrerequisiteConfiguration';
import type { ModuleState } from '../models/ModuleState';
import type { Prerequisites } from '../models/Prerequisites';
import type { TrackRecommendations } from '../models/TrackRecommendations';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class LearningPathControllerService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns ModulePrerequisiteConfiguration OK
   * @throws ApiError
   */
  public configuration({
    courseId,
  }: {
    courseId: string,
  }): CancelablePromise<ModulePrerequisiteConfiguration> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/courses/{courseId}/prerequisites',
      path: {
        'courseId': courseId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns ModulePrerequisiteConfiguration OK
   * @throws ApiError
   */
  public configure({
    courseId,
    requestBody,
  }: {
    courseId: string,
    requestBody: Prerequisites,
  }): CancelablePromise<ModulePrerequisiteConfiguration> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/courses/{courseId}/prerequisites',
      path: {
        'courseId': courseId,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns TrackRecommendations OK
   * @throws ApiError
   */
  public recommendations({
    slug,
  }: {
    slug: string,
  }): CancelablePromise<TrackRecommendations> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/{slug}/recommendations',
      path: {
        'slug': slug,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns ModuleState OK
   * @throws ApiError
   */
  public modules({
    slug,
  }: {
    slug: string,
  }): CancelablePromise<Array<ModuleState>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/{slug}/modules',
      path: {
        'slug': slug,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
