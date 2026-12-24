import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { GoogleAnalytics } from '@next/third-parties/google';

import { SITE_URL } from '@/shared/config/site';
import { cn } from '@/shared/lib/utils/cn';
import { CookieConsent } from '@/shared/ui/components/cookie-consent';
import { Footer } from '@/shared/ui/components/footer';
import { Header } from '@/shared/ui/components/header';
import { Dialog } from '@/shared/ui/kit/dialog';

import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

// './' resolves to the current pathname, so every page gets its own canonical.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: './' },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  return (
    <html lang={(await params).locale ?? 'en'}>
      <GoogleAnalytics gaId="G-N8FBK6MEJB" />
      <body className={cn(inter.variable, 'antialiased')}>
        <NextIntlClientProvider>
          <Header />
          <Dialog />
          {children}
          <CookieConsent />
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
