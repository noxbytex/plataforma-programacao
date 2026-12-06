export default function Bow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} role="img" aria-label="Laço rosa">
      <g stroke="#9c1048" strokeWidth="3" strokeLinejoin="round">
        <path d="M60 40 C 40 8, 5 6, 7 36 C 9 66, 40 72, 60 40 Z" fill="#ec4a8a" />
        <path d="M60 40 C 80 8, 115 6, 113 36 C 111 66, 80 72, 60 40 Z" fill="#ec4a8a" />
        <ellipse cx="60" cy="40" rx="11" ry="14" fill="#d61f69" />
      </g>
      <path d="M20 26 C 26 18, 38 18, 46 28" stroke="#fff" strokeOpacity=".6" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M100 26 C 94 18, 82 18, 74 28" stroke="#fff" strokeOpacity=".6" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
