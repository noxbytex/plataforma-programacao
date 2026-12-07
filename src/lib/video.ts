export type Video = { provider: 'youtube' | 'vimeo'; id: string; embed: string; link: string };

/** Aceita links do YouTube (watch, youtu.be, shorts, embed) e do Vimeo. */
export function parseVideo(url: string | null | undefined): Video | null {
  if (!url) return null;
  let u: URL;
  try { u = new URL(url); } catch { return null; }
  if (u.protocol !== 'https:') return null;
  const host = u.hostname.replace(/^(www|m)\./, '');

  if (host === 'youtu.be') {
    const id = u.pathname.slice(1).split('/')[0];
    return /^[\w-]{11}$/.test(id) ? yt(id) : null;
  }
  if (host === 'youtube.com') {
    const v = u.searchParams.get('v');
    if (v && /^[\w-]{11}$/.test(v)) return yt(v);
    const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/);
    return m ? yt(m[1]) : null;
  }
  if (host === 'vimeo.com') {
    const m = u.pathname.match(/^\/(?:video\/)?(\d+)/);
    return m ? { provider: 'vimeo', id: m[1], embed: `https://player.vimeo.com/video/${m[1]}?dnt=1`, link: `https://vimeo.com/${m[1]}` } : null;
  }
  return null;
}

function yt(id: string): Video {
  return { provider: 'youtube', id, embed: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1&autoplay=1`, link: `https://youtu.be/${id}` };
}
