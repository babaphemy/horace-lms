/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Project } from '../models/Project';
import type { PublicProject } from '../models/PublicProject';
import type { Visibility } from '../models/Visibility';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PortfolioControllerService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns Project OK
   * @throws ApiError
   */
  public visibility({
    id,
    requestBody,
  }: {
    id: string,
    requestBody: Visibility,
  }): CancelablePromise<Project> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/portfolio/{id}/visibility',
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
   * @returns Project OK
   * @throws ApiError
   */
  public own4({
    page,
  }: {
    page?: number,
  }): CancelablePromise<Array<Project>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/portfolio',
      query: {
        'page': page,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Project OK
   * @throws ApiError
   */
  public own5({
    page,
  }: {
    page?: number,
  }): CancelablePromise<Array<Project>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/submissions',
      query: {
        'page': page,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PublicProject OK
   * @throws ApiError
   */
  public published({
    code,
  }: {
    code: string,
  }): CancelablePromise<PublicProject> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/portfolio/projects/{code}',
      path: {
        'code': code,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
