/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Acknowledgement } from './Acknowledgement';
export type Batch = {
  id?: string;
  userId?: string;
  deviceId?: string;
  batchId?: string;
  fingerprint?: string;
  items?: Array<Acknowledgement>;
  acceptedAt?: string;
};
