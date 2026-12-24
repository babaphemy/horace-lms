/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Context } from './Context';
import type { JsonNode } from './JsonNode';
export type DraftView = {
  id?: string;
  clientId?: string;
  kind?: 'WORKSPACE' | 'TOOL_STATE' | 'SUBMISSION' | 'QUESTION' | 'BOOKING' | 'CERTIFICATE' | 'NOTIFICATION';
  context?: Context;
  data?: JsonNode;
  state?: string;
  sharedWithMentor?: boolean;
  revision?: number;
  updatedAt?: string;
};
