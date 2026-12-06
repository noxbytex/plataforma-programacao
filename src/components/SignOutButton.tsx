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
    <button onClick={out} className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-neutral-400 hover:bg-raised hover:text-white" aria-label="Sair da conta">
      <LogOut size={16} /> <span className="hidden sm:inline">Sair</span>
    </button>
  );
}
