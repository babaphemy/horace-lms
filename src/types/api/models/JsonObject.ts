/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonArray } from './JsonArray';
import type { JsonNull } from './JsonNull';
import type { JsonPrimitive } from './JsonPrimitive';
export type JsonObject = {
  empty?: boolean;
  asInt?: number;
  asDouble?: number;
  asLong?: number;
  asBoolean?: boolean;
  asString?: string;
  jsonObject?: boolean;
  jsonPrimitive?: boolean;
  jsonNull?: boolean;
  asJsonObject?: JsonObject;
  asJsonArray?: JsonArray;
  asJsonPrimitive?: JsonPrimitive;
  asJsonNull?: JsonNull;
  asNumber?: number;
  asFloat?: number;
  asByte?: string;
  /**
   * @deprecated
   */
  asCharacter?: string;
  asBigDecimal?: number;
  asBigInteger?: number;
  asShort?: number;
  jsonArray?: boolean;
};
