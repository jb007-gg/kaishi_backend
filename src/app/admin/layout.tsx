'use client';

import { useUser } from '@/firebase/provider';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Loader2 } from 'lucide-react';

export default function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  const isAdmin = user && user.email === 'admin@kaishi.vn';

  useEffect(() => {
    // Wait until authentication status is resolved
    if (isUserLoading) {
      return; // Do nothing while loading
    }

    // If not loading and not an admin, decide where to redirect
    if (!isAdmin) {
       // If a user is logged in but is not the admin, redirect to homepage
      if (user) {
        router.replace('/');
      } else {
         // If no user is logged in, redirect to the admin login page
        router.replace('/admin/login');
      }
    }
    // If user is admin, do nothing and let the page render
  }, [user, isUserLoading, isAdmin, router]);

  // While checking auth or if the user is not an admin yet, show a loading screen.
  // This prevents a flash of content before the redirect logic kicks in.
  if (isUserLoading || !isAdmin) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // If user is an admin, show the admin layout
  return <AdminLayout>{children}</AdminLayout>;
}
