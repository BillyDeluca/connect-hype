-- OPCIONAL. Rode no SQL Editor do Supabase só se quiser que o banco também respeite os cargos.
-- Não cria tabelas: só troca as regras de acesso (RLS) da tabela docs.
-- Quem pode gravar: Admin, ou quem tem (no perfil ou no cargo) alguma permissão de edição
-- (terminada em _edit, _mod ou "usr"). Qualquer pessoa logada pode incluir RPs e registrar auditoria.
create or replace function pode_editar() returns boolean language sql security definer set search_path = public stable as $$
  select exists (
    select 1 from docs u
    where u.col = 'users' and u.data->>'uid' = auth.uid()::text
      and (
        u.data->>'nivel' = 'Admin'
        or exists (select 1 from jsonb_array_elements_text(coalesce(u.data->'perms','[]'::jsonb)) p
                   where right(p,5) = '_edit' or right(p,4) = '_mod' or p = 'usr')
        or exists (select 1 from docs c, jsonb_array_elements_text(coalesce(c.data->'perms','[]'::jsonb)) p
                   where c.col = 'cargos' and c.id = u.data->>'cargo'
                     and (right(p,5) = '_edit' or right(p,4) = '_mod' or p = 'usr'))
      )
  )
$$;
drop policy if exists "admin altera tudo" on docs;
drop policy if exists "quem edita altera" on docs;
create policy "quem edita altera" on docs for all to authenticated using (pode_editar()) with check (pode_editar());

