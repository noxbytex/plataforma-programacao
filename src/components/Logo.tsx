import Link from 'next/link';
import Bow from './Bow';
export default function Logo({ href = '/' }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink">
      <span className="grid h-10 w-10 place-items-center rounded-2xl border-2 border-line bg-white shadow-[0_3px_0_#f8c8da]"><Bow className="h-6 w-8" /></span>
      <span>Código do Zero</span>
    </Link>
  );
}
