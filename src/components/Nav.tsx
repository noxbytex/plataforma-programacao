import Logo from './Logo';
import SignOutButton from './SignOutButton';
import BottomNav from './BottomNav';

export default function Nav() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b-2 border-line bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <Logo href="/painel" />
          <SignOutButton />
        </div>
      </header>
      <BottomNav />
    </>
  );
}
