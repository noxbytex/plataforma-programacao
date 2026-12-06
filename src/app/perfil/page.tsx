import { redirect } from 'next/navigation';
import Nav from '@/components/Nav';
import ProfileForm from '@/components/ProfileForm';
import { createClient } from '@/lib/supabase/server';

export const metadata = { title: 'Perfil' };
export const dynamic = 'force-dynamic';

export default async function Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/entrar');
  const { data: p } = await supabase.from('profiles').select('display_name, ranking_opt_in').eq('id', user.id).maybeSingle();

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-md space-y-6 px-4 pt-6 pb-28">
        <h1 className="text-3xl font-bold text-ink">Seu perfil</h1>
        <div className="card space-y-5">
          <div>
            <p className="label">E-mail (só você vê)</p>
            <p className="text-ink">{user.email}</p>
          </div>
          <ProfileForm userId={user.id} name={p?.display_name ?? ''} ranking={p?.ranking_opt_in ?? false} />
        </div>
      </main>
    </>
  );
}
