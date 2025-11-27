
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
    // Don't do anything while auth state is loading.
    if (isUserLoading) {
      return;
    }

    // If auth is resolved and the user is not an admin, redirect them.
    if (!isAdmin) {
      // If there's a logged-in user but they are not the admin, redirect to homepage.
      if (user) {
        router.replace('/');
      } else {
        // If there is no user at all, redirect to the admin login page.
        router.replace('/admin/login');
      }
    }
    // This effect should run whenever the loading state, user, or admin status changes.
  }, [user, isUserLoading, isAdmin, router]);

  // 1. While authentication is in progress, show a loading spinner.
  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // 2. If the user is authenticated and is an admin, render the admin layout.
  if (isAdmin) {
    return <AdminLayout>{children}</AdminLayout>;
  }

  // 3. In all other cases (e.g., a non-admin user before the redirect effect runs),
  // show the loading spinner to prevent flashing unauthorized content.
  return (
    <div className="flex items-center justify-center h-screen bg-slate-50">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}
