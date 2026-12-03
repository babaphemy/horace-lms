/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Batch } from '../models/Batch';
import type { Complete } from '../models/Complete';
import type { DraftInput } from '../models/DraftInput';
import type { DraftView } from '../models/DraftView';
import type { ImportBatch } from '../models/ImportBatch';
import type { Session } from '../models/Session';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class AccountDraftControllerService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns DraftView OK
   * @throws ApiError
   */
  public save1({
    clientId,
    requestBody,
  }: {
    clientId: string,
    requestBody: DraftInput,
  }): CancelablePromise<DraftView> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/account/drafts/{clientId}',
      path: {
        'clientId': clientId,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Session OK
   * @throws ApiError
   */
  public complete({
    requestBody,
  }: {
    requestBody: Complete,
  }): CancelablePromise<Session> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/account/migrations/complete',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Batch OK
   * @throws ApiError
   */
  public batch({
    requestBody,
  }: {
    requestBody: ImportBatch,
  }): CancelablePromise<Batch> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/account/migrations/batches',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns DraftView OK
   * @throws ApiError
   */
  public shared({
    slug,
    page,
  }: {
    slug: string,
    page?: number,
  }): CancelablePromise<Array<DraftView>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/mentor/tracks/{slug}/drafts',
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
   * @returns any OK
   * @throws ApiError
   */
  public state({
    deviceId,
  }: {
    deviceId: string,
  }): CancelablePromise<Record<string, Record<string, any>>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/account/migrations',
      query: {
        'deviceId': deviceId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns DraftView OK
   * @throws ApiError
   */
  public own6({
    page,
  }: {
    page?: number,
  }): CancelablePromise<Array<DraftView>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/account/drafts',
      query: {
        'page': page,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns DraftView OK
   * @throws ApiError
   */
  public get3({
    id,
  }: {
    id: string,
  }): CancelablePromise<DraftView> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/account/drafts/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
