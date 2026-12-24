/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Answers } from '../models/Answers';
import type { Approval } from '../models/Approval';
import type { LearningCertificate } from '../models/LearningCertificate';
import type { PolicyRequest } from '../models/PolicyRequest';
import type { Progress } from '../models/Progress';
import type { ProvisionalRequest } from '../models/ProvisionalRequest';
import type { TrackLearningPolicy } from '../models/TrackLearningPolicy';
import type { VerifiedQuizResult } from '../models/VerifiedQuizResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class LearningControllerService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns TrackLearningPolicy OK
   * @throws ApiError
   */
  public policy({
    slug,
  }: {
    slug: string,
  }): CancelablePromise<TrackLearningPolicy> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/{slug}/learning-policy',
      path: {
        'slug': slug,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns TrackLearningPolicy OK
   * @throws ApiError
   */
  public policy1({
    slug,
    requestBody,
  }: {
    slug: string,
    requestBody: PolicyRequest,
  }): CancelablePromise<TrackLearningPolicy> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/tracks/{slug}/learning-policy',
      path: {
        'slug': slug,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns VerifiedQuizResult OK
   * @throws ApiError
   */
  public grade({
    slug,
    quizId,
    requestBody,
  }: {
    slug: string,
    quizId: string,
    requestBody: Answers,
  }): CancelablePromise<VerifiedQuizResult> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/tracks/{slug}/quizzes/{quizId}/grade',
      path: {
        'slug': slug,
        'quizId': quizId,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns TrackLearningPolicy OK
   * @throws ApiError
   */
  public provisional({
    slug,
    requestBody,
  }: {
    slug: string,
    requestBody: ProvisionalRequest,
  }): CancelablePromise<TrackLearningPolicy> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/tracks/{slug}/learning-policy/provisional',
      path: {
        'slug': slug,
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
  public approve({
    slug,
    id,
    requestBody,
  }: {
    slug: string,
    id: string,
    requestBody: Approval,
  }): CancelablePromise<LearningCertificate> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/tracks/{slug}/certificates/{id}/approve',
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
  /**
   * @returns LearningCertificate OK
   * @throws ApiError
   */
  public own({
    slug,
  }: {
    slug: string,
  }): CancelablePromise<LearningCertificate> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/{slug}/certificate',
      path: {
        'slug': slug,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns LearningCertificate OK
   * @throws ApiError
   */
  public issue({
    slug,
  }: {
    slug: string,
  }): CancelablePromise<LearningCertificate> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/tracks/{slug}/certificate',
      path: {
        'slug': slug,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns any OK
   * @throws ApiError
   */
  public questions({
    slug,
    quizId,
  }: {
    slug: string,
    quizId: string,
  }): CancelablePromise<Record<string, Record<string, any>>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/{slug}/quizzes/{quizId}/questions',
      path: {
        'slug': slug,
        'quizId': quizId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns string OK
   * @throws ApiError
   */
  public answerKey({
    slug,
    quizId,
  }: {
    slug: string,
    quizId: string,
  }): CancelablePromise<Record<string, string>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/{slug}/quizzes/{quizId}/answer-key',
      path: {
        'slug': slug,
        'quizId': quizId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns LearningCertificate OK
   * @throws ApiError
   */
  public pending({
    slug,
    page,
  }: {
    slug: string,
    page?: number,
  }): CancelablePromise<Array<LearningCertificate>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/{slug}/certificates/pending',
      path: {
        'slug': slug,
      },
      query: {
        'page': page,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Progress OK
   * @throws ApiError
   */
  public skills({
    trackId,
  }: {
    trackId: string,
  }): CancelablePromise<Progress> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/progress/skills',
      query: {
        'trackId': trackId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns any OK
   * @throws ApiError
   */
  public verify2({
    code,
  }: {
    code: string,
  }): CancelablePromise<Record<string, Record<string, any>>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/certificates/verify/{code}',
      path: {
        'code': code,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
