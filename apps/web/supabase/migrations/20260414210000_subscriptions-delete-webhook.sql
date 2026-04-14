-- Subscriptions DELETE -> app webhook
--
-- Fires a POST to https://<canonical-host>/api/db/webhook on every DELETE
-- against public.subscriptions. The X-Supabase-Event-Signature header is
-- read from Supabase Vault (secret name: wonow_db_webhook_signature) so
-- the plaintext never lands in pg_proc / backups / git.
--
-- The matching shared value lives as SUPABASE_DB_WEBHOOK_SECRET in Vercel
-- Production + Preview (ENV-04); the app validates it via @kit/database-webhooks.
--
-- Bootstrap for the Vault secret itself happens out-of-band via the
-- Supabase Management API (runbook § 7 / phase closure); the secret value
-- is NEVER committed to git. If a fresh environment is bootstrapped from
-- this migration alone, the trigger function will RAISE until the secret
-- is seeded.
--
-- Canonical evidence: .planning/phases/04-auth-urls-email-templates-resend-smtp-db-webhook/04-VERIFICATION.md § SUPA-04.

create extension if not exists pg_net with schema extensions;

create or replace function public.subscriptions_delete_to_app_webhook()
returns trigger
language plpgsql
security definer
set search_path = ''
as $fn$
declare
  request_id bigint;
  sig text;
begin
  select decrypted_secret into sig
  from vault.decrypted_secrets
  where name = 'wonow_db_webhook_signature'
  limit 1;

  if sig is null then
    raise exception 'wonow_db_webhook_signature missing from vault — bootstrap via Management API before enabling this trigger';
  end if;

  select extensions.net.http_post(
    url := 'https://wonow.company/api/db/webhook',
    body := jsonb_build_object(
      'type', 'DELETE',
      'table', 'subscriptions',
      'schema', 'public',
      'record', null,
      'old_record', to_jsonb(old)
    ),
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'X-Supabase-Event-Signature', sig
    ),
    timeout_milliseconds := 5000
  ) into request_id;

  return old;
end;
$fn$;

drop trigger if exists subscriptions_delete_to_app on public.subscriptions;
create trigger subscriptions_delete_to_app
  after delete on public.subscriptions
  for each row
  execute function public.subscriptions_delete_to_app_webhook();
