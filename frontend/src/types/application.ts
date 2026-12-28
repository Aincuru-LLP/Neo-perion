export const APPLICATION_STATUSES = ['new', 'pending', 'reviewed', 'interview', 'accepted', 'rejected'] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export interface JobApplicationInput {
  job_id: string | null;
  full_name: string;
  email: string;
  phone: string | null;
  linkedin: string | null;
  portfolio: string | null;
  cover_letter: string | null;
  status: ApplicationStatus;
}

export interface JobApplication extends JobApplicationInput {
  id: string;
  resume_url: string | null;
  created_at: string;
  careers: { title: string; department: string } | null;
}

export interface JobOption {
  id: string;
  title: string;
}
