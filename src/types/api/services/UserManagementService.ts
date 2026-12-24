/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BulkUserUploadResult } from '../models/BulkUserUploadResult';
import type { ChangePasswordRequest } from '../models/ChangePasswordRequest';
import type { ChangeRoleRequest } from '../models/ChangeRoleRequest';
import type { DashboardDto } from '../models/DashboardDto';
import type { LoginRequest } from '../models/LoginRequest';
import type { MailerDto } from '../models/MailerDto';
import type { Organization } from '../models/Organization';
import type { PageUserdto } from '../models/PageUserdto';
import type { PasswordResetConfirmRequest } from '../models/PasswordResetConfirmRequest';
import type { PasswordResetRequest } from '../models/PasswordResetRequest';
import type { UploadDto } from '../models/UploadDto';
import type { Userdto } from '../models/Userdto';
import type { UserMeta } from '../models/UserMeta';
import type { UserMetaDto } from '../models/UserMetaDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class UserManagementService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns string OK
   * @throws ApiError
   */
  public uploadPhoto({
    requestBody,
  }: {
    requestBody: UploadDto,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/user/upload-photo',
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
  public addUserToOrg({
    requestBody,
  }: {
    requestBody: Userdto,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/user/org',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Userdto OK
   * @throws ApiError
   */
  public edituser({
    requestBody,
  }: {
    requestBody: Userdto,
  }): CancelablePromise<Userdto> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/user/edit',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Userdto OK
   * @throws ApiError
   */
  public changeRole({
    requestBody,
  }: {
    requestBody: ChangeRoleRequest,
  }): CancelablePromise<Userdto> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/user/change-role',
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
  public testMailer({
    requestBody,
  }: {
    requestBody: MailerDto,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/test-mailer',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Register a student account
   * @returns Userdto Created
   * @throws ApiError
   */
  public signup({
    requestBody,
  }: {
    requestBody: Userdto,
  }): CancelablePromise<Userdto> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/signup',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Send welcome email
   * Send welcome email to new users
   * @returns string OK
   * @throws ApiError
   */
  public sendWelcomeEmail({
    requestBody,
  }: {
    requestBody: MailerDto,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/send-welcome',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Reset a password using a reset code
   * @returns string OK
   * @throws ApiError
   */
  public changePass({
    requestBody,
  }: {
    requestBody: PasswordResetConfirmRequest,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/reset/password',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Send welcome email
   * Send welcome email to new users
   * @returns any OK
   * @throws ApiError
   */
  public rewelcome({
    requestBody,
  }: {
    requestBody: Userdto,
  }): CancelablePromise<any> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/re-welcome',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Request a password reset code
   * @returns string OK
   * @throws ApiError
   */
  public requestPasswordReset({
    requestBody,
  }: {
    requestBody: PasswordResetRequest,
  }): CancelablePromise<Record<string, string>> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/password/token',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Log in
   * @returns Userdto OK
   * @throws ApiError
   */
  public userLogin({
    requestBody,
  }: {
    requestBody: LoginRequest,
  }): CancelablePromise<Userdto> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/login',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Log in (legacy)
   * @returns Userdto OK
   * @throws ApiError
   */
  public login({
    requestBody,
  }: {
    requestBody: Userdto,
  }): CancelablePromise<Userdto> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/login2',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Request a password reset code (legacy)
   * @returns any OK
   * @throws ApiError
   */
  public sendToken({
    requestBody,
  }: {
    requestBody: Userdto,
  }): CancelablePromise<any> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/dotoken',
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
  public changeOwnPassword({
    requestBody,
  }: {
    requestBody: ChangePasswordRequest,
  }): CancelablePromise<string> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/change-password',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Bulk upload users
   * Upload multiple users in bulk
   * @returns BulkUserUploadResult OK
   * @throws ApiError
   */
  public bulkUploadUsers({
    requestBody,
  }: {
    requestBody: Array<Userdto>,
  }): CancelablePromise<BulkUserUploadResult> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/bulk-upload',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns UserMeta Created
   * @throws ApiError
   */
  public addMeta({
    requestBody,
  }: {
    requestBody: UserMetaDto,
  }): CancelablePromise<UserMeta> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/addmeta',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @deprecated
   * Legacy signup alias; migrate to /user/signup
   * @returns Userdto OK
   * @throws ApiError
   */
  public legacySignup({
    requestBody,
  }: {
    requestBody: Userdto,
  }): CancelablePromise<Userdto> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/user/add',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Userdto OK
   * @throws ApiError
   */
  public userById({
    id,
  }: {
    id: string,
  }): CancelablePromise<Userdto> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PageUserdto OK
   * @throws ApiError
   */
  public getUsers({
    page,
    size = 10,
  }: {
    page?: number,
    size?: number,
  }): CancelablePromise<PageUserdto> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/users',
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
   * @returns Organization OK
   * @throws ApiError
   */
  public userOrganization({
    id,
  }: {
    id: string,
  }): CancelablePromise<Organization> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/org/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PageUserdto OK
   * @throws ApiError
   */
  public orgUsers({
    orgId,
    page,
    size = 10,
  }: {
    orgId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageUserdto> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/org-users/{orgId}',
      path: {
        'orgId': orgId,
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
   * @returns UserMeta OK
   * @throws ApiError
   */
  public getMeta({
    userId,
  }: {
    userId: string,
  }): CancelablePromise<UserMeta> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/meta/{userId}',
      path: {
        'userId': userId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns UserMeta OK
   * @throws ApiError
   */
  public all(): CancelablePromise<Array<UserMeta>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/meta/all',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Get the profile belonging to the authenticated token
   * @returns Userdto OK
   * @throws ApiError
   */
  public currentUser(): CancelablePromise<Userdto> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/me',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Check whether an email is registered
   * @returns boolean OK
   * @throws ApiError
   */
  public isExistQuery({
    email,
  }: {
    email: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/exists',
      query: {
        'email': email,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Check whether an email is registered (legacy)
   * @returns boolean OK
   * @throws ApiError
   */
  public isExist({
    email,
  }: {
    email: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/exists/{email}',
      path: {
        'email': email,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns DashboardDto OK
   * @throws ApiError
   */
  public dashboard({
    id,
  }: {
    id: string,
  }): CancelablePromise<DashboardDto> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/dashboard/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * Confirm an account
   * @returns any OK
   * @throws ApiError
   */
  public confirmation(): CancelablePromise<Record<string, any>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/confirmation',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public confirmEmail({
    em,
    tk,
  }: {
    em: string,
    tk: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/confirm/{em}/{tk}',
      path: {
        'em': em,
        'tk': tk,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Userdto OK
   * @throws ApiError
   */
  public userBymail({
    em,
  }: {
    em: string,
  }): CancelablePromise<Userdto> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/user/auser/{em}',
      path: {
        'em': em,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public deleteMeta({
    id,
  }: {
    id: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/user/meta/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public deleteUsers({
    requestBody,
  }: {
    requestBody: Userdto,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/user/gone',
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
  public delUser({
    usr,
  }: {
    usr: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/user/deluser/{usr}',
      path: {
        'usr': usr,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
