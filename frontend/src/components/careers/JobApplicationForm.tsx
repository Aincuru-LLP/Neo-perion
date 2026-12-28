import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AlertCircle, CheckCircle2, FileText, Upload } from 'lucide-react';

import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import { notifyApplication, RESUME_DOCUMENT_TYPES, uploadResume, validateResume } from '@/services/applicationService';

export const applicationSchema = z.object({
  full_name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  linkedin: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  portfolio: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  cover_letter: z.string().optional(),
});

type ApplicationForm = z.infer<typeof applicationSchema>;

interface TextField {
  name: Exclude<keyof ApplicationForm, 'cover_letter'>;
  label: string;
  type: string;
  placeholder: string;
  autoComplete: string;
  required?: boolean;
}

const CONTACT_FIELDS: TextField[] = [
  { name: 'full_name', label: 'Full name', type: 'text', placeholder: 'Jane Doe', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'jane@example.com', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 98765 43210', autoComplete: 'tel' },
];

const LINK_FIELDS: TextField[] = [
  { name: 'linkedin', label: 'LinkedIn URL', type: 'url', placeholder: 'https://linkedin.com/in/...', autoComplete: 'url' },
  { name: 'portfolio', label: 'Portfolio or website', type: 'url', placeholder: 'https://mywork.com', autoComplete: 'url' },
];

const labelClass = 'block text-sm font-semibold mb-1.5 text-manuscript-inkSoft';
const inputClass =
  'w-full rounded-md border border-manuscript-walnut/30 bg-manuscript-parchment px-4 py-2.5 text-base text-manuscript-ink placeholder:text-manuscript-inkMuted/70 transition-colors focus:outline-none focus:border-manuscript-rust focus:ring-2 focus:ring-manuscript-rust/20';
const errorClass = 'mt-1.5 text-sm font-medium text-red-800';

interface JobApplicationFormProps {
  jobId: string;
  jobTitle: string;
}

export function JobApplicationForm({ jobId, jobTitle }: JobApplicationFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<ApplicationForm>({
    resolver: zodResolver(applicationSchema),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fileError = validateResume(file, RESUME_DOCUMENT_TYPES);
    setResumeError(fileError ?? '');
    setResumeFile(fileError ? null : file);
  };

  const showMissingResume = () => {
    if (!resumeFile) setResumeError((current) => current || 'Resume is required');
  };

  const onSubmit = async (data: ApplicationForm) => {
    if (!resumeFile) {
      showMissingResume();
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const resumePath = await uploadResume(resumeFile, jobId);
      const applicationId = crypto.randomUUID();
      const { error } = await supabase.from('job_applications').insert({
        id: applicationId,
        job_id: jobId,
        full_name: data.full_name,
        email: data.email,
        phone: data.phone || null,
        linkedin: data.linkedin || null,
        portfolio: data.portfolio || null,
        cover_letter: data.cover_letter || null,
        resume_url: resumePath,
        status: 'new',
      });
      if (error) {
        console.error('Error submitting application:', error);
        throw new Error('Failed to submit application. Please try again.');
      }

      setSubmitted(true);
      void notifyApplication('job_applications', applicationId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const renderField = ({ name, label, type, placeholder, autoComplete, required }: TextField) => (
    <div key={name}>
      <label htmlFor={name} className={labelClass}>{label}{required && ' *'}</label>
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-required={required}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}_error` : undefined}
        className={cn(inputClass, errors[name] && 'border-red-800')}
        {...register(name)}
      />
      {errors[name] && <p id={`${name}_error`} className={errorClass}>{errors[name]?.message}</p>}
    </div>
  );

  if (submitted) {
    return (
      <div role="status" className="py-4 text-center">
        <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-manuscript-rust text-manuscript-parchmentLight">
          <CheckCircle2 size={32} aria-hidden="true" />
        </span>
        <h2 className="heading-manuscript text-2xl mb-3">Application Submitted!</h2>
        <p className="leading-relaxed text-manuscript-inkSoft">
          Thank you for applying for <strong className="break-words">{jobTitle}</strong>. We've received your details and resume.
        </p>
        <p className="mt-5 rounded-md border border-manuscript-walnut/20 bg-manuscript-parchment p-4 text-sm leading-relaxed text-manuscript-inkMuted">
          Our team will contact you soon. Questions? Email us at<br />
          <a href="mailto:hello@aincuru.com" className="break-all text-base font-bold text-manuscript-ink hover:text-manuscript-rust transition-colors">hello@aincuru.com</a>
        </p>
        <Link to="/company/careers" className="btn-manuscript-primary mt-6 w-full">Back to careers</Link>
      </div>
    );
  }

  return (
    <>
      <h2 className="heading-manuscript text-2xl mb-6">Apply for this position</h2>
      <form noValidate onSubmit={handleSubmit(onSubmit, showMissingResume)} className="space-y-5">
        {CONTACT_FIELDS.map(renderField)}

        <div>
          <span className={labelClass}>Resume *</span>
          <input
            id="resume-upload"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="peer sr-only"
            aria-required="true"
            aria-invalid={!!resumeError}
            aria-describedby={resumeError ? 'resume_error' : undefined}
          />
          <label
            htmlFor="resume-upload"
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-manuscript-walnut/40 bg-manuscript-parchment px-4 py-3.5 transition-colors hover:border-manuscript-rust peer-focus-visible:border-manuscript-rust peer-focus-visible:ring-2 peer-focus-visible:ring-manuscript-rust/20',
              resumeError && 'border-red-800'
            )}
          >
            {resumeFile
              ? <FileText size={20} className="shrink-0 text-manuscript-rust" aria-hidden="true" />
              : <Upload size={20} className="shrink-0 text-manuscript-rust" aria-hidden="true" />}
            <span className="min-w-0">
              <span className="block truncate font-semibold text-manuscript-ink">{resumeFile?.name ?? 'Upload resume'}</span>
              <span className="block text-sm text-manuscript-inkMuted">{resumeFile ? 'Choose a different file' : 'PDF or Word, max 5MB'}</span>
            </span>
          </label>
          {resumeError && <p id="resume_error" role="alert" className={errorClass}>{resumeError}</p>}
        </div>

        {LINK_FIELDS.map(renderField)}

        <div>
          <label htmlFor="cover_letter" className={labelClass}>Cover letter or note</label>
          <textarea
            id="cover_letter"
            rows={4}
            placeholder="Tell us why you'd be a great fit..."
            className={cn(inputClass, 'resize-y')}
            {...register('cover_letter')}
          />
        </div>

        {errorMsg && (
          <p role="alert" className="flex items-start gap-2 rounded-md border border-red-800/30 bg-red-50 p-3 text-sm font-medium text-red-800">
            <AlertCircle size={18} className="mt-px shrink-0" aria-hidden="true" /> {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-manuscript-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    </>
  );
}
