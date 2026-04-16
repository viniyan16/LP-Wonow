-- Fix: subscriptions_delete_to_app_webhook used extensions.net.http_post (3-part name).
--
-- pg_net creates functions in the `net` schema, not `extensions.net`. Postgres
-- parsed `extensions.net.http_post` as `database.schema.function` and errored
-- with "cross-database references are not implemented" whenever the trigger
-- fired.
--
-- Canonical evidence of the broken call + the fix is in:
-- .planning/phases/04-auth-urls-email-templates-resend-smtp-db-webhook/04-VERIFICATION.md § SUPA-04.
--
-- The function body stays identical except for the schema-qualified call:
--   extensions.net.http_post(...)  ->  net.http_post(...)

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

  select net.http_post(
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
