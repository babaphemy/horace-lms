/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CourseCheckoutRequest } from '../models/CourseCheckoutRequest';
import type { CourseCheckoutResponse } from '../models/CourseCheckoutResponse';
import type { RegSummary } from '../models/RegSummary';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class CoursePaymentConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns RegSummary OK
   * @throws ApiError
   */
  public verify1({
    reference,
  }: {
    reference: string,
  }): CancelablePromise<RegSummary> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course-payments/{reference}/verify',
      path: {
        'reference': reference,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns CourseCheckoutResponse OK
   * @throws ApiError
   */
  public checkout1({
    requestBody,
  }: {
    requestBody: CourseCheckoutRequest,
  }): CancelablePromise<CourseCheckoutResponse> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course-payments/checkout',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
