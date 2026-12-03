/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SubscriptionCheckoutRequest } from '../models/SubscriptionCheckoutRequest';
import type { SubscriptionCheckoutResponse } from '../models/SubscriptionCheckoutResponse';
import type { SubscriptionSummary } from '../models/SubscriptionSummary';
import type { SupportPlan } from '../models/SupportPlan';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class SubscriptionConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns SupportPlan OK
   * @throws ApiError
   */
  public activePlans(): CancelablePromise<Array<SupportPlan>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/support-plans',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns SupportPlan Created
   * @throws ApiError
   */
  public savePlan({
    requestBody,
  }: {
    requestBody: SupportPlan,
  }): CancelablePromise<SupportPlan> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/support-plans',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns SubscriptionSummary OK
   * @throws ApiError
   */
  public verify({
    reference,
  }: {
    reference: string,
  }): CancelablePromise<SubscriptionSummary> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/subscriptions/payments/{reference}/verify',
      path: {
        'reference': reference,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns SubscriptionCheckoutResponse OK
   * @throws ApiError
   */
  public checkout({
    requestBody,
  }: {
    requestBody: SubscriptionCheckoutRequest,
  }): CancelablePromise<SubscriptionCheckoutResponse> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/subscriptions/checkout',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns SubscriptionSummary OK
   * @throws ApiError
   */
  public currentSubscription(): CancelablePromise<SubscriptionSummary> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/subscriptions/me',
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
