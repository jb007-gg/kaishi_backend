
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PromotionalPopup } from '@/components/promotional/PromotionalPopup';
import { NewsletterSignup } from '@/components/layout/NewsletterSignup';

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="flex-grow">{children}</main>
      <NewsletterSignup />
      <Footer />
      <PromotionalPopup />
    </>
  );
}
