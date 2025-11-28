
'use client';
import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { MainLayout } from '@/components/layout/MainLayout';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { NewsletterSignup } from '@/components/layout/NewsletterSignup';
import { PromotionalPopup } from '@/components/promotional/PromotionalPopup';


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
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');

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
           {isAdminPage ? (
            <main className="flex-1">{children}</main>
          ) : (
            <>
              <Header />
              <main className="flex-1">{children}</main>
              <NewsletterSignup />
              <Footer />
              <PromotionalPopup />
            </>
          )}
          <Toaster />
        </FirebaseClientProvider>
        {/* Chatbot */}
        <Script 
          src="https://storage.googleapis.com/protonx-cdn/protonx-chatbot-bundle.min.js"
          strategy="afterInteractive"
        />
        <Script id="init-chatbot" strategy="afterInteractive">
          {`
            window.addEventListener('load', function() {
              const checkLib = setInterval(() => {
                if (window.ProtonXChat) {
                  clearInterval(checkLib);
                  window.ProtonXChat.init({
                    webhookUrl: 'https://gizaoo8ow.tino.page/webhook/2a23ab3e-bef6-4a14-a5fc-5024628b7047/chat',
                    brandName: 'Kaishi AI Assistant',
                    brandColor: '#00d3f3',
                    language: 'vi',
                    streaming: false,
                    extractPageContext: true,
                    contextSelectors: ['body'],
                    maxContextLength: 5000,
                    allowFileUploads: true,
                    showWelcomeScreen: true,
                    initialMessages: [
                      'Xin chào! 👋',
                      'Tôi là trợ lý Website Kaishi. Tôi có thể giúp gì cho bạn?',
                    ],
                    i18n: {
                      vi: {
                        title: 'Tôi là trợ lý Website Kaishi',
                        subtitle: 'Hỗ trợ 24/7',
                        inputPlaceholder: 'Nhập tin nhắn...',
                        getStarted: 'Bắt đầu',
                      },
                    },
                  });
                  console.log('✅ iGen Chatbot Ready!');
                }
              }, 500);
            });
          `}
        </Script>
      </body>
    </html>
  );
}
