/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BaseHttpRequest } from './core/BaseHttpRequest';
import type { OpenAPIConfig } from './core/OpenAPI';
import { FetchHttpRequest } from './core/FetchHttpRequest';
import { AccountDraftControllerService } from './services/AccountDraftControllerService';
import { ActivationManagementService } from './services/ActivationManagementService';
import { ActivityManagementService } from './services/ActivityManagementService';
import { AdminLearningControllerService } from './services/AdminLearningControllerService';
import { AssetConService } from './services/AssetConService';
import { AuditControllerService } from './services/AuditControllerService';
import { BookingControllerService } from './services/BookingControllerService';
import { CareerTrackCatalogService } from './services/CareerTrackCatalogService';
import { ClassroomManagementService } from './services/ClassroomManagementService';
import { ContactConService } from './services/ContactConService';
import { CourseService } from './services/CourseService';
import { CoursePaymentConService } from './services/CoursePaymentConService';
import { EventManagementService } from './services/EventManagementService';
import { ExamCoverageControllerService } from './services/ExamCoverageControllerService';
import { LabAttemptConService } from './services/LabAttemptConService';
import { LabConService } from './services/LabConService';
import { LearnerAccountService } from './services/LearnerAccountService';
import { LearningControllerService } from './services/LearningControllerService';
import { LearningPathControllerService } from './services/LearningPathControllerService';
import { MentorConService } from './services/MentorConService';
import { MentorResourceConService } from './services/MentorResourceConService';
import { OrganizationManagementService } from './services/OrganizationManagementService';
import { PaymentWebhookConService } from './services/PaymentWebhookConService';
import { PortfolioControllerService } from './services/PortfolioControllerService';
import { PostConService } from './services/PostConService';
import { ProgressService } from './services/ProgressService';
import { PublicLearnerProfilesService } from './services/PublicLearnerProfilesService';
import { QuestionControllerService } from './services/QuestionControllerService';
import { RegConService } from './services/RegConService';
import { StripeConService } from './services/StripeConService';
import { SubmissionConService } from './services/SubmissionConService';
import { SubscriptionConService } from './services/SubscriptionConService';
import { TestConService } from './services/TestConService';
import { UserManagementService } from './services/UserManagementService';
import { WorkflowReadinessControllerService } from './services/WorkflowReadinessControllerService';
type HttpRequestConstructor = new (config: OpenAPIConfig) => BaseHttpRequest;
export class CampusApi {
  public readonly accountDraftController: AccountDraftControllerService;
  public readonly activationManagement: ActivationManagementService;
  public readonly activityManagement: ActivityManagementService;
  public readonly adminLearningController: AdminLearningControllerService;
  public readonly assetCon: AssetConService;
  public readonly auditController: AuditControllerService;
  public readonly bookingController: BookingControllerService;
  public readonly careerTrackCatalog: CareerTrackCatalogService;
  public readonly classroomManagement: ClassroomManagementService;
  public readonly contactCon: ContactConService;
  public readonly course: CourseService;
  public readonly coursePaymentCon: CoursePaymentConService;
  public readonly eventManagement: EventManagementService;
  public readonly examCoverageController: ExamCoverageControllerService;
  public readonly labAttemptCon: LabAttemptConService;
  public readonly labCon: LabConService;
  public readonly learnerAccount: LearnerAccountService;
  public readonly learningController: LearningControllerService;
  public readonly learningPathController: LearningPathControllerService;
  public readonly mentorCon: MentorConService;
  public readonly mentorResourceCon: MentorResourceConService;
  public readonly organizationManagement: OrganizationManagementService;
  public readonly paymentWebhookCon: PaymentWebhookConService;
  public readonly portfolioController: PortfolioControllerService;
  public readonly postCon: PostConService;
  public readonly progress: ProgressService;
  public readonly publicLearnerProfiles: PublicLearnerProfilesService;
  public readonly questionController: QuestionControllerService;
  public readonly regCon: RegConService;
  public readonly stripeCon: StripeConService;
  public readonly submissionCon: SubmissionConService;
  public readonly subscriptionCon: SubscriptionConService;
  public readonly testCon: TestConService;
  public readonly userManagement: UserManagementService;
  public readonly workflowReadinessController: WorkflowReadinessControllerService;
  public readonly request: BaseHttpRequest;
  constructor(config?: Partial<OpenAPIConfig>, HttpRequest: HttpRequestConstructor = FetchHttpRequest) {
    this.request = new HttpRequest({
      BASE: config?.BASE ?? 'http://localhost:5071',
      VERSION: config?.VERSION ?? '1.1.3',
      WITH_CREDENTIALS: config?.WITH_CREDENTIALS ?? false,
      CREDENTIALS: config?.CREDENTIALS ?? 'include',
      TOKEN: config?.TOKEN,
      USERNAME: config?.USERNAME,
      PASSWORD: config?.PASSWORD,
      HEADERS: config?.HEADERS,
      ENCODE_PATH: config?.ENCODE_PATH,
    });
    this.accountDraftController = new AccountDraftControllerService(this.request);
    this.activationManagement = new ActivationManagementService(this.request);
    this.activityManagement = new ActivityManagementService(this.request);
    this.adminLearningController = new AdminLearningControllerService(this.request);
    this.assetCon = new AssetConService(this.request);
    this.auditController = new AuditControllerService(this.request);
    this.bookingController = new BookingControllerService(this.request);
    this.careerTrackCatalog = new CareerTrackCatalogService(this.request);
    this.classroomManagement = new ClassroomManagementService(this.request);
    this.contactCon = new ContactConService(this.request);
    this.course = new CourseService(this.request);
    this.coursePaymentCon = new CoursePaymentConService(this.request);
    this.eventManagement = new EventManagementService(this.request);
    this.examCoverageController = new ExamCoverageControllerService(this.request);
    this.labAttemptCon = new LabAttemptConService(this.request);
    this.labCon = new LabConService(this.request);
    this.learnerAccount = new LearnerAccountService(this.request);
    this.learningController = new LearningControllerService(this.request);
    this.learningPathController = new LearningPathControllerService(this.request);
    this.mentorCon = new MentorConService(this.request);
    this.mentorResourceCon = new MentorResourceConService(this.request);
    this.organizationManagement = new OrganizationManagementService(this.request);
    this.paymentWebhookCon = new PaymentWebhookConService(this.request);
    this.portfolioController = new PortfolioControllerService(this.request);
    this.postCon = new PostConService(this.request);
    this.progress = new ProgressService(this.request);
    this.publicLearnerProfiles = new PublicLearnerProfilesService(this.request);
    this.questionController = new QuestionControllerService(this.request);
    this.regCon = new RegConService(this.request);
    this.stripeCon = new StripeConService(this.request);
    this.submissionCon = new SubmissionConService(this.request);
    this.subscriptionCon = new SubscriptionConService(this.request);
    this.testCon = new TestConService(this.request);
    this.userManagement = new UserManagementService(this.request);
    this.workflowReadinessController = new WorkflowReadinessControllerService(this.request);
  }
}
