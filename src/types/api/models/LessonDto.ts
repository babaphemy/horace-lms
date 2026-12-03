/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type LessonDto = {
  id?: string;
  slug?: string;
  title: string;
  video?: string;
  content?: string;
  assetKey?: string;
  type: 'TEXT' | 'VIDEO' | 'QUIZ' | 'ASSIGNMENT' | 'DOCUMENT' | 'PRESENTATION' | 'HTML' | 'OTHER';
  extension?: string;
  orderIndex?: number;
  tid: string;
  createdOn?: string;
  updatedOn?: string;
};
