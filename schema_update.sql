-- Run this in Supabase Dashboard → SQL Editor
-- Adds onboarding columns to profiles table

ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS onboarding_done      boolean       DEFAULT false,
  ADD COLUMN IF NOT EXISTS main_goal            text,
  ADD COLUMN IF NOT EXISTS monthly_savings_target numeric(10,2) DEFAULT 0,
  ADD COLUMN IF NOT EXISTS extra_income         numeric(10,2) DEFAULT 0,
  ADD COLUMN IF NOT EXISTS extra_charges        numeric(10,2) DEFAULT 0,
  ADD COLUMN IF NOT EXISTS goal_horizon_months  integer       DEFAULT 12,
  ADD COLUMN IF NOT EXISTS existing_safety_net  numeric(10,2) DEFAULT 0;
