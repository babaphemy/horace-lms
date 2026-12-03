/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { MentorAssignment } from '../models/MentorAssignment';
import type { MentorTrack } from '../models/MentorTrack';
import type { PageMentorAssignment } from '../models/PageMentorAssignment';
import type { TrackMapping } from '../models/TrackMapping';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class MentorConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns MentorTrack OK
   * @throws ApiError
   */
  public registerTrack({
    trackId,
    requestBody,
  }: {
    trackId: string,
    requestBody: TrackMapping,
  }): CancelablePromise<MentorTrack> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/mentor/tracks/{trackId}',
      path: {
        'trackId': trackId,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns MentorAssignment OK
   * @throws ApiError
   */
  public assign({
    trackId,
    mentorId,
  }: {
    trackId: string,
    mentorId: string,
  }): CancelablePromise<MentorAssignment> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/mentor/tracks/{trackId}/mentors/{mentorId}',
      path: {
        'trackId': trackId,
        'mentorId': mentorId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns void
   * @throws ApiError
   */
  public unassign({
    trackId,
    mentorId,
  }: {
    trackId: string,
    mentorId: string,
  }): CancelablePromise<void> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/mentor/tracks/{trackId}/mentors/{mentorId}',
      path: {
        'trackId': trackId,
        'mentorId': mentorId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PageMentorAssignment OK
   * @throws ApiError
   */
  public assignments({
    trackId,
    page,
    size = 20,
  }: {
    trackId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageMentorAssignment> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/mentor/tracks/{trackId}/mentors',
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
}
