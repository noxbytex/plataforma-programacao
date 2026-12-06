import Link from 'next/link';
import Bow from './Bow';
export default function Logo({ href = '/' }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink">
      <span className="grid h-10 w-10 place-items-center rounded-2xl border-2 border-line bg-surface shadow-[0_3px_0_#3d2266]"><Bow className="h-6 w-8" /></span>
      <span>Código do Zero</span>
    </Link>
  );
}
