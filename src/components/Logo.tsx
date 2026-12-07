import Link from 'next/link';
import { Ui } from './Ui';
export default function Logo({ href = '/' }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 text-lg font-extrabold uppercase tracking-tight text-ink">
      <Ui name="bow-pink" h={30} eager />
      <span>Código do <span className="text-pink">Zero</span></span>
    </Link>
  );
}
