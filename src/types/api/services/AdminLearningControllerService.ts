/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LearningCertificate } from '../models/LearningCertificate';
import type { Override } from '../models/Override';
import type { OverrideResult } from '../models/OverrideResult';
import type { Revoke } from '../models/Revoke';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class AdminLearningControllerService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns OverrideResult OK
   * @throws ApiError
   */
  public override({
    slug,
    quizId,
    userId,
    requestBody,
  }: {
    slug: string,
    quizId: string,
    userId: string,
    requestBody: Override,
  }): CancelablePromise<OverrideResult> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/admin/tracks/{slug}/quizzes/{quizId}/learners/{userId}/override',
      path: {
        'slug': slug,
        'quizId': quizId,
        'userId': userId,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns LearningCertificate OK
   * @throws ApiError
   */
  public revoke({
    slug,
    id,
    requestBody,
  }: {
    slug: string,
    id: string,
    requestBody: Revoke,
  }): CancelablePromise<LearningCertificate> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/admin/tracks/{slug}/certificates/{id}/revoke',
      path: {
        'slug': slug,
        'id': id,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
