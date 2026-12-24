/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Organization } from '../models/Organization';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class OrganizationManagementService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns Organization OK
   * @throws ApiError
   */
  public updateOrg({
    id,
    requestBody,
  }: {
    id: string,
    requestBody: Organization,
  }): CancelablePromise<Organization> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/org/update/{id}',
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
   * @returns Organization OK
   * @throws ApiError
   */
  public createOrg({
    requestBody,
  }: {
    requestBody: Organization,
  }): CancelablePromise<Organization> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/org/add',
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
  public orgExists({
    name,
  }: {
    name: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/org/exists/{name}',
      path: {
        'name': name,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Organization OK
   * @throws ApiError
   */
  public getOrgByName({
    name,
  }: {
    name: string,
  }): CancelablePromise<Organization> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/org/byname/{name}',
      path: {
        'name': name,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Organization OK
   * @throws ApiError
   */
  public getOrgById({
    id,
  }: {
    id: string,
  }): CancelablePromise<Organization> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/org/byid/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Organization OK
   * @throws ApiError
   */
  public getAllOrgs(): CancelablePromise<Array<Organization>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/org/all',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns any OK
   * @throws ApiError
   */
  public deleteOrg({
    id,
  }: {
    id: string,
  }): CancelablePromise<any> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/org/delete/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
