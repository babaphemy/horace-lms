/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DeleteInput } from '../models/DeleteInput';
import type { Deletion } from '../models/Deletion';
import type { OnboardingInput } from '../models/OnboardingInput';
import type { Profile } from '../models/Profile';
import type { ProfileInput } from '../models/ProfileInput';
import type { PublicQuiz } from '../models/PublicQuiz';
import type { Recommendations } from '../models/Recommendations';
import type { StreamingResponseBody } from '../models/StreamingResponseBody';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class LearnerAccountService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns Profile OK
   * @throws ApiError
   */
  public profile(): CancelablePromise<Profile> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/account/profile',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Profile OK
   * @throws ApiError
   */
  public profile1({
    requestBody,
  }: {
    requestBody: ProfileInput,
  }): CancelablePromise<Profile> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/account/profile',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Recommendations OK
   * @throws ApiError
   */
  public onboarding({
    requestBody,
  }: {
    requestBody: OnboardingInput,
  }): CancelablePromise<Recommendations> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/account/onboarding',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns string OK
   * @throws ApiError
   */
  public photo(): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/account/profile/photo',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Profile OK
   * @throws ApiError
   */
  public photo1({
    formData,
  }: {
    formData?: {
      file: Blob;
    },
  }): CancelablePromise<Profile> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/account/profile/photo',
      formData: formData,
      mediaType: 'multipart/form-data',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Recommendations OK
   * @throws ApiError
   */
  public recommendations1(): CancelablePromise<Recommendations> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/account/recommendations',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PublicQuiz OK
   * @throws ApiError
   */
  public quiz({
    domain,
  }: {
    domain: string,
  }): CancelablePromise<PublicQuiz> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/account/onboarding/quiz',
      query: {
        'domain': domain,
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
  public options(): CancelablePromise<Record<string, Record<string, any>>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/account/onboarding/options',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns StreamingResponseBody OK
   * @throws ApiError
   */
  public export({
    format = 'json',
  }: {
    format?: string,
  }): CancelablePromise<StreamingResponseBody> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/account/export',
      query: {
        'format': format,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Deletion OK
   * @throws ApiError
   */
  public delete1({
    requestBody,
  }: {
    requestBody: DeleteInput,
  }): CancelablePromise<Deletion> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/account',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
