/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AuditEvent = {
  id?: string;
  organizationId?: string;
  actorId?: string;
  action?: 'ROLE_CHANGED' | 'LAB_REVIEWED' | 'GRADE_OVERRIDDEN' | 'CERTIFICATE_REQUESTED' | 'CERTIFICATE_ISSUED' | 'CERTIFICATE_APPROVED' | 'CERTIFICATE_REVOKED' | 'REFUND_RECORDED';
  targetType?: string;
  targetId?: string;
  before?: Record<string, Record<string, any>>;
  after?: Record<string, Record<string, any>>;
  reason?: string;
  occurredAt?: string;
};
