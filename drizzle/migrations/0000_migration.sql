CREATE TABLE public.booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  service text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time text NOT NULL,
  backup_date date,
  location_mode text NOT NULL,
  location text,
  vibe text,
  wardrobes int,
  estimate text NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  people_count int NOT NULL,
  notes text,
  ip text,
  email_status text NOT NULL DEFAULT 'pending'
);
GRANT ALL ON public.booking_requests TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX booking_requests_ip_created ON public.booking_requests (ip, created_at);