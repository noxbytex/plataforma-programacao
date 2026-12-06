import Link from 'next/link';
export default function Logo({ href = '/' }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 font-bold tracking-tight text-white">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-pink font-mono text-sm text-black">{'</>'}</span>
      <span>Código do Zero</span>
    </Link>
  );
}
