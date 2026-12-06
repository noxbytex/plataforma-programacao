'use client';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function SignOutButton() {
  const router = useRouter();
  async function out() {
    await createClient().auth.signOut();
    router.push('/');
    router.refresh();
  }
  return (
    <button onClick={out} className="flex items-center gap-1.5 rounded-full border-2 border-line bg-surface px-3 py-2 text-sm font-bold text-ink/70 hover:border-pink hover:text-pink" aria-label="Sair da conta">
      <LogOut size={16} /> Sair
    </button>
  );
}
