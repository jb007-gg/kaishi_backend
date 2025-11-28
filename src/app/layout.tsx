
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
        <link rel="preconnect" href="https://storage.googleapis.com" />
        <link rel="dns-prefetch" href="https://gizaoo8ow.tino.page" />
        
        {/* Google Fonts - Mulish */}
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
        
        {/* ProtonX Chatbot Integration - Moved here to fix syntax error */}
        <Script 
          src="https://storage.googleapis.com/protonx-cdn/protonx-chatbot-bundle.min.js"
          strategy="afterInteractive"
        />
        <Script 
          id="init-kaishi-chatbot" 
          strategy="afterInteractive"
        >
          {`
            (function initKaishiChatbot() {
              let attempts = 0;
              const maxAttempts = 60;
              
              const checkAndInit = setInterval(() => {
                attempts++;
                
                if (window.ProtonXChat && typeof window.ProtonXChat.init === 'function') {
                  clearInterval(checkAndInit);
                  
                  try {
                    window.ProtonXChat.init({
                      webhookUrl: 'https://gizaoo8ow.tino.page/webhook/6de21563-83bb-417c-b5_6e-1d3c140ca488/chat',
                      brandName: 'Kaishi AI Assistant',
                      brandColor: '#00d3f3',
                      language: 'vi',
                      extractPageContext: false,
                      forceNonStreaming: true,
                      allowFileUploads: false,
                      showWelcomeScreen: true,
                      retryAttempts: 3,
                      retryDelay: 1000,
                      initialMessages: [
                        'Xin chào! 👋',
                        'Tôi là trợ lý AI của Kaishi - Electron Motors.',
                        'Tôi có thể giúp gì cho bạn hôm nay?'
                      ],
                      i18n: {
                        vi: {
                          title: 'Kaishi AI Assistant',
                          subtitle: 'Hỗ trợ 24/7',
                          inputPlaceholder: 'Nhập câu hỏi của bạn...',
                          sendButton: 'Gửi',
                          getStarted: 'Bắt đầu',
                          closeButton: 'Đóng',
                          errorMessage: 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại sau.',
                          connectionError: 'Không thể kết nối. Vui lòng kiểm tra kết nối mạng.',
                          retrying: 'Đang thử lại...',
                        }
                      },
                      onError: (error) => {
                        console.error('🔴 Chatbot Error:', error);
                      },
                      customStyles: {
                        chatButton: {
                          bottom: '24px',
                          right: '24px',
                          width: '56px',
                          height: '56px',
                          borderRadius: '50%',
                          boxShadow: '0 4px 12px rgba(0, 211, 243, 0.4)',
                          zIndex: 9999
                        },
                        chatWindow: {
                          bottom: '90px',
                          right: '24px',
                          width: '380px',
                          maxWidth: 'calc(100vw - 48px)',
                          height: '600px',
                          maxHeight: 'calc(100vh - 120px)',
                          borderRadius: '16px',
                          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                          zIndex: 9998
                        }
                      }
                    });
                    console.log('✅ Kaishi AI Chatbot initialized successfully!');
                  } catch (error) {
                    console.error('❌ Failed to initialize Kaishi Chatbot:', error);
                  }
                  return;
                }
                
                if (attempts >= maxAttempts) {
                  clearInterval(checkAndInit);
                  console.warn('⚠️ Chatbot library not loaded after 30 seconds');
                }
              }, 500);
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
