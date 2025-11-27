
import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PromotionalPopup } from '@/components/promotional/PromotionalPopup';
import { NewsletterSignup } from '@/components/layout/NewsletterSignup';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: {
    default: 'Electron Motors',
    template: '%s | Electron Motors',
  },
  description: 'The future of electric mobility.',
  icons: {
    icon: '/favicon.ico',
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "url": "https://www.electron-motors.com", // Replace with your actual domain
  "logo": "https://www.electron-motors.com/images/logo_kaishi.png", // Replace with your actual domain
  "name": "Electron Motors"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Mulish:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased flex flex-col min-h-screen')}>
        <FirebaseClientProvider>
          <Header />
          <main className="flex-grow">{children}</main>
          <NewsletterSignup />
          <Footer />
          <Toaster />
          <PromotionalPopup />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
