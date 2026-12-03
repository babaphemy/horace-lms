/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RecipientObject } from './RecipientObject';
export type MailerDto = {
  recipients: Array<string>;
  recipientsObject: Array<RecipientObject>;
  classIds?: Array<number>;
  templateId?: number;
  name?: string;
  subject: string;
  message: string;
  createdAt?: string;
  isHtml?: boolean;
};
