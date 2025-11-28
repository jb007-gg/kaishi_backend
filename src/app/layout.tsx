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

declare global {
    interface Window {
        n8nChat: any;
    }
}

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

        {!isAdminPage && (
            <Script
                src="https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.js"
                strategy="afterInteractive"
                onLoad={() => {
                    if (window.n8nChat) {
                        window.n8nChat.init({
                            webhookUrl: "https://gizaoo8ow.tino.page/webhook/6de21563-83bb-417c-b56e-1d3c140ca488/chat",
                            chatMode: 'popup',
                            header: {
                                title: 'Chatbot ProtonX',
                                subtitle: 'Trợ lý AI thông minh'
                            },
                            theme: {
                                primaryColor: '#1A73E8',
                                header: {
                                   backgroundColor: '#1A73E8',
                                   textColor: '#FFFFFF',
                                },
                            },
                            i18n: {
                                'en-US': {
                                    input: { placeholder: 'Nhập câu hỏi của bạn...' },
                                    welcome: {
                                        title: 'Xin chào! 👋',
                                        description: 'Tôi là trợ lý AI của ProtonX. Tôi có thể tư vấn về giải pháp Chatbot cho doanh nghiệp của bạn!',
                                    },
                                }
                            }
                        });
                    }
                }}
            />
        )}
      </body>
    </html>
  );
}
