import { supabase } from '@/lib/supabase';

const RESUME_BUCKET = 'resumes';
const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const SIGNED_URL_SECONDS = 300;

export const RESUME_DOCUMENT_TYPES = ['pdf', 'doc', 'docx'];
export const RESUME_DOCUMENT_OR_IMAGE_TYPES = ['pdf', 'jpg', 'jpeg', 'png', 'webp'];

const getExtension = (file: File) => file.name.split('.').pop()?.toLowerCase() ?? '';

/** Returns an error message, or null when the file is acceptable. */
export function validateResume(file: File, allowedTypes: string[]): string | null {
  if (!allowedTypes.includes(getExtension(file))) {
    return `Unsupported file type. Please upload: ${allowedTypes.join(', ').toUpperCase()}`;
  }
  if (file.size > MAX_RESUME_BYTES) return 'File size must be less than 5MB';
  return null;
}

/** Uploads to the private resumes bucket and returns the storage path (not a public URL). */
export async function uploadResume(file: File, folder: string): Promise<string> {
  const path = `${folder}/${crypto.randomUUID()}.${getExtension(file)}`;
  const { error } = await supabase.storage.from(RESUME_BUCKET).upload(path, file);
  if (error) {
    console.error('Resume upload failed:', error);
    throw new Error('Failed to upload resume. Please try again.');
  }
  return path;
}

/** Emails the admin. The application is already saved, so a failure is only logged. */
export async function notifyApplication(
  table: 'job_applications' | 'talent_network',
  id: string
): Promise<void> {
  try {
    const { error } = await supabase.functions.invoke('notify-application', { body: { table, id } });
    if (error) throw error;
  } catch (err) {
    console.error('Application saved, but the email notification failed:', err);
  }
}

/** Applicant-supplied links are untrusted: only http(s) is safe to render as a link. */
export function getSafeUrl(value?: string | null): string | null {
  return value && /^https?:\/\//i.test(value) ? value : null;
}

/** Opens a resume in a new tab, using a short-lived signed URL for private files. */
export async function openResume(resumeUrl: string): Promise<void> {
  // Open the tab before awaiting, otherwise popup blockers reject it.
  const tab = window.open('', '_blank');
  if (tab) tab.opener = null;
  try {
    let url = getSafeUrl(resumeUrl);
    if (!url) {
      const { data, error } = await supabase.storage
        .from(RESUME_BUCKET)
        .createSignedUrl(resumeUrl, SIGNED_URL_SECONDS);
      if (error) throw error;
      url = data.signedUrl;
    }
    if (!tab) throw new Error('Popup blocked');
    tab.location.href = url;
  } catch (err) {
    tab?.close();
    console.error('Error opening resume:', err);
    alert('Could not open the resume. Please allow popups and try again.');
  }
}
