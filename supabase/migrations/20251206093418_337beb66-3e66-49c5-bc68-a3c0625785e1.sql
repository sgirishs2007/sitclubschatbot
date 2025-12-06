-- Create users table for student login
CREATE TABLE public.users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  year TEXT NOT NULL,
  branch TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  usage_time_seconds INTEGER DEFAULT 0,
  is_locked BOOLEAN DEFAULT false,
  locked_until TIMESTAMP WITH TIME ZONE,
  otp_attempts INTEGER DEFAULT 0
);

-- Create developers table (fixed credentials)
CREATE TABLE public.developers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create club_leaders table
CREATE TABLE public.club_leaders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT,
  name TEXT NOT NULL,
  club_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, approved, rejected
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create clubs table
CREATE TABLE public.clubs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  leader TEXT,
  overview TEXT,
  activities TEXT,
  achievements TEXT,
  who_should_join TEXT,
  what_you_learn TEXT[],
  benefits TEXT,
  official_links JSONB,
  additional_info TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create feedback table
CREATE TABLE public.feedback (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_email TEXT NOT NULL,
  message TEXT NOT NULL,
  rating INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create otp_codes table
CREATE TABLE public.otp_codes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  otp_code TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  verified BOOLEAN DEFAULT false
);

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.developers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.club_leaders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.otp_codes ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access to clubs (needed for chatbot)
CREATE POLICY "Anyone can read clubs" ON public.clubs FOR SELECT USING (true);

-- Policies for users - allow public insert/select for login system
CREATE POLICY "Public can insert users" ON public.users FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can select users" ON public.users FOR SELECT USING (true);
CREATE POLICY "Public can update users" ON public.users FOR UPDATE USING (true);

-- Policies for developers
CREATE POLICY "Public can select developers" ON public.developers FOR SELECT USING (true);

-- Policies for club_leaders
CREATE POLICY "Public can insert club_leaders" ON public.club_leaders FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can select club_leaders" ON public.club_leaders FOR SELECT USING (true);
CREATE POLICY "Public can update club_leaders" ON public.club_leaders FOR UPDATE USING (true);

-- Policies for feedback
CREATE POLICY "Public can insert feedback" ON public.feedback FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can select feedback" ON public.feedback FOR SELECT USING (true);

-- Policies for otp_codes
CREATE POLICY "Public can insert otp" ON public.otp_codes FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can select otp" ON public.otp_codes FOR SELECT USING (true);
CREATE POLICY "Public can update otp" ON public.otp_codes FOR UPDATE USING (true);

-- Insert the developer account
INSERT INTO public.developers (email, password_hash) VALUES ('sgirishs2007@gmail.com', 'Vijaya@7580');

-- Policies for clubs management
CREATE POLICY "Public can insert clubs" ON public.clubs FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can update clubs" ON public.clubs FOR UPDATE USING (true);
CREATE POLICY "Public can delete clubs" ON public.clubs FOR DELETE USING (true);