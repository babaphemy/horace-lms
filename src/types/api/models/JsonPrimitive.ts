/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { JsonArray } from './JsonArray';
import type { JsonNull } from './JsonNull';
import type { JsonObject } from './JsonObject';
export type JsonPrimitive = {
  asInt?: number;
  asDouble?: number;
  asLong?: number;
  asBoolean?: boolean;
  number?: boolean;
  asString?: string;
  boolean?: boolean;
  string?: boolean;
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
  jsonObject?: boolean;
  jsonPrimitive?: boolean;
  jsonNull?: boolean;
  asJsonObject?: JsonObject;
  asJsonArray?: JsonArray;
  asJsonPrimitive?: JsonPrimitive;
  asJsonNull?: JsonNull;
  jsonArray?: boolean;
};
