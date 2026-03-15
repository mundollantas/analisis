import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Laboratorio Privado | Catálogo Biomolecular',
  description:
    'Presentación premium de formulaciones biomoleculares con estética de laboratorio europeo.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="dark">
      <body className="bg-base text-softGold antialiased selection:bg-gold/40 selection:text-white">
        {children}
      </body>
    </html>
  );
}
