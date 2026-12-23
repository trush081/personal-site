-- Runs before the migrations. Supabase created this function on the live project, and
-- 0002_cleanup.sql changes its permissions, so a fresh database needs a stand-in.
create or replace function public.rls_auto_enable()
returns event_trigger
language plpgsql
as $$ begin end; $$;
