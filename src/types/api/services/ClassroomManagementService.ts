/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Appuser } from '../models/Appuser';
import type { BulkResult } from '../models/BulkResult';
import type { Classroom } from '../models/Classroom';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ClassroomManagementService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns Classroom OK
   * @throws ApiError
   */
  public read1({
    id,
  }: {
    id: string,
  }): CancelablePromise<Classroom> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/classroom/{id}',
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
  public update1({
    id,
    requestBody,
  }: {
    id: string,
    requestBody: Classroom,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/classroom/{id}',
      path: {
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
   * @returns any OK
   * @throws ApiError
   */
  public delete({
    id,
  }: {
    id: string,
  }): CancelablePromise<any> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/classroom/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Classroom OK
   * @throws ApiError
   */
  public addMemberToClass({
    classId,
    requestBody,
  }: {
    classId: string,
    requestBody: Appuser,
  }): CancelablePromise<Classroom> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/classroom/{classId}/member',
      path: {
        'classId': classId,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns BulkResult OK
   * @throws ApiError
   */
  public bulkCreate({
    requestBody,
  }: {
    requestBody: Array<Classroom>,
  }): CancelablePromise<BulkResult> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/classroom/bulk',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Classroom OK
   * @throws ApiError
   */
  public listAll(): CancelablePromise<Array<Classroom>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/classroom/',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns string OK
   * @throws ApiError
   */
  public add({
    requestBody,
  }: {
    requestBody: Classroom,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/classroom/',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
