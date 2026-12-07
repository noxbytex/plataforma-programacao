'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Ui } from './Ui';

const items = [
  { href: '/painel', label: 'Início', icon: 'ic-home', match: ['/painel'] },
  { href: '/curso', label: 'Curso', icon: 'ic-book', match: ['/curso', '/aula'] },
  { href: '/perfil', label: 'Perfil', icon: 'ic-gear', match: ['/perfil'] },
];

export default function BottomNav() {
  const path = usePathname();
  return (
    <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-violet/40 bg-surface/95 backdrop-blur" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <ul className="mx-auto grid max-w-md grid-cols-3 gap-1 px-3 py-2">
        {items.map(({ href, label, icon, match }) => {
          const active = match.some((m) => path === m || path.startsWith(m + '/'));
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? 'page' : undefined} className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-xs font-bold transition ${active ? 'bg-raised text-pink' : 'text-ink/60'}`}>
                <Ui name={icon} h={active ? 30 : 26} className={active ? '' : 'opacity-60'} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
