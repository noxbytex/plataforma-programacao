import Link from 'next/link';
import Logo from './Logo';
import SignOutButton from './SignOutButton';

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Logo href="/painel" />
        <nav className="flex items-center gap-1 text-sm sm:gap-3">
          <Link href="/painel" className="rounded-full px-3 py-1.5 hover:bg-raised">Painel</Link>
          <Link href="/curso" className="rounded-full px-3 py-1.5 hover:bg-raised">Curso</Link>
          <Link href="/perfil" className="rounded-full px-3 py-1.5 hover:bg-raised">Perfil</Link>
          <SignOutButton />
        </nav>
      </div>
    </header>
  );
}
