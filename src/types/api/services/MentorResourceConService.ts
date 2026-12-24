/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LabSubmission } from '../models/LabSubmission';
import type { MentorshipBooking } from '../models/MentorshipBooking';
import type { MentorshipQuestion } from '../models/MentorshipQuestion';
import type { PageLabSubmission } from '../models/PageLabSubmission';
import type { PageMentorshipBooking } from '../models/PageMentorshipBooking';
import type { PageMentorshipQuestion } from '../models/PageMentorshipQuestion';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class MentorResourceConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns PageLabSubmission OK
   * @throws ApiError
   */
  public submissions({
    trackId,
    page,
    size = 20,
  }: {
    trackId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageLabSubmission> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/mentor/tracks/{trackId}/submissions',
      path: {
        'trackId': trackId,
      },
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
   * @returns PageMentorshipQuestion OK
   * @throws ApiError
   */
  public questions1({
    trackId,
    page,
    size = 20,
  }: {
    trackId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageMentorshipQuestion> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/mentor/tracks/{trackId}/questions',
      path: {
        'trackId': trackId,
      },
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
   * @returns PageMentorshipBooking OK
   * @throws ApiError
   */
  public bookings({
    trackId,
    page,
    size = 20,
  }: {
    trackId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageMentorshipBooking> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/mentor/tracks/{trackId}/bookings',
      path: {
        'trackId': trackId,
      },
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
   * @returns LabSubmission OK
   * @throws ApiError
   */
  public submission({
    id,
  }: {
    id: string,
  }): CancelablePromise<LabSubmission> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/mentor/submissions/{id}',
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
  public question({
    id,
  }: {
    id: string,
  }): CancelablePromise<MentorshipQuestion> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/mentor/questions/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns MentorshipBooking OK
   * @throws ApiError
   */
  public booking({
    id,
  }: {
    id: string,
  }): CancelablePromise<MentorshipBooking> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/mentor/bookings/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
