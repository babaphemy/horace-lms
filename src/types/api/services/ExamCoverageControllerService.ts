/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExamCatalog } from '../models/ExamCatalog';
import type { ExamCoveragePolicy } from '../models/ExamCoveragePolicy';
import type { ExamInput } from '../models/ExamInput';
import type { MappingInput } from '../models/MappingInput';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ExamCoverageControllerService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns ExamCoveragePolicy OK
   * @throws ApiError
   */
  public get({
    slug,
  }: {
    slug: string,
  }): CancelablePromise<ExamCoveragePolicy> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/{slug}/exam-mappings',
      path: {
        'slug': slug,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns ExamCoveragePolicy OK
   * @throws ApiError
   */
  public put({
    slug,
    requestBody,
  }: {
    slug: string,
    requestBody: MappingInput,
  }): CancelablePromise<ExamCoveragePolicy> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/tracks/{slug}/exam-mappings',
      path: {
        'slug': slug,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns ExamCatalog OK
   * @throws ApiError
   */
  public list({
    page,
    size = 20,
  }: {
    page?: number,
    size?: number,
  }): CancelablePromise<Array<ExamCatalog>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/exam-catalogs',
      query: {
        'page': page,
        'size': size,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns ExamCatalog Created
   * @throws ApiError
   */
  public create2({
    requestBody,
  }: {
    requestBody: ExamInput,
  }): CancelablePromise<ExamCatalog> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/exam-catalogs',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
