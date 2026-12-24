/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PagePublicTrack } from '../models/PagePublicTrack';
import type { PageTrack } from '../models/PageTrack';
import type { PublicTrack } from '../models/PublicTrack';
import type { Track } from '../models/Track';
import type { TrackRequest } from '../models/TrackRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class CareerTrackCatalogService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * Read a track including drafts
   * @returns Track OK
   * @throws ApiError
   */
  public adminDetail({
    slug,
  }: {
    slug: string,
  }): CancelablePromise<Track> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/admin/{slug}',
      path: {
        'slug': slug,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Update a career track without changing its identity
   * @returns Track OK
   * @throws ApiError
   */
  public update({
    slug,
    requestBody,
  }: {
    slug: string,
    requestBody: TrackRequest,
  }): CancelablePromise<Track> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/tracks/admin/{slug}',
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
   * Archive a career track and retain learner records
   * @returns void
   * @throws ApiError
   */
  public archive({
    slug,
  }: {
    slug: string,
  }): CancelablePromise<void> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/tracks/admin/{slug}',
      path: {
        'slug': slug,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * List the administrator's organization tracks
   * @returns PageTrack OK
   * @throws ApiError
   */
  public adminList({
    page,
    size = 20,
  }: {
    page?: number,
    size?: number,
  }): CancelablePromise<PageTrack> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/admin',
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
   * Create a career track
   * @returns Track Created
   * @throws ApiError
   */
  public create({
    requestBody,
  }: {
    requestBody: TrackRequest,
  }): CancelablePromise<Track> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/tracks/admin',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * List published career tracks
   * @returns PagePublicTrack OK
   * @throws ApiError
   */
  public list1({
    page,
    size = 20,
  }: {
    page?: number,
    size?: number,
  }): CancelablePromise<PagePublicTrack> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks',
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
   * Read a published career track
   * @returns PublicTrack OK
   * @throws ApiError
   */
  public detail({
    slug,
  }: {
    slug: string,
  }): CancelablePromise<PublicTrack> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/{slug}',
      path: {
        'slug': slug,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * List configured skill domains
   * @returns string OK
   * @throws ApiError
   */
  public domains(): CancelablePromise<Array<string>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/tracks/domains',
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
