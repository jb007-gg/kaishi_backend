'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Loader2 } from 'lucide-react';

export default function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading: isUserLoading } = useUser();
  const router = useRouter();
  const [isClientReady, setIsClientReady] = useState(false);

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
        // If there is no user at all, redirect to the main login page.
        router.replace('/login');
      }
    } else {
      // If the user is an admin, mark the client as ready to render the admin layout.
      setIsClientReady(true);
    }
    // This effect should run whenever the loading state, user, or admin status changes.
  }, [user, isUserLoading, isAdmin, router]);

  // While waiting for auth or if the user is not an authorized admin yet, show a loading spinner.
  // This ensures the initial client render matches the server render.
  if (!isClientReady || !isAdmin) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Once ready and confirmed as admin, render the admin layout.
  return <AdminLayout>{children}</AdminLayout>;
}
