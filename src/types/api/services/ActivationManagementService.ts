/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ActivatePay } from '../models/ActivatePay';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ActivationManagementService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns ActivatePay OK
   * @throws ApiError
   */
  public addNew({
    requestBody,
  }: {
    requestBody: ActivatePay,
  }): CancelablePromise<ActivatePay> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/activation/new',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns ActivatePay OK
   * @throws ApiError
   */
  public getById({
    id,
  }: {
    id: string,
  }): CancelablePromise<ActivatePay> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activation/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns ActivatePay OK
   * @throws ApiError
   */
  public getBySchoolId({
    schoolId,
  }: {
    schoolId: string,
  }): CancelablePromise<Array<ActivatePay>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activation/school/{schoolId}',
      path: {
        'schoolId': schoolId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns ActivatePay OK
   * @throws ApiError
   */
  public getAllActivations(): CancelablePromise<Array<ActivatePay>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activation/all',
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
