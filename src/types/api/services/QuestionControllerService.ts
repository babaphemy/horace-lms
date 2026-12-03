/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Attachment } from '../models/Attachment';
import type { Create } from '../models/Create';
import type { LearnerNotice } from '../models/LearnerNotice';
import type { MentorshipQuestion } from '../models/MentorshipQuestion';
import type { QuestionMessage } from '../models/QuestionMessage';
import type { Reply } from '../models/Reply';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class QuestionControllerService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns any OK
   * @throws ApiError
   */
  public read({
    id,
  }: {
    id: string,
  }): CancelablePromise<Record<string, any>> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/notifications/{id}/read',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns MentorshipQuestion OK
   * @throws ApiError
   */
  public own1({
    page,
  }: {
    page?: number,
  }): CancelablePromise<Array<MentorshipQuestion>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/questions',
      query: {
        'page': page,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns MentorshipQuestion OK
   * @throws ApiError
   */
  public create1({
    requestBody,
  }: {
    requestBody: Create,
  }): CancelablePromise<MentorshipQuestion> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/questions',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns QuestionMessage OK
   * @throws ApiError
   */
  public messages({
    id,
    page,
  }: {
    id: string,
    page?: number,
  }): CancelablePromise<Array<QuestionMessage>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/questions/{id}/messages',
      path: {
        'id': id,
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
   * @returns QuestionMessage OK
   * @throws ApiError
   */
  public reply({
    id,
    requestBody,
  }: {
    id: string,
    requestBody: Reply,
  }): CancelablePromise<QuestionMessage> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/questions/{id}/messages',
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
   * @returns Attachment OK
   * @throws ApiError
   */
  public upload({
    id,
    formData,
  }: {
    id: string,
    formData?: {
      file: Blob;
    },
  }): CancelablePromise<Attachment> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/questions/{id}/files',
      path: {
        'id': id,
      },
      formData: formData,
      mediaType: 'multipart/form-data',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns MentorshipQuestion OK
   * @throws ApiError
   */
  public get1({
    id,
  }: {
    id: string,
  }): CancelablePromise<MentorshipQuestion> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/questions/{id}',
      path: {
        'id': id,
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
  public download({
    id,
    fileId,
  }: {
    id: string,
    fileId: string,
  }): CancelablePromise<Record<string, any>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/questions/{id}/files/{fileId}',
      path: {
        'id': id,
        'fileId': fileId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns LearnerNotice OK
   * @throws ApiError
   */
  public notices({
    page,
  }: {
    page?: number,
  }): CancelablePromise<Array<LearnerNotice>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/notifications',
      query: {
        'page': page,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
