'use client';
import Script from 'next/script';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LeadGenPopup } from '@/components/promotional/LeadGenPopup';
import { ChatbotWidget } from '@/components/layout/ChatbotWidget';
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import dynamic from 'next/dynamic';

const NewsletterSignup = dynamic(
  () => import('@/components/layout/NewsletterSignup').then(mod => mod.NewsletterSignup),
  { ssr: false }
);


const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "url": "https://www.electron-motors.com",
  "logo": "https://www.electron-motors.com/images/logo_kaishi.png",
  "name": "Electron Motors",
  "description": "Leading provider of electric vehicle solutions",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Support",
    "availableLanguage": ["Vietnamese", "English"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAdminPage = pathname?.startsWith('/admin') || false;

  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* Meta Tags */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        {/* SEO Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        
        {/* Preconnect for Performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://storage.googleapis.com" />
        <link rel="dns-prefetch" href="https://gizaoo8ow.tino.page" />
        
        {/* Google Fonts - Mulish */}
        <link
          href="https://fonts.googleapis.com/css2?family=Mulish:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      
      <body
        className={cn(
          'min-h-screen font-body antialiased',
          isAdminPage ? '' : 'flex flex-col'
        )}
      >
        <FirebaseClientProvider>
          {isAdminPage ? (
            <main className="flex-1">{children}</main>
          ) : (
            <>
              <Header />
              <main className="flex-1">{children}</main>
              <NewsletterSignup />
              <Footer />
              <LeadGenPopup />
              <ChatbotWidget />
            </>
          )}
          <Toaster />
          <SonnerToaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
