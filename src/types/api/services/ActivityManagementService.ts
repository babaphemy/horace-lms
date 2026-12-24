/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Activity } from '../models/Activity';
import type { PageActivity } from '../models/PageActivity';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class ActivityManagementService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * Create new activity
   * Creates a new activity record
   * @returns Activity Created
   * @throws ApiError
   */
  public createActivity({
    requestBody,
  }: {
    requestBody: Activity,
  }): CancelablePromise<Activity> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/activity/create',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get activity by ID
   * @returns Activity OK
   * @throws ApiError
   */
  public getActivityById({
    id,
  }: {
    id: string,
  }): CancelablePromise<Activity> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activity/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Delete activity
   * Admin only - deletes an activity
   * @returns boolean OK
   * @throws ApiError
   */
  public deleteActivity({
    id,
  }: {
    id: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/activity/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get activities by user
   * Retrieves all activities for a specific user
   * @returns PageActivity OK
   * @throws ApiError
   */
  public getActivitiesByUser({
    userId,
    page,
    size = 20,
  }: {
    userId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageActivity> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activity/user/{userId}',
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
   * Get activities by user and type
   * @returns PageActivity OK
   * @throws ApiError
   */
  public getActivitiesByUserAndType({
    userId,
    activityType,
    page,
    size = 20,
  }: {
    userId: string,
    activityType: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageActivity> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activity/user/{userId}/type/{activityType}',
      path: {
        'userId': userId,
        'activityType': activityType,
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
   * Get user activities by date range
   * @returns Activity OK
   * @throws ApiError
   */
  public getUserActivitiesByDateRange({
    userId,
    start,
    end,
  }: {
    userId: string,
    start: string,
    end: string,
  }): CancelablePromise<Array<Activity>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activity/user/{userId}/date-range',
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
   * Get activities by type
   * Retrieves all activities of a specific type
   * @returns PageActivity OK
   * @throws ApiError
   */
  public getActivitiesByType({
    activityType,
    page,
    size = 20,
  }: {
    activityType: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageActivity> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activity/type/{activityType}',
      path: {
        'activityType': activityType,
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
   * Get activities by organization
   * Retrieves all activities for a specific organization
   * @returns PageActivity OK
   * @throws ApiError
   */
  public getActivitiesByOrganization({
    organizationId,
    page,
    size = 20,
  }: {
    organizationId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageActivity> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activity/organization/{organizationId}',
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
   * Get activities by organization and type
   * @returns PageActivity OK
   * @throws ApiError
   */
  public getActivitiesByOrganizationAndType({
    organizationId,
    activityType,
    page,
    size = 20,
  }: {
    organizationId: string,
    activityType: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageActivity> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activity/organization/{organizationId}/type/{activityType}',
      path: {
        'organizationId': organizationId,
        'activityType': activityType,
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
   * Get organization activities by date range
   * @returns Activity OK
   * @throws ApiError
   */
  public getOrganizationActivitiesByDateRange({
    organizationId,
    start,
    end,
  }: {
    organizationId: string,
    start: string,
    end: string,
  }): CancelablePromise<Array<Activity>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activity/organization/{organizationId}/date-range',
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
   * Get activities by date range
   * @returns Activity OK
   * @throws ApiError
   */
  public getActivitiesByDateRange({
    start,
    end,
  }: {
    start: string,
    end: string,
  }): CancelablePromise<Array<Activity>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activity/date-range',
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
   * Get all activities
   * Admin only - retrieves all activities
   * @returns PageActivity OK
   * @throws ApiError
   */
  public getAllActivities({
    page,
    size = 20,
  }: {
    page?: number,
    size?: number,
  }): CancelablePromise<PageActivity> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/activity/all',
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
