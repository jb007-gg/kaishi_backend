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
    // If auth is done loading and the user is not an admin, redirect.
    if (!isUserLoading && !isAdmin) {
      router.replace('/admin/login');
    }
  }, [user, isUserLoading, isAdmin, router]);

  // While checking auth, show a loading screen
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
