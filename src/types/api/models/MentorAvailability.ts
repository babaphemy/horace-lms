/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ExceptionDay } from './ExceptionDay';
import type { Window } from './Window';
export type MentorAvailability = {
  id?: string;
  mentorId?: string;
  organizationId?: string;
  trackId?: string;
  zone?: string;
  slotMinutes?: number;
  weekly?: Array<Window>;
  exceptions?: Array<ExceptionDay>;
  version?: number;
};
