/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { File } from './File';
import type { JsonObject } from './JsonObject';
import type { StripeResponse } from './StripeResponse';
export type Evidence = {
  accessActivityLog?: string;
  billingAddress?: string;
  cancellationPolicy?: string;
  cancellationPolicyDisclosure?: string;
  cancellationRebuttal?: string;
  customerCommunication?: string;
  customerEmailAddress?: string;
  customerName?: string;
  customerPurchaseIp?: string;
  customerSignature?: string;
  duplicateChargeDocumentation?: string;
  duplicateChargeExplanation?: string;
  duplicateChargeId?: string;
  productDescription?: string;
  receipt?: string;
  refundPolicy?: string;
  refundPolicyDisclosure?: string;
  refundRefusalExplanation?: string;
  serviceDate?: string;
  serviceDocumentation?: string;
  shippingAddress?: string;
  shippingCarrier?: string;
  shippingDate?: string;
  shippingDocumentation?: string;
  shippingTrackingNumber?: string;
  uncategorizedFile?: string;
  uncategorizedText?: string;
  cancellationPolicyObject?: File;
  customerCommunicationObject?: File;
  customerSignatureObject?: File;
  duplicateChargeDocumentationObject?: File;
  receiptObject?: File;
  refundPolicyObject?: File;
  serviceDocumentationObject?: File;
  shippingDocumentationObject?: File;
  uncategorizedFileObject?: File;
  lastResponse?: StripeResponse;
  rawJsonObject?: JsonObject;
};
