// The inquiry types the offering pages and the popup hand to the contact form. Kept in its own tiny
// file so the contact form (loaded on every page) can list them without pulling in any page copy.
// Each value is exactly what lands in `contact_submissions.inquiry_type`.

export const ENGAGEMENT_INQUIRY = {
  digitalTwin: "Digital Twin Assessment",
  personal: "Personal Assessment & Coaching",
  aiWorkflow: "AI Workflow Design & Coaching",
  relevanceWorkshop: "Staying Relevant: Workshop",
  relevanceAnalysis: "Staying Relevant: Personal Relevance Analysis",
} as const;

export type EngagementInquiry = (typeof ENGAGEMENT_INQUIRY)[keyof typeof ENGAGEMENT_INQUIRY];

// The assessments section. Listed separately so the form shows it only when its page is visible.
export const ASSESSMENT_INQUIRY = {
  drivingForces: "12 Driving Forces Assessment & Coaching",
} as const;

export type AssessmentInquiry = (typeof ASSESSMENT_INQUIRY)[keyof typeof ASSESSMENT_INQUIRY];

export const ENGAGEMENT_INQUIRY_OPTIONS = [
  ENGAGEMENT_INQUIRY.digitalTwin,
  ENGAGEMENT_INQUIRY.personal,
  ENGAGEMENT_INQUIRY.aiWorkflow,
  ENGAGEMENT_INQUIRY.relevanceWorkshop,
  ENGAGEMENT_INQUIRY.relevanceAnalysis,
] as const;
