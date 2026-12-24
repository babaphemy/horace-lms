/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type Onboarding = {
  targetRole?: 'CLOUD_ENGINEER' | 'DEVOPS_SRE' | 'SOC_ANALYST' | 'PEN_TESTER' | 'SOFTWARE_DEVELOPER' | 'PROJECT_MANAGER' | 'ROBOTICS_ENGINEER' | 'AI_BUILDER' | 'GAME_DEVELOPER' | 'ANIMATOR';
  domain?: string;
  experienceLevel?: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  weeklyHours?: number;
  policyVersion?: string;
  quizVersion?: string;
  answers?: Record<string, number>;
  placementPercent?: number;
  startingLevel?: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  updatedAt?: string;
};
