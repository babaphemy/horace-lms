/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { EvidenceFile } from '../models/EvidenceFile';
import type { LabAttempt } from '../models/LabAttempt';
import type { SaveRequest } from '../models/SaveRequest';
import type { SaveResult } from '../models/SaveResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class LabAttemptConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns LabAttempt OK
   * @throws ApiError
   */
  public get1({
    labId,
  }: {
    labId: string,
  }): CancelablePromise<LabAttempt> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/labs/{labId}/attempt',
      path: {
        'labId': labId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns SaveResult OK
   * @throws ApiError
   */
  public save({
    labId,
    requestBody,
  }: {
    labId: string,
    requestBody: SaveRequest,
  }): CancelablePromise<SaveResult> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/labs/{labId}/attempt',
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
   * @returns EvidenceFile OK
   * @throws ApiError
   */
  public upload1({
    labId,
    stepId,
    formData,
  }: {
    labId: string,
    stepId: string,
    formData?: {
      file: Blob;
    },
  }): CancelablePromise<EvidenceFile> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/labs/{labId}/attempt/files',
      path: {
        'labId': labId,
      },
      query: {
        'stepId': stepId,
      },
      formData: formData,
      mediaType: 'multipart/form-data',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns string OK
   * @throws ApiError
   */
  public download1({
    labId,
    fileId,
  }: {
    labId: string,
    fileId: string,
  }): CancelablePromise<Record<string, string>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/labs/{labId}/attempt/files/{fileId}',
      path: {
        'labId': labId,
        'fileId': fileId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
