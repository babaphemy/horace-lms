/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PlacementInput } from './PlacementInput';
export type OnboardingInput = {
  targetRole: 'CLOUD_ENGINEER' | 'DEVOPS_SRE' | 'SOC_ANALYST' | 'PEN_TESTER' | 'SOFTWARE_DEVELOPER' | 'PROJECT_MANAGER' | 'ROBOTICS_ENGINEER' | 'AI_BUILDER' | 'GAME_DEVELOPER' | 'ANIMATOR';
  experienceLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  weeklyHours?: number;
  placement?: PlacementInput;
};
