-- talent_network has RLS enabled but no policy allowing the public careers form to insert.
DROP POLICY IF EXISTS "Public can join talent network" ON public.talent_network;
CREATE POLICY "Public can join talent network"
ON public.talent_network FOR INSERT TO anon, authenticated
WITH CHECK (status = 'pending' AND resume_url LIKE 'talent-network/%');

-- Only add admin access when no policy lets anyone read the table yet,
-- so an existing (possibly stricter) admin policy is never widened.
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'talent_network' AND cmd IN ('ALL', 'SELECT')
  ) THEN
    CREATE POLICY "Admins have full access to talent_network"
    ON public.talent_network FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
END $$;
