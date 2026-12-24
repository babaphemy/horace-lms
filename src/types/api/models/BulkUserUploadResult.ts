/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BulkUploadError } from './BulkUploadError';
import type { Userdto } from './Userdto';
export type BulkUserUploadResult = {
  successfulUsers?: Array<Userdto>;
  errors?: Array<BulkUploadError>;
  totalProcessed?: number;
  successCount?: number;
  errorCount?: number;
};
