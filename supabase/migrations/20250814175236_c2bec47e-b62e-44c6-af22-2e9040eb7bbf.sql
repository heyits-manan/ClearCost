-- Create waitlist users table for CloudCost Clarity
CREATE TABLE public.waitlist_users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT valid_email CHECK (email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Enable Row Level Security
ALTER TABLE public.waitlist_users ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert their email (public waitlist)
CREATE POLICY "Anyone can join waitlist" 
ON public.waitlist_users 
FOR INSERT 
WITH CHECK (true);

-- Create policy to prevent viewing others' emails (privacy)
CREATE POLICY "Users cannot view waitlist emails" 
ON public.waitlist_users 
FOR SELECT 
USING (false);

-- Create index for email lookups
CREATE INDEX idx_waitlist_users_email ON public.waitlist_users(email);
CREATE INDEX idx_waitlist_users_created_at ON public.waitlist_users(created_at);