CREATE TABLE public.project_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name text NOT NULL,
  organisation text NOT NULL DEFAULT '',
  email text NOT NULL,
  whatsapp text NOT NULL DEFAULT '',
  country text NOT NULL,
  service text NOT NULL,
  budget text NOT NULL DEFAULT '',
  description text NOT NULL
);
CREATE INDEX project_enquiries_created_at_idx ON public.project_enquiries (created_at DESC);
GRANT ALL ON public.project_enquiries TO service_role;
ALTER TABLE public.project_enquiries ENABLE ROW LEVEL SECURITY;