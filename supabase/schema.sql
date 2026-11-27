-- Nosso Enxoval 2027
-- Execute este arquivo no SQL Editor do seu projeto Supabase.
-- Este modelo é público por escolha: qualquer pessoa com o link pode ler e alterar o checklist.
-- Não armazene dados pessoais ou sensíveis neste projeto.

create table if not exists public.checklist_items (
  id text primary key,
  completed boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.shared_notes (
  id integer primary key check (id = 1),
  content text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.checklist_items enable row level security;
alter table public.shared_notes enable row level security;

-- Acesso público anônimo: leitura e alteração das linhas do checklist.
drop policy if exists "Public can read checklist items" on public.checklist_items;
create policy "Public can read checklist items"
on public.checklist_items for select to anon using (true);

drop policy if exists "Public can insert checklist items" on public.checklist_items;
create policy "Public can insert checklist items"
on public.checklist_items for insert to anon with check (true);

drop policy if exists "Public can update checklist items" on public.checklist_items;
create policy "Public can update checklist items"
on public.checklist_items for update to anon using (true) with check (true);

-- Acesso público anônimo às anotações compartilhadas.
drop policy if exists "Public can read shared notes" on public.shared_notes;
create policy "Public can read shared notes"
on public.shared_notes for select to anon using (true);

drop policy if exists "Public can insert shared notes" on public.shared_notes;
create policy "Public can insert shared notes"
on public.shared_notes for insert to anon with check (id = 1);

drop policy if exists "Public can update shared notes" on public.shared_notes;
create policy "Public can update shared notes"
on public.shared_notes for update to anon using (id = 1) with check (id = 1);

-- Linha inicial para as anotações do casal.
insert into public.shared_notes (id, content)
values (1, '')
on conflict (id) do nothing;

-- Habilite Realtime para as duas tabelas.
do $$
begin
  alter publication supabase_realtime add table public.checklist_items;
exception when duplicate_object then null;
when undefined_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.shared_notes;
exception when duplicate_object then null;
when undefined_object then null;
end $$;


-- Garanta os privilégios de tabela para a role pública usada pelo navegador.
grant select, insert, update on public.checklist_items to anon;
grant select, insert, update on public.shared_notes to anon;
