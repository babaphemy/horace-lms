/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Context } from './Context';
import type { JsonNode } from './JsonNode';
export type DraftInput = {
  kind: 'WORKSPACE' | 'TOOL_STATE' | 'SUBMISSION' | 'QUESTION' | 'BOOKING' | 'CERTIFICATE' | 'NOTIFICATION';
  context: Context;
  data: JsonNode;
  expectedRevision?: number;
  sharedWithMentor?: boolean;
};
