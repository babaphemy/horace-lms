/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CardDto } from '../models/CardDto';
import type { PaymentIntent } from '../models/PaymentIntent';
import type { StripeIntent } from '../models/StripeIntent';
import type { StripeRes } from '../models/StripeRes';
import type { Tranx } from '../models/Tranx';
import type { TranxDto } from '../models/TranxDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class StripeConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns TranxDto OK
   * @throws ApiError
   */
  public addTranx({
    requestBody,
  }: {
    requestBody: TranxDto,
  }): CancelablePromise<TranxDto> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/pay/tranx',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns StripeRes OK
   * @throws ApiError
   */
  public createSession({
    requestBody,
  }: {
    requestBody: CardDto,
  }): CancelablePromise<StripeRes> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/pay/session',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns TranxDto OK
   * @throws ApiError
   */
  public initPaystack({
    requestBody,
  }: {
    requestBody: TranxDto,
  }): CancelablePromise<TranxDto> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/pay/paystack',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns StripeIntent OK
   * @throws ApiError
   */
  public createIntent({
    requestBody,
  }: {
    requestBody: CardDto,
  }): CancelablePromise<StripeIntent> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/pay/intent',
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
  public stripeConf(): CancelablePromise<Record<string, string>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/pay/stripe',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns string OK
   * @throws ApiError
   */
  public getKeys(): CancelablePromise<Record<string, string>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/pay/stripe/props',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns TranxDto OK
   * @throws ApiError
   */
  public verifyPaystack({
    ref,
  }: {
    ref: string,
  }): CancelablePromise<TranxDto> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/pay/paystack-verify/{ref}',
      path: {
        'ref': ref,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns TranxDto OK
   * @throws ApiError
   */
  public getPaystackTranx({
    id,
  }: {
    id: string,
  }): CancelablePromise<TranxDto> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/pay/paystack-tranx/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Tranx OK
   * @throws ApiError
   */
  public isTranx({
    usr,
  }: {
    usr: string,
  }): CancelablePromise<Array<Tranx>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/pay/istranx/{usr}',
      path: {
        'usr': usr,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PaymentIntent OK
   * @throws ApiError
   */
  public getIntent({
    id,
  }: {
    id: string,
  }): CancelablePromise<PaymentIntent> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/pay/intent/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
