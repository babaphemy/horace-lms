/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CorporateAuthRequest } from '../models/CorporateAuthRequest';
import type { Course } from '../models/Course';
import type { CourseComplete } from '../models/CourseComplete';
import type { CourseCreate } from '../models/CourseCreate';
import type { CourseDetail } from '../models/CourseDetail';
import type { Courselte } from '../models/Courselte';
import type { CourseProgress } from '../models/CourseProgress';
import type { CourseResponse } from '../models/CourseResponse';
import type { CourseSummary } from '../models/CourseSummary';
import type { LessonDto } from '../models/LessonDto';
import type { LessonMaterial } from '../models/LessonMaterial';
import type { LessonMaterialDTO } from '../models/LessonMaterialDTO';
import type { PageCourselte } from '../models/PageCourselte';
import type { PageLessonDto } from '../models/PageLessonDto';
import type { PracticeScoreRequest } from '../models/PracticeScoreRequest';
import type { Quiz } from '../models/Quiz';
import type { QuizDto } from '../models/QuizDto';
import type { QuizScore } from '../models/QuizScore';
import type { TopicDto } from '../models/TopicDto';
import type { Userdto } from '../models/Userdto';
import type { UserNote } from '../models/UserNote';
import type { UserNoteDTO } from '../models/UserNoteDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import type { BaseHttpRequest } from '../core/BaseHttpRequest';
export class CourseService {
  constructor(public readonly httpRequest: BaseHttpRequest) {}
  /**
   * @returns LessonMaterial OK
   * @throws ApiError
   */
  public updateMaterial({
    materialId,
    requestBody,
  }: {
    materialId: string,
    requestBody: LessonMaterialDTO,
  }): CancelablePromise<LessonMaterial> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/course/{materialId}',
      path: {
        'materialId': materialId,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns any OK
   * @throws ApiError
   */
  public deleteMaterial({
    materialId,
  }: {
    materialId: string,
  }): CancelablePromise<any> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/course/{materialId}',
      path: {
        'materialId': materialId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public addThumbnail({
    requestBody,
  }: {
    requestBody: CourseCreate,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/course/thumbnail',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public editQuiz({
    id,
    requestBody,
  }: {
    id: string,
    requestBody: QuizDto,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/course/quiz/edit/{id}',
      path: {
        'id': id,
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public editDraft({
    requestBody,
  }: {
    requestBody: CourseCreate,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/course/publish',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public makeFeatured({
    cid,
  }: {
    cid: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/course/featured/{cid}',
      path: {
        'cid': cid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Course OK
   * @throws ApiError
   */
  public addCost({
    requestBody,
  }: {
    requestBody: Course,
  }): CancelablePromise<Course> {
    return this.httpRequest.request({
      method: 'PUT',
      url: '/api/v1/course/addcost',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns UserNote OK
   * @throws ApiError
   */
  public saveNotes({
    requestBody,
  }: {
    requestBody: UserNoteDTO,
  }): CancelablePromise<UserNote> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course/user/notes',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public recordQuizScore({
    requestBody,
  }: {
    requestBody: PracticeScoreRequest,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course/quiz/score',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public addQuiz({
    requestBody,
  }: {
    requestBody: QuizDto,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course/quiz/add',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns any OK
   * @throws ApiError
   */
  public authenticateCorporateUser({
    requestBody,
  }: {
    requestBody: CorporateAuthRequest,
  }): CancelablePromise<Record<string, any>> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course/org/authenticate-user',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns TopicDto OK
   * @throws ApiError
   */
  public newSubjectTopic({
    requestBody,
  }: {
    requestBody: TopicDto,
  }): CancelablePromise<TopicDto> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course/module',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns LessonDto OK
   * @throws ApiError
   */
  public newLesson({
    requestBody,
  }: {
    requestBody: LessonDto,
  }): CancelablePromise<LessonDto> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course/module/lesson',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns LessonMaterial OK
   * @throws ApiError
   */
  public addMaterial({
    requestBody,
  }: {
    requestBody: LessonMaterialDTO,
  }): CancelablePromise<LessonMaterial> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course/lesson-material',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns CourseResponse Created
   * @throws ApiError
   */
  public addComplete({
    requestBody,
  }: {
    requestBody: CourseComplete,
  }): CancelablePromise<CourseResponse> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course/addcomplete',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns CourseCreate Created
   * @throws ApiError
   */
  public newCourse({
    requestBody,
  }: {
    requestBody: CourseCreate,
  }): CancelablePromise<CourseCreate> {
    return this.httpRequest.request({
      method: 'POST',
      url: '/api/v1/course/add',
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns UserNote OK
   * @throws ApiError
   */
  public getNotes({
    userId,
    lessonId,
  }: {
    userId: string,
    lessonId: string,
  }): CancelablePromise<UserNote> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/{userId}/{lessonId}',
      path: {
        'userId': userId,
        'lessonId': lessonId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns CourseResponse OK
   * @throws ApiError
   */
  public findCourseDetail({
    cid,
    userId,
  }: {
    cid: string,
    userId?: string,
  }): CancelablePromise<CourseResponse> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/{cid}',
      path: {
        'cid': cid,
      },
      query: {
        'userId': userId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns UserNote OK
   * @throws ApiError
   */
  public getAllUserNotes({
    userId,
  }: {
    userId: string,
  }): CancelablePromise<Array<UserNote>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/user/{userId}',
      path: {
        'userId': userId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns any OK
   * @throws ApiError
   */
  public getTokenInfo({
    accessToken,
  }: {
    accessToken?: string,
  }): CancelablePromise<Record<string, Record<string, any>>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/user/token-info',
      cookies: {
        'access_token': accessToken,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns CourseSummary OK
   * @throws ApiError
   */
  public findCourseSummary({
    cid,
    userId,
  }: {
    cid: string,
    userId: string,
  }): CancelablePromise<CourseSummary> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/summary/{cid}',
      path: {
        'cid': cid,
      },
      query: {
        'userId': userId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Userdto OK
   * @throws ApiError
   */
  public courseStudents({
    cid,
  }: {
    cid: string,
  }): CancelablePromise<Array<Userdto>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/students/{cid}',
      path: {
        'cid': cid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Course OK
   * @throws ApiError
   */
  public recentCourses({
    orgId,
    page,
    size = 10,
  }: {
    orgId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<Array<Course>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/recent/{orgId}',
      path: {
        'orgId': orgId,
      },
      query: {
        'page': page,
        'size': size,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Course OK
   * @throws ApiError
   */
  public byDateRange({
    sd,
    ed,
    orgId,
  }: {
    sd: string,
    ed: string,
    orgId: string,
  }): CancelablePromise<Array<Course>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/range/{sd}/{ed}',
      path: {
        'sd': sd,
        'ed': ed,
      },
      query: {
        'orgId': orgId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Quiz OK
   * @throws ApiError
   */
  public getQuiz({
    lid,
  }: {
    lid: string,
  }): CancelablePromise<Quiz> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/quiz/{lid}',
      path: {
        'lid': lid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns QuizScore OK
   * @throws ApiError
   */
  public userQuizScores(): CancelablePromise<Array<QuizScore>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/quiz/scores',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns QuizScore OK
   * @throws ApiError
   */
  public allQuizScores({
    userIds,
  }: {
    userIds: Array<string>,
  }): CancelablePromise<Array<QuizScore>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/quiz/scores/by-user-ids',
      query: {
        'userIds': userIds,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns QuizDto OK
   * @throws ApiError
   */
  public byId({
    id,
  }: {
    id: string,
  }): CancelablePromise<QuizDto> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/quiz/id/{id}',
      path: {
        'id': id,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns QuizDto OK
   * @throws ApiError
   */
  public allCourseQuiz({
    cid,
  }: {
    cid: string,
  }): CancelablePromise<Array<QuizDto>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/quiz/bycourse/{cid}',
      path: {
        'cid': cid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns CourseSummary OK
   * @throws ApiError
   */
  public findPublicCourseDetail({
    cid,
  }: {
    cid: string,
  }): CancelablePromise<CourseSummary> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/public/{cid}',
      path: {
        'cid': cid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns CourseProgress OK
   * @throws ApiError
   */
  public userProgresses({
    user,
  }: {
    user: string,
  }): CancelablePromise<Array<CourseProgress>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/progress/{user}',
      path: {
        'user': user,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PageCourselte OK
   * @throws ApiError
   */
  public organizationCourses({
    orgId,
    page,
    size = 10,
  }: {
    orgId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageCourselte> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/org-courses',
      query: {
        'page': page,
        'size': size,
        'orgId': orgId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Course OK
   * @throws ApiError
   */
  public myDrafts({
    usr,
  }: {
    usr: string,
  }): CancelablePromise<Array<Course>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/mydrafts/{usr}',
      path: {
        'usr': usr,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns TopicDto OK
   * @throws ApiError
   */
  public getTopics({
    cid,
  }: {
    cid: string,
  }): CancelablePromise<Array<TopicDto>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/module/{cid}',
      path: {
        'cid': cid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PageLessonDto OK
   * @throws ApiError
   */
  public getLessons({
    topicId,
    page,
    size = 10,
  }: {
    topicId: string,
    page?: number,
    size?: number,
  }): CancelablePromise<PageLessonDto> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/module/lessons/{topicId}',
      path: {
        'topicId': topicId,
      },
      query: {
        'page': page,
        'size': size,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns CourseDetail OK
   * @throws ApiError
   */
  public fullCourse({
    cid,
  }: {
    cid: string,
  }): CancelablePromise<CourseDetail> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/lms/{cid}',
      path: {
        'cid': cid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Courselte OK
   * @throws ApiError
   */
  public freeCourses({
    cost,
  }: {
    cost: number,
  }): CancelablePromise<Array<Courselte>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/lessthan/{cost}',
      path: {
        'cost': cost,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns LessonMaterial OK
   * @throws ApiError
   */
  public getMaterials({
    lessonId,
  }: {
    lessonId: string,
  }): CancelablePromise<Array<LessonMaterial>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/lesson/{lessonId}',
      path: {
        'lessonId': lessonId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns string OK
   * @throws ApiError
   */
  public getCourseIds(): CancelablePromise<Array<string>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/ids',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PageCourselte OK
   * @throws ApiError
   */
  public featureds(): CancelablePromise<PageCourselte> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/featured',
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Courselte OK
   * @throws ApiError
   */
  public getDemo({
    cid,
  }: {
    cid: string,
  }): CancelablePromise<Courselte> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/demo/{cid}',
      path: {
        'cid': cid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns PageCourselte OK
   * @throws ApiError
   */
  public allCourses({
    page,
    size = 10,
    userId,
  }: {
    page?: number,
    size?: number,
    userId?: string,
  }): CancelablePromise<PageCourselte> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/courses',
      query: {
        'page': page,
        'size': size,
        'userId': userId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Courselte OK
   * @throws ApiError
   */
  public myRegistereds({
    usr,
  }: {
    usr: string,
  }): CancelablePromise<Array<Courselte>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/courses/my-registered/{usr}',
      path: {
        'usr': usr,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns Course OK
   * @throws ApiError
   */
  public byAuthor({
    aid,
  }: {
    aid: string,
  }): CancelablePromise<Array<Course>> {
    return this.httpRequest.request({
      method: 'GET',
      url: '/api/v1/course/byauthor/{aid}',
      path: {
        'aid': aid,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public deleteTopic({
    topicId,
  }: {
    topicId: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/course/module/{topicId}',
      path: {
        'topicId': topicId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
  /**
   * @returns boolean OK
   * @throws ApiError
   */
  public deleteLesson({
    lessonId,
  }: {
    lessonId: string,
  }): CancelablePromise<boolean> {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/api/v1/course/module/lesson/{lessonId}',
      path: {
        'lessonId': lessonId,
      },
      errors: {
        400: `Bad Request`,
      },
    });
  }
}
