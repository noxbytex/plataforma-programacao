import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/nunito';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Código do Zero - aprenda programação', template: '%s | Código do Zero' },
  description: 'Curso gratuito de programação em 60 dias, do zero absoluto até a base para estudar programação avançada.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#07040c', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
