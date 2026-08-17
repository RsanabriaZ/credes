grant select, update on table public.agenda to authenticated;
grant select on table public.credits to authenticated;
grant select, insert, update on table public.payments to authenticated;

create policy "advisors_read_own_agenda"
on public.agenda
for select
to authenticated
using (advisor_id = (select auth.uid()));

create policy "advisors_update_own_agenda"
on public.agenda
for update
to authenticated
using (advisor_id = (select auth.uid()))
with check (
  advisor_id = (select auth.uid())
  and exists (
    select 1
    from public.credits credit
    where credit.id = agenda.credit_id
      and credit.advisor_id = (select auth.uid())
  )
);

create policy "advisors_read_own_credits"
on public.credits
for select
to authenticated
using (advisor_id = (select auth.uid()));

create policy "advisors_read_own_payments"
on public.payments
for select
to authenticated
using (advisor_id = (select auth.uid()));

create policy "advisors_insert_own_payments"
on public.payments
for insert
to authenticated
with check (
  advisor_id = (select auth.uid())
  and exists (
    select 1
    from public.credits credit
    where credit.id = payments.credit_id
      and credit.advisor_id = (select auth.uid())
  )
  and (
    agenda_id is null
    or exists (
      select 1
      from public.agenda visit
      where visit.id = payments.agenda_id
        and visit.credit_id = payments.credit_id
        and visit.advisor_id = (select auth.uid())
    )
  )
);

create policy "advisors_update_own_payments"
on public.payments
for update
to authenticated
using (advisor_id = (select auth.uid()))
with check (
  advisor_id = (select auth.uid())
  and exists (
    select 1
    from public.credits credit
    where credit.id = payments.credit_id
      and credit.advisor_id = (select auth.uid())
  )
  and (
    agenda_id is null
    or exists (
      select 1
      from public.agenda visit
      where visit.id = payments.agenda_id
        and visit.credit_id = payments.credit_id
        and visit.advisor_id = (select auth.uid())
    )
  )
);
