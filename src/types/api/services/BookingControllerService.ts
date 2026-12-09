/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Availability } from '../models/Availability';
import type { Book } from '../models/Book';
import type { Change } from '../models/Change';
import type { MentorAvailability } from '../models/MentorAvailability';
import type { MentorshipBooking } from '../models/MentorshipBooking';
import type { Revision } from '../models/Revision';
import type { SlotView } from '../models/SlotView';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class BookingControllerService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns MentorAvailability OK
   * @throws ApiError
   */
  public availability({
    trackId,
  }: {
    trackId: string,
  }): CancelablePromise<MentorAvailability> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/mentors/me/availability',
      query: {
        'trackId': trackId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns MentorAvailability OK
   * @throws ApiError
   */
  public availability1({
    requestBody,
  }: {
    requestBody: Availability,
  }): CancelablePromise<MentorAvailability> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/mentors/me/availability',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns MentorshipBooking OK
   * @throws ApiError
   */
  public own3({
    page,
  }: {
    page?: number,
  }): CancelablePromise<Array<MentorshipBooking>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/bookings',
      query: {
        'page': page,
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
  public book({
    requestBody,
  }: {
    requestBody: Book,
  }): CancelablePromise<MentorshipBooking> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/bookings',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns MentorshipBooking OK
   * @throws ApiError
   */
  public reschedule({
    id,
    requestBody,
  }: {
    id: string,
    requestBody: Change,
  }): CancelablePromise<MentorshipBooking> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/bookings/{id}/reschedule',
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
   * @returns MentorshipBooking OK
   * @throws ApiError
   */
  public noShow({
    id,
    requestBody,
  }: {
    id: string,
    requestBody: Revision,
  }): CancelablePromise<MentorshipBooking> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/bookings/{id}/no-show',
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
   * @returns MentorshipBooking OK
   * @throws ApiError
   */
  public cancel({
    id,
    requestBody,
  }: {
    id: string,
    requestBody: Revision,
  }): CancelablePromise<MentorshipBooking> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/bookings/{id}/cancel',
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
   * @returns SlotView OK
   * @throws ApiError
   */
  public slots({
    slug,
    mentor,
    from,
    days = 7,
    zone = 'UTC',
  }: {
    slug: string,
    mentor: string,
    from: string,
    days?: number,
    zone?: string,
  }): CancelablePromise<Array<SlotView>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/{slug}/mentors/{mentor}/slots',
      path: {
        'slug': slug,
        'mentor': mentor,
      },
      query: {
        'from': from,
        'days': days,
        'zone': zone,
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
  public get2({
    id,
  }: {
    id: string,
  }): CancelablePromise<MentorshipBooking> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/bookings/{id}',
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
  public invite({
    id,
  }: {
    id: string,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/bookings/{id}/invite',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
