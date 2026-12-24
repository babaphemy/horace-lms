/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Event } from '../models/Event';
import type { PageEvent } from '../models/PageEvent';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class EventManagementService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * Update event
   * Updates an existing event
   * @returns Event OK
   * @throws ApiError
   */
  public updateEvent({
    id,
    requestBody,
  }: {
    id: string,
    requestBody: Event,
  }): CancelablePromise<Event> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/event/update/{id}',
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
   * Create new event
   * Creates a new event
   * @returns Event Created
   * @throws ApiError
   */
  public createEvent({
    requestBody,
  }: {
    requestBody: Event,
  }): CancelablePromise<Event> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/event/create',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get event by ID
   * @returns Event OK
   * @throws ApiError
   */
  public getEventById({
    id,
  }: {
    id: string,
  }): CancelablePromise<Event> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Delete event
   * Delete an event (Admin/Instructor only)
   * @returns boolean OK
   * @throws ApiError
   */
  public deleteEvent({
    id,
  }: {
    id: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/event/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get events by user
   * Retrieves all events for a specific user
   * @returns PageEvent OK
   * @throws ApiError
   */
  public getEventsByUser({
    userId,
    page,
    size = 20,
  }: {
    userId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageEvent> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/user/{userId}',
      path: {
        'userId': userId,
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
   * Get user events by date range
   * @returns Event OK
   * @throws ApiError
   */
  public getEventsByUserAndDateRange({
    userId,
    start,
    end,
  }: {
    userId: string,
    start: string,
    end: string,
  }): CancelablePromise<Array<Event>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/user/{userId}/date-range',
      path: {
        'userId': userId,
      },
      query: {
        'start': start,
        'end': end,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get events by user and course
   * @returns PageEvent OK
   * @throws ApiError
   */
  public getEventsByUserAndCourse({
    userId,
    course,
    page,
    size = 20,
  }: {
    userId: string,
    course: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageEvent> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/user/{userId}/course/{course}',
      path: {
        'userId': userId,
        'course': course,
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
   * Get upcoming events
   * Retrieves all upcoming events
   * @returns Event OK
   * @throws ApiError
   */
  public getUpcomingEvents(): CancelablePromise<Array<Event>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/upcoming',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Search events by title
   * Search events by title (case insensitive)
   * @returns Event OK
   * @throws ApiError
   */
  public searchEventsByTitle({
    title,
  }: {
    title: string,
  }): CancelablePromise<Array<Event>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/search',
      query: {
        'title': title,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get past events
   * Retrieves all past events
   * @returns Event OK
   * @throws ApiError
   */
  public getPastEvents(): CancelablePromise<Array<Event>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/past',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get events by organization
   * Retrieves all events for a specific organization
   * @returns PageEvent OK
   * @throws ApiError
   */
  public getEventsByOrganization({
    organizationId,
    page,
    size = 20,
  }: {
    organizationId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageEvent> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/organization/{organizationId}',
      path: {
        'organizationId': organizationId,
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
   * Get organization events by date range
   * @returns Event OK
   * @throws ApiError
   */
  public getEventsByOrganizationAndDateRange({
    organizationId,
    start,
    end,
  }: {
    organizationId: string,
    start: string,
    end: string,
  }): CancelablePromise<Array<Event>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/organization/{organizationId}/date-range',
      path: {
        'organizationId': organizationId,
      },
      query: {
        'start': start,
        'end': end,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get events by organization and course
   * @returns PageEvent OK
   * @throws ApiError
   */
  public getEventsByOrganizationAndCourse({
    organizationId,
    course,
    page,
    size = 20,
  }: {
    organizationId: string,
    course: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageEvent> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/organization/{organizationId}/course/{course}',
      path: {
        'organizationId': organizationId,
        'course': course,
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
   * Get events by date range
   * Admin only - get all events within date range
   * @returns Event OK
   * @throws ApiError
   */
  public getEventsByDateRange({
    start,
    end,
  }: {
    start: string,
    end: string,
  }): CancelablePromise<Array<Event>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/date-range',
      query: {
        'start': start,
        'end': end,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get events by course
   * Retrieves all events for a specific course
   * @returns PageEvent OK
   * @throws ApiError
   */
  public getEventsByCourse({
    course,
    page,
    size = 20,
  }: {
    course: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageEvent> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/course/{course}',
      path: {
        'course': course,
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
   * Get event count by user
   * @returns number OK
   * @throws ApiError
   */
  public getEventCountByUser({
    userId,
  }: {
    userId: string,
  }): CancelablePromise<number> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/count/user/{userId}',
      path: {
        'userId': userId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get event count by organization
   * @returns number OK
   * @throws ApiError
   */
  public getEventCountByOrganization({
    organizationId,
  }: {
    organizationId: string,
  }): CancelablePromise<number> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/count/organization/{organizationId}',
      path: {
        'organizationId': organizationId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get all events
   * Admin only - retrieves all events
   * @returns PageEvent OK
   * @throws ApiError
   */
  public getAllEvents({
    page,
    size = 20,
  }: {
    page?: number,
    size?: number,
  }): CancelablePromise<PageEvent> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/event/all',
      query: {
        'page': page,
        'size': size,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
