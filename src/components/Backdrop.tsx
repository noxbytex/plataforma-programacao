import { Ui } from './Ui';

/** Brilhos e coraçõezinhos espalhados pela página (decorativo). */
const stars = [
  { n: 'sparkle-a', h: 26, style: { left: '5%', top: '1.5%' } },
  { n: 'sparkle-b', h: 20, style: { right: '7%', top: '4%' } },
  { n: 'heart-pink', h: 22, style: { right: '6%', top: '15%' } },
  { n: 'sparkle-a', h: 22, style: { left: '3%', top: '24%' } },
  { n: 'heart-pixel-purple', h: 22, style: { right: '4%', top: '34%' } },
  { n: 'sparkle-b', h: 24, style: { left: '6%', top: '46%' } },
  { n: 'heart-outline', h: 22, style: { right: '5%', top: '58%' } },
  { n: 'sparkle-a', h: 20, style: { left: '4%', top: '70%' } },
  { n: 'heart-mini', h: 18, style: { right: '8%', top: '80%' } },
];

export function Scenery() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="pixel-checker absolute inset-x-0 top-0 h-[420px]" />
      {stars.map((s, i) => (
        <Ui key={i} name={s.n} h={s.h} className="twinkle absolute" style={{ ...s.style, animationDelay: `${(i % 5) * 0.6}s` }} />
      ))}
    </div>
  );
}

/** Laço de pixel pendurado por um fio, balançando. */
export function HangingBow({ className = '', length = 48, h = 30 }: { className?: string; length?: number; h?: number }) {
  return (
    <div aria-hidden className={`sway pointer-events-none absolute top-0 flex flex-col items-center ${className}`}>
      <span className="w-px bg-violet/60" style={{ height: length }} />
      <Ui name="bow-pixel" h={h} className="tint-purple" />
    </div>
  );
}

/** Borda de nuvens para separar seções. */
export function CloudEdge({ flip = false }: { flip?: boolean }) {
  return <div aria-hidden className={`cloud-edge w-full ${flip ? 'cloud-edge-flip' : ''}`} />;
}
