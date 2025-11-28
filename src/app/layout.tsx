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
      
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased',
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
              <PromotionalPopup />
            </>
          )}
          <Toaster />
        </FirebaseClientProvider>
        
        {/* ProtonX Chatbot Integration */}
        <Script 
          src="https://storage.googleapis.com/protonx-cdn/protonx-chatbot-bundle.min.js"
          strategy="afterInteractive"
          onLoad={() => {
            console.log('📦 Chatbot library loaded successfully');
          }}
          onError={(e) => {
            console.error('❌ Failed to load chatbot library:', e);
          }}
        />
        
        <Script 
          id="init-kaishi-chatbot" 
          strategy="afterInteractive"
        >
          {`
            (function initKaishiChatbot() {
              console.log('🚀 Initializing Kaishi Chatbot...');
              
              let attempts = 0;
              const maxAttempts = 60; // 30 seconds
              
              const checkAndInit = setInterval(function() {
                attempts++;
                
                // Check if ProtonXChat is available
                if (window.ProtonXChat && typeof window.ProtonXChat.init === 'function') {
                  clearInterval(checkAndInit);
                  
                  try {
                    // Generate or retrieve session ID from localStorage
                    let sessionId = localStorage.getItem('kaishi_chat_session_id');
                    if (!sessionId) {
                      sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
                      localStorage.setItem('kaishi_chat_session_id', sessionId);
                      console.log('🆔 New session created:', sessionId);
                    } else {
                      console.log('🆔 Using existing session:', sessionId);
                    }
                    
                    // Initialize chatbot
                    window.ProtonXChat.init({
                      // Webhook Configuration
                      webhookUrl: 'https://gizaoo8ow.tino.page/webhook/6de21563-83bb-417c-b56e-1d3c140ca488/chat',
                      
                      // Session Management
                      sessionId: sessionId,
                      
                      // Branding
                      brandName: 'Kaishi AI Assistant',
                      brandColor: '#00d3f3',
                      
                      // Language & Features
                      language: 'vi',
                      extractPageContext: false,
                      allowFileUploads: false,
                      enableStreaming: false,
                      showWelcomeScreen: true,
                      
                      // Initial Messages
                      initialMessages: [
                        'Xin chào! 👋',
                        'Tôi là trợ lý AI của Kaishi - Electron Motors.',
                        'Tôi có thể giúp gì cho bạn hôm nay?'
                      ],
                      
                      // Localization (i18n)
                      i18n: {
                        vi: {
                          title: 'Kaishi AI Assistant',
                          subtitle: 'Hỗ trợ 24/7 - Trả lời ngay',
                          inputPlaceholder: 'Nhập câu hỏi của bạn...',
                          sendButton: 'Gửi',
                          getStarted: 'Bắt đầu trò chuyện',
                          closeButton: 'Đóng',
                          minimizeButton: 'Thu nhỏ',
                          typing: 'Đang nhập...',
                          online: 'Trực tuyến',
                          offline: 'Ngoại tuyến',
                          errorMessage: 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại.',
                          connectionError: 'Không thể kết nối. Vui lòng kiểm tra mạng.',
                          retrying: 'Đang thử lại...'
                        }
                      },
                      
                      // Custom Styling
                      customStyles: {
                        chatButton: {
                          bottom: '24px',
                          right: '24px',
                          width: '60px',
                          height: '60px',
                          borderRadius: '50%',
                          boxShadow: '0 4px 16px rgba(0, 211, 243, 0.5)',
                          zIndex: 9999
                        },
                        chatWindow: {
                          bottom: '96px',
                          right: '24px',
                          width: '400px',
                          maxWidth: 'calc(100vw - 48px)',
                          height: '640px',
                          maxHeight: 'calc(100vh - 140px)',
                          borderRadius: '16px',
                          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                          zIndex: 9998
                        }
                      },
                      
                      // Event Handlers
                      onMessageSent: function(message) {
                        console.log('💬 User message sent:', message.substring(0, 50));
                      },
                      
                      onMessageReceived: function(response) {
                        console.log('✅ Bot response received');
                      },
                      
                      onChatOpen: function() {
                        console.log('📖 Chat window opened');
                      },
                      
                      onChatClose: function() {
                        console.log('📕 Chat window closed');
                      },
                      
                      onError: function(error) {
                        console.error('🔴 Chatbot Error:', error);
                        
                        // Check for specific error types
                        if (error.message && error.message.includes('CORS')) {
                          console.warn('⚠️ CORS Error - Check webhook CORS settings');
                        } else if (error.message && error.message.includes('Failed to fetch')) {
                          console.warn('⚠️ Network Error - Check connection and webhook URL');
                        }
                      }
                    });
                    
                    console.log('✅ Kaishi AI Chatbot initialized successfully!');
                    console.log('🎨 Brand: Kaishi - Electron Motors');
                    console.log('🌐 Language: Vietnamese');
                    console.log('🔗 Webhook: tino.page');
                    
                  } catch (error) {
                    console.error('❌ Failed to initialize Kaishi Chatbot:', error);
                    console.error('💡 Troubleshooting:');
                    console.error('   1. Check webhook URL is correct');
                    console.error('   2. Verify CORS settings on webhook server');
                    console.error('   3. Check browser console for detailed errors');
                  }
                  
                  return;
                }
                
                // Stop trying after max attempts
                if (attempts >= maxAttempts) {
                  clearInterval(checkAndInit);
                  console.warn('⚠️ Chatbot library not loaded after 30 seconds');
                  console.warn('💡 Check if script URL is accessible');
                }
              }, 500);
              
              // Global cleanup function
              window.stopChatbotInit = function() {
                clearInterval(checkAndInit);
                console.log('🛑 Chatbot initialization stopped manually');
              };
            })();
          `}
        </Script>
      </body>
    </html>
  );
}