-- CloudBee website: complete database setup for a NEW, empty Supabase project.
-- Paste into Supabase Dashboard > SQL Editor and run once.
-- Same content as supabase/migrations, plus explicit access grants.
-- Contains no accounts or passwords. See DEPLOYMENT.md for the admin account.

BEGIN;


-- ===== 20260121023210_4ed24fc4-b173-40d0-81f6-49c72a6f3d9f.sql
-- Create beta access requests table
CREATE TABLE public.beta_access_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  role TEXT,
  use_case TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.beta_access_requests ENABLE ROW LEVEL SECURITY;

-- Create app_role enum for admin access
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Policy: Anyone can insert beta requests (public form)
CREATE POLICY "Anyone can submit beta request"
ON public.beta_access_requests
FOR INSERT
WITH CHECK (true);

-- Policy: Only admins can view beta requests
CREATE POLICY "Admins can view beta requests"
ON public.beta_access_requests
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Policy: Only admins can delete beta requests
CREATE POLICY "Admins can delete beta requests"
ON public.beta_access_requests
FOR DELETE
USING (public.has_role(auth.uid(), 'admin'));

-- User roles policies
CREATE POLICY "Users can view own roles"
ON public.user_roles
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles"
ON public.user_roles
FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- ===== 20260515220015_2786a0bd-8d31-4cf8-a6af-7397132af1a2.sql

CREATE TABLE public.contact_inquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT,
  email TEXT NOT NULL,
  interest TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact inquiry"
ON public.contact_inquiries FOR INSERT
WITH CHECK (true);

CREATE POLICY "Admins can view contact inquiries"
ON public.contact_inquiries FOR SELECT
USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete contact inquiries"
ON public.contact_inquiries FOR DELETE
USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE TABLE public.job_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  role TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  location TEXT,
  linkedin TEXT,
  portfolio TEXT,
  cover_letter TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit job application"
ON public.job_applications FOR INSERT
WITH CHECK (true);

CREATE POLICY "Admins can view job applications"
ON public.job_applications FOR SELECT
USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete job applications"
ON public.job_applications FOR DELETE
USING (public.has_role(auth.uid(), 'admin'::app_role));


-- ===== 20260515221020_f13901bd-d26f-49eb-99f8-85651410ce33.sql
-- Blog posts table
CREATE TABLE public.blog_posts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Announcement',
  cover_image_url TEXT,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published blog posts"
  ON public.blog_posts FOR SELECT
  USING (published = true OR public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert blog posts"
  ON public.blog_posts FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update blog posts"
  ON public.blog_posts FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete blog posts"
  ON public.blog_posts FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ===== 20260617000000_page_views.sql
-- ============================================================================
-- First-party page-view analytics (free, anonymous, GDPR-friendly)
-- ----------------------------------------------------------------------------
-- No cookies, no PII — just path + referrer + a random session id stored in
-- localStorage. Data lives in your own Supabase DB. Anyone can INSERT a view;
-- only admins can read/delete (mirrors the existing has_role() RLS pattern).
-- Run in Supabase Dashboard → SQL Editor (or via the CLI as a migration).
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.page_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL,
  referrer text,
  session_id text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS page_views_created_at_idx ON public.page_views (created_at DESC);
CREATE INDEX IF NOT EXISTS page_views_path_idx ON public.page_views (path);

ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can record a page view" ON public.page_views;
CREATE POLICY "Anyone can record a page view"
  ON public.page_views FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view page views" ON public.page_views;
CREATE POLICY "Admins can view page views"
  ON public.page_views FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins can delete page views" ON public.page_views;
CREATE POLICY "Admins can delete page views"
  ON public.page_views FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'::app_role));


-- ===== 20261008000001_remove_public_admin_bootstrap.sql
-- These legacy SECURITY DEFINER helpers were available to public API callers.
-- Admin role provisioning belongs to a private, owner-controlled DB session.
DROP FUNCTION IF EXISTS public.setup_admin_user();
DROP FUNCTION IF EXISTS public.create_admin_if_not_exists();

REVOKE ALL ON public.user_roles FROM anon;
GRANT SELECT ON public.user_roles TO authenticated;


-- ===== 20261008000002_bound_public_intake.sql
-- Enforce field limits in the database too, since browser validation is bypassable.
-- NOT VALID retains existing records while enforcing constraints on new writes.
ALTER TABLE public.contact_inquiries ADD CONSTRAINT contact_public_field_limits CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(email) BETWEEN 3 AND 255
  AND char_length(coalesce(company, '')) <= 150
  AND interest IN ('Pilot Program', 'Partnership', 'Investment', 'Research Collaboration', 'Other')
  AND char_length(btrim(message)) BETWEEN 10 AND 2000
) NOT VALID;

ALTER TABLE public.job_applications ADD CONSTRAINT applications_public_field_limits CHECK (
  char_length(btrim(full_name)) BETWEEN 2 AND 120
  AND char_length(email) BETWEEN 3 AND 255
  AND char_length(role) BETWEEN 1 AND 200
  AND char_length(coalesce(location, '')) <= 120
  AND char_length(coalesce(linkedin, '')) <= 255
  AND char_length(coalesce(portfolio, '')) <= 255
  AND char_length(btrim(cover_letter)) BETWEEN 10 AND 4000
) NOT VALID;

ALTER TABLE public.beta_access_requests ADD CONSTRAINT access_public_field_limits CHECK (
  char_length(btrim(full_name)) BETWEEN 2 AND 100
  AND char_length(email) BETWEEN 3 AND 255
  AND char_length(coalesce(company, '')) <= 100
  AND char_length(coalesce(role, '')) <= 100
  AND char_length(coalesce(use_case, '')) <= 1000
) NOT VALID;

ALTER TABLE public.page_views ADD CONSTRAINT page_views_public_field_limits CHECK (
  char_length(path) BETWEEN 1 AND 512
  AND left(path, 1) = '/'
  AND char_length(coalesce(referrer, '')) <= 255
  AND char_length(coalesce(session_id, '')) <= 100
) NOT VALID;


-- ===== 20261008000003_limit_repeat_intake.sql
-- Bound repeated submissions for the same sender across all public forms.
CREATE OR REPLACE FUNCTION public.limit_repeat_intake()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
DECLARE
  sender text := lower(btrim(NEW.email));
  recent_count bigint;
BEGIN
  -- Ignore client timestamps and serialise concurrent submissions by sender.
  NEW.created_at := now();
  PERFORM pg_advisory_xact_lock(hashtextextended('cloudbee-intake:' || sender, 0));
  SELECT
    (SELECT count(*) FROM public.contact_inquiries WHERE lower(btrim(email)) = sender AND created_at > now() - interval '15 minutes')
    + (SELECT count(*) FROM public.job_applications WHERE lower(btrim(email)) = sender AND created_at > now() - interval '15 minutes')
    + (SELECT count(*) FROM public.beta_access_requests WHERE lower(btrim(email)) = sender AND created_at > now() - interval '15 minutes')
    INTO recent_count;
  IF recent_count >= 5 THEN
    RAISE EXCEPTION 'Too many submissions. Please try again later.' USING ERRCODE = 'P0001';
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.limit_repeat_intake() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER contact_repeat_limit BEFORE INSERT ON public.contact_inquiries
  FOR EACH ROW EXECUTE FUNCTION public.limit_repeat_intake();
CREATE TRIGGER application_repeat_limit BEFORE INSERT ON public.job_applications
  FOR EACH ROW EXECUTE FUNCTION public.limit_repeat_intake();
CREATE TRIGGER access_repeat_limit BEFORE INSERT ON public.beta_access_requests
  FOR EACH ROW EXECUTE FUNCTION public.limit_repeat_intake();

CREATE INDEX contact_sender_created_idx ON public.contact_inquiries (lower(btrim(email)), created_at);
CREATE INDEX application_sender_created_idx ON public.job_applications (lower(btrim(email)), created_at);
CREATE INDEX access_sender_created_idx ON public.beta_access_requests (lower(btrim(email)), created_at);


-- ===== Access grants
-- Row level security above decides which rows; these decide which actions.
REVOKE ALL ON public.contact_inquiries, public.job_applications, public.beta_access_requests,
  public.page_views, public.blog_posts, public.user_roles FROM anon, authenticated;
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT INSERT ON public.contact_inquiries, public.job_applications, public.beta_access_requests,
  public.page_views TO anon, authenticated;
GRANT SELECT, DELETE ON public.contact_inquiries, public.job_applications, public.beta_access_requests,
  public.page_views TO authenticated;
GRANT SELECT ON public.blog_posts TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.blog_posts TO authenticated;
GRANT SELECT ON public.user_roles TO authenticated;

COMMIT;
