-- Fixes 403 when an admin saves a job posting, and limits hiring data to real admins.
-- Admins are users with role 'admin' in public.user_roles.
-- After running this, grant the role to each admin account by adding a user_roles row.

CREATE OR REPLACE FUNCTION public.is_admin(uid uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles r WHERE r.user_id = uid AND r.role = 'admin');
$$;
REVOKE ALL ON FUNCTION public.is_admin(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin(uuid) TO authenticated;

CREATE INDEX IF NOT EXISTS user_roles_user_id_idx ON public.user_roles (user_id);

-- Replaces the older rules that treated every signed-in user as an admin.
DROP POLICY IF EXISTS "Admins have full access to careers" ON public.careers;
CREATE POLICY "Admins have full access to careers"
ON public.careers FOR ALL TO authenticated
USING ((SELECT public.is_admin(auth.uid()))) WITH CHECK ((SELECT public.is_admin(auth.uid())));

DROP POLICY IF EXISTS "Admins have full access to job_applications" ON public.job_applications;
CREATE POLICY "Admins have full access to job_applications"
ON public.job_applications FOR ALL TO authenticated
USING ((SELECT public.is_admin(auth.uid()))) WITH CHECK ((SELECT public.is_admin(auth.uid())));

DROP POLICY IF EXISTS "Admins have full access to talent_network" ON public.talent_network;
CREATE POLICY "Admins have full access to talent_network"
ON public.talent_network FOR ALL TO authenticated
USING ((SELECT public.is_admin(auth.uid()))) WITH CHECK ((SELECT public.is_admin(auth.uid())));

DROP POLICY IF EXISTS "Only authenticated users can view resumes" ON storage.objects;
DROP POLICY IF EXISTS "Only admins can view resumes" ON storage.objects;
CREATE POLICY "Only admins can view resumes"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'resumes' AND (SELECT public.is_admin(auth.uid())));
