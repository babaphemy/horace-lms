/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Post } from '../models/Post';
import type { PostResponse } from '../models/PostResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class PostConService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns PostResponse Created
   * @throws ApiError
   */
  public addPost({
    requestBody,
  }: {
    requestBody: Post,
  }): CancelablePromise<PostResponse> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/post/addmeta',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PostResponse OK
   * @throws ApiError
   */
  public getMain({
    cid,
    type,
  }: {
    cid: string,
    type: string,
  }): CancelablePromise<Array<PostResponse>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/post/main/{cid}/{type}',
      path: {
        'cid': cid,
        'type': type,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PostResponse OK
   * @throws ApiError
   */
  public coursePosts({
    cid,
  }: {
    cid: string,
  }): CancelablePromise<Array<PostResponse>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/post/course/{cid}',
      path: {
        'cid': cid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PostResponse OK
   * @throws ApiError
   */
  public getAllPosts(): CancelablePromise<Array<PostResponse>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/post/all',
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
