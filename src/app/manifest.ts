import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Código do Zero',
    short_name: 'Código do Zero',
    description: 'Aprenda a programar em 60 dias, direto do celular.',
    start_url: '/painel',
    display: 'standalone',
    background_color: '#07040c',
    theme_color: '#07040c',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
