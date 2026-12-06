import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { SESSION_ONLY_COOKIE } from './client';

export async function createClient() {
  const store = await cookies();
  const sessionOnly = store.get(SESSION_ONLY_COOKIE)?.value === '1';
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => store.getAll(),
        setAll(list: { name: string; value: string; options: CookieOptions }[]) {
          try {
            list.forEach(({ name, value, options }) => {
              const o = sessionOnly ? { ...options, maxAge: undefined, expires: undefined } : options;
              store.set(name, value, o);
            });
          } catch {
            // chamado de Server Component: o middleware já renova a sessão
          }
        },
      },
    }
  );
}
