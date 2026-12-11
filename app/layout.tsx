import type { Metadata } from 'next';
import './globals.css';
import Header from './../components/Header/Header';
import Footer from './../components/Footer/Footer';
import TanStackProvider from './../components/TanStackProvider/TanStackProvider';
import { Roboto } from 'next/font/google';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NoteHub',
  description: 'A simple and efficient application for managing personal notes',
  openGraph: {
    title: 'NoteHub',
    description: 'A simple and efficient application for managing personal notes',
    url: 'https://08-zustand-plum-omega.vercel.app/',
    siteName: 'NoteHub',
    images: [
      {
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
        width: 1200,
        height: 630,
        alt: 'NoteHub - personal notes application',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NoteHub',
    description: 'A simple and efficient application for managing personal notes',
    images: ['https://ac.goit.global/fullstack/react/notehub-og-meta.jpg'],
  },
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{ children: React.ReactNode; modal: React.ReactNode }>) {
  return (
    <html lang='en'>
      <body className={roboto.variable}>
        <TanStackProvider>
          <Header />
          <main>
            {children} {modal}
          </main>
          <Footer />
        </TanStackProvider>
      </body>
    </html>
  );
}
