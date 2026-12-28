import React, { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';

import { applicationSchema } from '@/components/careers/JobApplicationForm';
import { RESUME_DOCUMENT_TYPES, saveApplication, validateResume } from '@/services/applicationService';
import { APPLICATION_STATUSES, type JobApplication, type JobOption } from '@/types/application';

const editorSchema = applicationSchema.extend({
  job_id: z.string().min(1, 'Choose a position'),
  status: z.enum(APPLICATION_STATUSES),
});

type EditorForm = z.infer<typeof editorSchema>;

interface ApplicationEditorProps {
  application?: JobApplication;
  jobs: JobOption[];
  onCancel: () => void;
  onSaved: () => void;
}

const FIELDS = [
  { name: 'full_name', label: 'Full name *', type: 'text' },
  { name: 'email', label: 'Email *', type: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'linkedin', label: 'LinkedIn URL', type: 'url' },
  { name: 'portfolio', label: 'Portfolio URL', type: 'url' },
] as const;

const labelClass = 'block text-sm font-medium text-slate-300 mb-1.5';
const inputClass =
  'w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-neo-blue transition-colors';
const errorClass = 'mt-1.5 text-sm text-red-400';

export function ApplicationEditor({ application, jobs, onCancel, onSaved }: ApplicationEditorProps) {
  const [resume, setResume] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<EditorForm>({
    resolver: zodResolver(editorSchema),
    defaultValues: {
      job_id: application?.job_id ?? '',
      full_name: application?.full_name ?? '',
      email: application?.email ?? '',
      phone: application?.phone ?? '',
      linkedin: application?.linkedin ?? '',
      portfolio: application?.portfolio ?? '',
      cover_letter: application?.cover_letter ?? '',
      status: application?.status ?? 'new',
    },
  });

  const save = useMutation({
    mutationFn: (form: EditorForm) =>
      saveApplication(
        {
          job_id: form.job_id,
          full_name: form.full_name,
          email: form.email,
          phone: form.phone || null,
          linkedin: form.linkedin || null,
          portfolio: form.portfolio || null,
          cover_letter: form.cover_letter || null,
          status: form.status,
        },
        resume,
        application
      ),
    onSuccess: () => {
      toast.success('Application saved');
      onSaved();
    },
    onError: (err) => {
      console.error('Error saving application:', err);
      toast.error('Could not save the application. Please try again.');
    },
  });

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    const fileError = file ? validateResume(file, RESUME_DOCUMENT_TYPES) : null;
    setResumeError(fileError ?? '');
    setResume(fileError ? null : file);
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit((form) => { if (!resumeError) save.mutate(form); })}
      className="animate-in fade-in duration-500 max-w-4xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold text-white">{application ? 'Edit Application' : 'New Application'}</h1>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-slate-300 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={save.isPending}
            className="px-4 py-2 rounded-lg bg-neo-blue text-slate-900 font-bold hover:bg-neo-blue/90 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {save.isPending ? 'Saving...' : <><Check size={18} /> Save</>}
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="job_id" className={labelClass}>Position *</label>
          <select id="job_id" className={inputClass} {...register('job_id')}>
            <option value="">Choose a position</option>
            {jobs.map((job) => <option key={job.id} value={job.id}>{job.title}</option>)}
          </select>
          {errors.job_id && <p className={errorClass}>{errors.job_id.message}</p>}
        </div>
        <div>
          <label htmlFor="status" className={labelClass}>Status</label>
          <select id="status" className={`${inputClass} capitalize`} {...register('status')}>
            {APPLICATION_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
        </div>
        {FIELDS.map(({ name, label, type }) => (
          <div key={name}>
            <label htmlFor={name} className={labelClass}>{label}</label>
            <input id={name} type={type} className={inputClass} {...register(name)} />
            {errors[name] && <p className={errorClass}>{errors[name]?.message}</p>}
          </div>
        ))}
        <div>
          <label htmlFor="resume" className={labelClass}>
            {application?.resume_url ? 'Replace resume' : 'Resume'} (PDF, DOC, DOCX, max 5MB)
          </label>
          <input
            id="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleResumeChange}
            className="w-full text-sm text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-4 file:py-2.5 file:text-white"
          />
          {resumeError && <p className={errorClass}>{resumeError}</p>}
        </div>
        <div className="md:col-span-2">
          <label htmlFor="cover_letter" className={labelClass}>Cover letter</label>
          <textarea id="cover_letter" rows={6} className={inputClass} {...register('cover_letter')} />
        </div>
      </div>
    </form>
  );
}
