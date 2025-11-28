
'use client';
import { usePathname } from 'next/navigation';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { NewsletterSignup } from '@/components/layout/NewsletterSignup';
import { PromotionalPopup } from '@/components/promotional/PromotionalPopup';
import { cn } from '@/lib/utils';


export function MainLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdminPage = pathname.startsWith('/admin');

    if (isAdminPage) {
        return <main className="flex-1">{children}</main>;
    }

    return (
        <>
            <Header />
            <main className="flex-1">{children}</main>
            <NewsletterSignup />
            <Footer />
            <PromotionalPopup />
        </>
    );
}

