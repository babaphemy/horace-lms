/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Events } from '../models/Events';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class AuditControllerService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns Events OK
   * @throws ApiError
   */
  public list2({
    action,
    actorId,
    targetId,
    from,
    to,
    cursor,
    size = 20,
  }: {
    action?: 'ROLE_CHANGED' | 'LAB_REVIEWED' | 'GRADE_OVERRIDDEN' | 'CERTIFICATE_REQUESTED' | 'CERTIFICATE_ISSUED' | 'CERTIFICATE_APPROVED' | 'CERTIFICATE_REVOKED' | 'REFUND_RECORDED',
    actorId?: string,
    targetId?: string,
    from?: string,
    to?: string,
    cursor?: string,
    size?: number,
  }): CancelablePromise<Events> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/admin/audit-events',
      query: {
        'action': action,
        'actorId': actorId,
        'targetId': targetId,
        'from': from,
        'to': to,
        'cursor': cursor,
        'size': size,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
