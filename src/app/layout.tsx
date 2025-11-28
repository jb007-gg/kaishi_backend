
'use client';
import Script from 'next/script';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { NewsletterSignup } from '@/components/layout/NewsletterSignup';
import { PromotionalPopup } from '@/components/promotional/PromotionalPopup';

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
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          isAdminPage ? '' : 'flex flex-col'
        )}
      >
        <FirebaseClientProvider>
          <Toaster />
          {isAdminPage ? (
            children
          ) : (
            <>
              <Header />
              <main className="flex-1">{children}</main>
              <NewsletterSignup />
              <Footer />
              <PromotionalPopup />
            </>
          )}
        </FirebaseClientProvider>

        <script
          dangerouslySetInnerHTML={{
            __html: `
(function() {
    if (window.ProtonXChat) {
        return;
    }

    const script = document.createElement('script');
    script.src = 'https://storage.googleapis.com/protonx-cdn/protonx-chatbot-bundle.min.js';
    script.async = true;
    
    script.onload = function() {
        if (window.ProtonXChat) {
            window.ProtonXChat.init({
                webhookUrl: 'https://gizaoo8ow.tino.page/webhook/6de21563-83bb-417c-b56e-1d3c140ca488/chat',
                brandName: 'ProtonX AI Assistant',
                brandColor: 'red',
                language: 'vi',
                extractPageContext: true,
                contextSelectors: ['body'],
                maxContextLength: 5000,
                allowFileUploads: true,
                showWelcomeScreen: true,
                initialMessages: [
                    'Xin chào! 👋',
                    'Tôi là trợ lý AI của ProtonX. Tôi có thể tư vấn về giải pháp Chatbot cho doanh nghiệp của bạn!'
                ],
                i18n: {
                    vi: {
                        title: 'Chatbot ProtonX', 
                        subtitle: 'Trợ lý AI thông minh',
                        inputPlaceholder: 'Nhập câu hỏi của bạn...',
                        getStarted: 'Bắt đầu trò chuyện'
                    }
                }
            });
        }
    };
    
    document.head.appendChild(script);
})();
            `,
          }}
        />
      </body>
    </html>
  );
}
