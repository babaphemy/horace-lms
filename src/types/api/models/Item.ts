/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Context } from './Context';
import type { JsonNode } from './JsonNode';
export type Item = {
  clientItemId: string;
  sourceKey: string;
  kind: 'WORKSPACE' | 'TOOL_STATE' | 'SUBMISSION' | 'QUESTION' | 'BOOKING' | 'CERTIFICATE' | 'NOTIFICATION';
  context: Context;
  data: JsonNode;
  confirmUnscopedWorkspace?: boolean;
};
