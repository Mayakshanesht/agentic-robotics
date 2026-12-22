-- Explicit access grants. Row level security decides which rows; these decide which actions.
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
