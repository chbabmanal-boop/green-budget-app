-- ─────────────────────────────────────────────────────────────────────────
-- Green Budjet — Supabase schema
-- Paste this in Supabase Dashboard → SQL Editor → New query → Run
--
-- IMPORTANT: Disable email confirmation in Authentication → Settings →
--   "Enable email confirmations" → OFF  (so users log in immediately)
-- ─────────────────────────────────────────────────────────────────────────

-- PROFILES ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID    PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email       TEXT,
  name        TEXT    DEFAULT 'Utilisateur',
  weather     TEXT    DEFAULT 'sun',
  buffer_pct  INTEGER DEFAULT 15,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own_profile_select" ON public.profiles FOR SELECT  USING (auth.uid() = id);
CREATE POLICY "own_profile_insert" ON public.profiles FOR INSERT  WITH CHECK (auth.uid() = id);
CREATE POLICY "own_profile_update" ON public.profiles FOR UPDATE  USING (auth.uid() = id);

-- CHARGES -----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.charges (
  id           UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID    NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  type         TEXT    NOT NULL,
  cat          TEXT,
  label        TEXT    NOT NULL,
  amount       NUMERIC(10,2) NOT NULL,
  freq         TEXT    DEFAULT 'monthly',
  date         TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.charges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own_charges" ON public.charges FOR ALL USING (auth.uid() = user_id);

-- TRANSACTIONS ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.transactions (
  id           UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID    NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  date         TEXT,
  icon         TEXT,
  label        TEXT    NOT NULL,
  category     TEXT,
  amount       NUMERIC(10,2) NOT NULL,
  type         TEXT    DEFAULT 'debit',
  deal         TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own_transactions" ON public.transactions FOR ALL USING (auth.uid() = user_id);

-- GOALS -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.goals (
  id           UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID    NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  title        TEXT    NOT NULL,
  emoji        TEXT,
  target       NUMERIC(10,2) NOT NULL,
  current      NUMERIC(10,2) DEFAULT 0,
  color        TEXT    DEFAULT '#79F3FF',
  deadline     TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.goals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own_goals" ON public.goals FOR ALL USING (auth.uid() = user_id);

-- AUTO-CREATE PROFILE ON SIGNUP -------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
