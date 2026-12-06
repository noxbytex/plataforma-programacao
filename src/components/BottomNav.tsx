'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, User } from 'lucide-react';

const items = [
  { href: '/painel', label: 'Início', Icon: Home, match: ['/painel'] },
  { href: '/curso', label: 'Curso', Icon: BookOpen, match: ['/curso', '/aula'] },
  { href: '/perfil', label: 'Perfil', Icon: User, match: ['/perfil'] },
];

export default function BottomNav() {
  const path = usePathname();
  return (
    <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-surface/95 backdrop-blur" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <ul className="mx-auto grid max-w-md grid-cols-3 gap-1 px-3 py-2">
        {items.map(({ href, label, Icon, match }) => {
          const active = match.some((m) => path === m || path.startsWith(m + '/'));
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? 'page' : undefined} className={`flex flex-col items-center gap-0.5 rounded-2xl py-2 text-xs font-bold transition ${active ? 'bg-raised text-pink' : 'text-ink/60'}`}>
                <Icon size={22} strokeWidth={active ? 2.6 : 2} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
