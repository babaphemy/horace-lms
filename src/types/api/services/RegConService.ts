/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CourseDto } from '../models/CourseDto';
import type { RegSummary } from '../models/RegSummary';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class RegConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public unregister({
    requestBody,
  }: {
    requestBody: CourseDto,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/reg/remove',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns RegSummary OK
   * @throws ApiError
   */
  public register({
    cid,
  }: {
    cid: string,
  }): CancelablePromise<RegSummary> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/reg/add/{cid}',
      path: {
        'cid': cid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns RegSummary OK
   * @throws ApiError
   */
  public getStudents({
    cid,
  }: {
    cid: string,
  }): CancelablePromise<Array<RegSummary>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/reg/students/{cid}',
      path: {
        'cid': cid,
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
  public myRegd({
    usr,
  }: {
    usr: string,
  }): CancelablePromise<Array<string>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/reg/my/{usr}',
      path: {
        'usr': usr,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public isRegd({
    usr,
    cid,
  }: {
    usr: string,
    cid: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/reg/isreg/{usr}/{cid}',
      path: {
        'usr': usr,
        'cid': cid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
