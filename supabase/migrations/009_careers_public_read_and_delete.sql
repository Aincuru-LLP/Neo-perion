-- The careers table had RLS enabled but only an admin policy, so visitors who were
-- not signed in as an admin saw no jobs on the public careers page.
DROP POLICY IF EXISTS "Public can view open careers" ON public.careers;
CREATE POLICY "Public can view open careers"
ON public.careers FOR SELECT TO anon, authenticated
USING (published = true);

-- Deleting a job that had applications was rejected. Keep the applications instead.
ALTER TABLE public.job_applications DROP CONSTRAINT IF EXISTS job_applications_job_id_fkey;
ALTER TABLE public.job_applications
ADD CONSTRAINT job_applications_job_id_fkey
FOREIGN KEY (job_id) REFERENCES public.careers(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS job_applications_job_id_idx ON public.job_applications (job_id);

-- Lets an admin remove the resume file when deleting an application.
DROP POLICY IF EXISTS "Only admins can delete resumes" ON storage.objects;
CREATE POLICY "Only admins can delete resumes"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'resumes' AND (SELECT public.is_admin(auth.uid())));
