import { createBrowserClient } from '@supabase/ssr';

export const SESSION_ONLY_COOKIE = 'plat-session-only';

/** remember=false cria cookies de sessão (somem ao fechar o navegador). */
export function createClient(remember = true) {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    remember ? undefined : { cookieOptions: { maxAge: undefined } }
  );
}
