-- Some hosted projects expose the default DDL event trigger to mobile roles.
-- Revoking direct execute does not disable the trigger.
do $$
begin
 if exists(select from pg_proc where oid=to_regprocedure('public.rls_auto_enable()')
 and prorettype='event_trigger'::regtype) then
  revoke execute on function public.rls_auto_enable() from public,anon,authenticated;
 end if;
end $$;
