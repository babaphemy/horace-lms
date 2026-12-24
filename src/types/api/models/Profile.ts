/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Names, bio and skills are untrusted plain text. Render as text, never HTML. URL fields are validated separately.
 */
export type Profile = {
  id?: string;
  firstname?: string;
  lastname?: string;
  bio?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  skills?: Array<string>;
  photoUrl?: string;
  publicProfile?: boolean;
};
