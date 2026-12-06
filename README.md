# Código do Zero - plataforma de ensino de programação

Next.js (App Router) + TypeScript + Tailwind + Supabase (PostgreSQL e Auth) + Vercel.

## Estado atual
Pronto: contas e login, proteção de rotas, banco com RLS, painel, trilha com aulas bloqueadas, aula com quiz corrigido no servidor, XP, conquistas, perfil.
Falta: conteúdo das 60 aulas, editor de código, projetos, trilha de segurança, certificado, área admin.

## Rodar localmente
1. `npm install`
2. Copie `.env.example` para `.env.local` e preencha com a URL e a chave **publishable** do seu projeto Supabase.
3. `npm run dev` e abra http://localhost:3000

## Banco de dados
Execute `supabase/migrations/001_schema_inicial.sql` no **SQL Editor** do Supabase.

## Publicar na Vercel
1. Em vercel.com, **Add New → Project** e importe este repositório.
2. Em **Environment Variables**, cadastre `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
3. Deploy. Depois, no Supabase, em **Authentication → URL Configuration**, ponha o endereço da Vercel em *Site URL* e adicione `https://SEU-SITE.vercel.app/**` em *Redirect URLs*.

## Segurança
- Nunca versione `.env*` com credenciais (o `.gitignore` já bloqueia).
- Chaves `secret`/`service_role` jamais usam o prefixo `NEXT_PUBLIC_`.
- XP, conclusão de aulas e conquistas só são gravados pela função `submit_quiz` no banco.
