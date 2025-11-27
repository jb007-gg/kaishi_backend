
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
    // This effect handles redirection for non-admin users or unauthenticated users.
    // It runs only when the auth state is resolved (not loading).
    if (isUserLoading) {
      return; // Don't do anything while loading
    }

    if (!isAdmin) {
      // If a non-admin user is logged in, send them to the homepage.
      if (user) {
        router.replace('/');
      } else {
        // If no user is logged in at all, send them to the admin login page.
        router.replace('/admin/login');
      }
    }
  }, [user, isUserLoading, isAdmin, router]);

  // If auth is still loading, show a spinner.
  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // If the user is a confirmed admin, render the admin layout and its children.
  if (isAdmin) {
    return <AdminLayout>{children}</AdminLayout>;
  }

  // For any other case (e.g., non-admin user before redirect effect runs),
  // show the loading spinner to prevent flashing content.
  return (
    <div className="flex items-center justify-center h-screen bg-slate-50">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}
