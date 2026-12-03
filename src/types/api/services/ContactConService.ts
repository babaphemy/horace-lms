/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Contact } from '../models/Contact';
import type { PageQuestionnaire } from '../models/PageQuestionnaire';
import type { Questionnaire } from '../models/Questionnaire';
import type { Userdto } from '../models/Userdto';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ContactConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns string OK
   * @throws ApiError
   */
  public newForm({
    requestBody,
  }: {
    requestBody: Userdto,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/contact/new',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public addInterviewResponse({
    requestBody,
  }: {
    requestBody: Questionnaire,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/contact/interview',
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
  public esslContact({
    requestBody,
  }: {
    requestBody: Userdto,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/contact/essl/new',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PageQuestionnaire OK
   * @throws ApiError
   */
  public questionnaires({
    page,
    size,
  }: {
    page: number,
    size: number,
  }): CancelablePromise<PageQuestionnaire> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/contact/interview/{page}/{size}',
      path: {
        'page': page,
        'size': size,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Contact OK
   * @throws ApiError
   */
  public all1(): CancelablePromise<Array<Contact>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/contact/all',
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
