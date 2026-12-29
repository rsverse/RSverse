-- Idempotent RLS fix for RSverse internship & admin CRUD operations
-- Run this in Supabase Dashboard -> SQL Editor to enable full Admin CRUD
-- and ensure non-blocked students can apply, submit tasks, and take quizzes.

-- 0. profiles (allow signed-in users to read/create/update their own profile)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users insert own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Admins manage profiles" ON public.profiles;

CREATE POLICY "Users view own profile"
  ON public.profiles FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users insert own profile"
  ON public.profiles FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own profile"
  ON public.profiles FOR UPDATE TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'))
  WITH CHECK (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins manage profiles"
  ON public.profiles FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 1. internship_domains
ALTER TABLE public.internship_domains ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public view active domains" ON public.internship_domains;
DROP POLICY IF EXISTS "Anyone can view active domains" ON public.internship_domains;
DROP POLICY IF EXISTS "Admins manage domains" ON public.internship_domains;

CREATE POLICY "Anyone can view active domains"
  ON public.internship_domains FOR SELECT
  USING (is_active = true OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins manage domains"
  ON public.internship_domains FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 2. internship_tasks
ALTER TABLE public.internship_tasks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can view internship tasks" ON public.internship_tasks;
DROP POLICY IF EXISTS "Authenticated view internship tasks" ON public.internship_tasks;
DROP POLICY IF EXISTS "Admins manage tasks" ON public.internship_tasks;

CREATE POLICY "Anyone can view internship tasks"
  ON public.internship_tasks FOR SELECT
  USING (true);

CREATE POLICY "Admins manage tasks"
  ON public.internship_tasks FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 3. internship_applications (fixes both student applications & Admin "+ Add Application")
ALTER TABLE public.internship_applications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users view own applications" ON public.internship_applications;
DROP POLICY IF EXISTS "Users can apply for internships" ON public.internship_applications;
DROP POLICY IF EXISTS "Users insert own applications" ON public.internship_applications;
DROP POLICY IF EXISTS "Users can insert own applications" ON public.internship_applications;
DROP POLICY IF EXISTS "Admins manage applications" ON public.internship_applications;
DROP POLICY IF EXISTS "Admins manage all applications" ON public.internship_applications;

CREATE POLICY "Users view own applications"
  ON public.internship_applications FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users insert own applications"
  ON public.internship_applications FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND COALESCE(status, 'pending') = 'pending'
    AND NOT EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.user_id = auth.uid() AND COALESCE(p.is_blocked, false) = true
    )
    AND NOT EXISTS (
      SELECT 1 FROM public.internship_applications existing
      WHERE existing.user_id = auth.uid()
        AND existing.status IN ('pending', 'approved')
    )
  );

-- Enforce max 1 pending/approved internship per student; next unlocks after completion/rejection
CREATE OR REPLACE FUNCTION public.enforce_single_active_internship()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.status IN ('pending', 'approved') THEN
    IF EXISTS (
      SELECT 1 FROM public.internship_applications
      WHERE user_id = NEW.user_id
        AND id <> COALESCE(NEW.id, '00000000-0000-0000-0000-000000000000'::uuid)
        AND status IN ('pending', 'approved')
    ) THEN
      RAISE EXCEPTION 'Only one active or pending internship is allowed at a time. Complete your current internship before applying for another.'
        USING ERRCODE = '23505';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_single_active_internship ON public.internship_applications;
CREATE TRIGGER trg_single_active_internship
  BEFORE INSERT OR UPDATE OF status, user_id
  ON public.internship_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_single_active_internship();

CREATE POLICY "Admins manage applications"
  ON public.internship_applications FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 4. internship_submissions
ALTER TABLE public.internship_submissions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users view own submissions" ON public.internship_submissions;
DROP POLICY IF EXISTS "Users insert own submissions" ON public.internship_submissions;
DROP POLICY IF EXISTS "Users update own submissions" ON public.internship_submissions;
DROP POLICY IF EXISTS "Admins manage submissions" ON public.internship_submissions;

CREATE POLICY "Users view own submissions"
  ON public.internship_submissions FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.internship_applications a
      WHERE a.id = application_id AND a.user_id = auth.uid()
    )
    OR public.has_role(auth.uid(), 'admin')
  );

CREATE POLICY "Users insert own submissions"
  ON public.internship_submissions FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.internship_applications a
      WHERE a.id = application_id
        AND a.user_id = auth.uid()
        AND a.status = 'approved'
    )
  );

CREATE POLICY "Users update own submissions"
  ON public.internship_submissions FOR UPDATE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.internship_applications a
      WHERE a.id = application_id
        AND a.user_id = auth.uid()
        AND a.status = 'approved'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.internship_applications a
      WHERE a.id = application_id
        AND a.user_id = auth.uid()
        AND a.status = 'approved'
    )
  );

CREATE POLICY "Admins manage submissions"
  ON public.internship_submissions FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 5. internship_certificates (publicly verifiable, Admin-only write)
ALTER TABLE public.internship_certificates ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Certificates publicly viewable" ON public.internship_certificates;
DROP POLICY IF EXISTS "Admins manage certificates" ON public.internship_certificates;

CREATE POLICY "Certificates publicly viewable"
  ON public.internship_certificates FOR SELECT
  USING (true);

CREATE POLICY "Admins manage certificates"
  ON public.internship_certificates FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 6. support_tickets (ensure Admins can also update/delete tickets)
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Admins manage support tickets" ON public.support_tickets;

CREATE POLICY "Admins manage support tickets"
  ON public.support_tickets FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

NOTIFY pgrst, 'reload schema';
