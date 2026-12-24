/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Profile } from '../models/Profile';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PublicLearnerProfilesService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns Profile OK
   * @throws ApiError
   */
  public profile2({
    id,
  }: {
    id: string,
  }): CancelablePromise<Profile> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/profiles/{id}',
      path: {
        'id': id,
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
  public photo2({
    id,
  }: {
    id: string,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/profiles/{id}/photo',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
