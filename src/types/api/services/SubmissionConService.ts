/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LabSubmission } from '../models/LabSubmission';
import type { ReviewRequest } from '../models/ReviewRequest';
import type { SubmitRequest } from '../models/SubmitRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class SubmissionConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns LabSubmission OK
   * @throws ApiError
   */
  public review({
    id,
    requestBody,
  }: {
    id: string,
    requestBody: ReviewRequest,
  }): CancelablePromise<LabSubmission> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/submissions/{id}/review',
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
   * @returns LabSubmission OK
   * @throws ApiError
   */
  public own2({
    labId,
  }: {
    labId: string,
  }): CancelablePromise<LabSubmission> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/labs/{labId}/attempt/submission',
      path: {
        'labId': labId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns LabSubmission OK
   * @throws ApiError
   */
  public submit({
    labId,
    requestBody,
  }: {
    labId: string,
    requestBody: SubmitRequest,
  }): CancelablePromise<LabSubmission> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/labs/{labId}/attempt/submission',
      path: {
        'labId': labId,
      },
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
  public evidence({
    id,
    fileId,
  }: {
    id: string,
    fileId: string,
  }): CancelablePromise<Record<string, string>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/submissions/{id}/files/{fileId}',
      path: {
        'id': id,
        'fileId': fileId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
