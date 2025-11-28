'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

declare global {
    interface Window {
        n8nChat: any;
    }
}

export function ChatbotWidget() {
    const pathname = usePathname();
    const isAdminPage = pathname?.startsWith('/admin');

    useEffect(() => {
        if (isAdminPage) {
            return;
        }

        const initChat = () => {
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
        };

        // Check if script is already loaded (e.g., on client-side navigation)
        if (document.querySelector('script[src="https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.js"]')) {
             initChat();
        }

    }, [isAdminPage, pathname]);


    if (isAdminPage) {
        return null;
    }

    return (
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
    );
}
