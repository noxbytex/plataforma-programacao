'use client';
import { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';
import { Ui } from './Ui';
import type { Video } from '@/lib/video';

/** O vídeo só é carregado quando o aluno toca em assistir (economiza dados e não envia nada ao YouTube antes). */
export default function VideoPlayer({ video, title, credit }: { video: Video; title: string; credit?: string | null }) {
  const [on, setOn] = useState(false);
  return (
    <section className="card !p-3 sm:!p-4" aria-label="Vídeo da aula">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-violet/40 bg-[#10081c]">
        {on ? (
          <iframe
            src={video.embed}
            title={`Vídeo: ${title}`}
            className="absolute inset-0 h-full w-full"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button onClick={() => setOn(true)} className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-center" aria-label={`Assistir ao vídeo: ${title}`}>
            <Ui name="sparkle-a" h={22} className="twinkle absolute left-5 top-5" />
            <Ui name="heart-pink" h={20} className="float absolute bottom-5 right-6" />
            <span className="grid h-16 w-16 place-items-center rounded-full bg-brand shadow-[0_0_30px_rgba(236,72,153,0.5)] transition group-active:scale-95">
              <Play size={28} className="ml-1 fill-white text-white" />
            </span>
            <span className="px-6 text-sm font-bold text-ink">Assistir ao vídeo da aula</span>
          </button>
        )}
      </div>
      {credit && <p className="mt-2 text-center text-xs text-ink/60">Vídeo de {credit}</p>}
      <a href={video.link} target="_blank" rel="noopener noreferrer" className="mt-2 flex min-h-[40px] items-center justify-center gap-1.5 text-xs text-ink/55 hover:text-pink">
        Não abriu? Assista no {video.provider === 'youtube' ? 'YouTube' : 'Vimeo'} <ExternalLink size={12} />
      </a>
    </section>
  );
}
