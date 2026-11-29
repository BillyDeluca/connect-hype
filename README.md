# Connect Hype · Painel (Vercel + Supabase)

## 1. Supabase (banco e login) — supabase.com
1. Crie uma conta e um projeto novo (guarde a senha do banco).
2. **SQL Editor → New query**: cole `supabase.sql` → Run. Depois cole `seed.sql` → Run (traz famílias, produtos, RPs, usuários e locais já cadastrados).
3. **Authentication → Providers → Email**: deixe o login por e-mail ligado e **desligue "Confirm email"**.
4. **Project Settings → API**: copie a **Project URL**, a chave **anon public** e a chave **service_role** (secreta: nunca coloque no index.html).

## 2. index.html
Abra o `index.html` e troque no começo do script:
- `COLE_AQUI_A_URL_DO_SUPABASE` → Project URL
- `COLE_AQUI_A_CHAVE_ANON_PUBLICA` → chave anon public

## 3. Vercel — vercel.com
1. Suba esta pasta para um repositório no GitHub e importe na Vercel (ou use `npx vercel` na pasta).
2. Em **Settings → Environment Variables** crie:
   - `SUPABASE_URL` = Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = chave service_role
3. Faça o deploy. O link gerado é o do painel.

## 4. Primeiro acesso
- Abra o site: aparece "Primeiro acesso". Digite o login `billy` e crie uma senha: ele assume o perfil de Admin que já veio importado.
- Em **Criadores e acessos**, edite cada usuário (ex.: mk) e defina a senha dele. As senhas antigas não migram.
- Logins: só letras minúsculas, números, ponto, hífen e _. Senha: mínimo 6 caracteres.

## Observações
- As fotos dos locais não migram (ficam no Claude): envie de novo pela aba Locais.
- As fotos ficam em um bucket público: quem tiver o link direto de uma foto consegue abrir.
- As permissões por aba são controladas pelo painel; o banco só exige que a pessoa esteja logada.
- Se o Supabase grátis pausar por falta de uso, abra o painel dele e clique em Resume project.
