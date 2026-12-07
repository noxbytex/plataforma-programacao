/* Ícones e enfeites da plataforma (arquivos em /public/ui). */
export function Ui({ name, h = 32, alt = '', className = '', eager = false, style }: { name: string; h?: number; alt?: string; className?: string; eager?: boolean; style?: React.CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/ui/${name}.png`}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      style={{ height: h, width: 'auto', ...style }}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  );
}
