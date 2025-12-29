import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata: Metadata = {
  title: 'LB-Label - Mailbox Label Generator',
  description: 'Create printable labels for RENZ-compatible mailbox holders. Generate high-quality PDFs (99×24mm) optimized for RENZ post-2014 models. Free, simple, no signup required.',
  keywords: ['mailbox labels', 'label generator', 'printing', 'PDF', 'label maker', 'apartment labels', '99x24mm', 'RENZ compatible'],
  authors: [{ name: 'LB-Label Contributors' }],
  openGraph: {
    title: 'LB-Label - Mailbox Label Generator',
    description: 'Create printable labels for RENZ-compatible mailbox holders',
    url: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
    siteName: 'LB-Label',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
