'use client';

import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { useAuth } from '@/firebase/provider';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: Error | null;
}

export function useUser() {
  const auth = useAuth();
  const [authState, setAuthState] = useState<AuthState>({
    user: auth.currentUser,
    loading: auth.currentUser ? false : true,
    error: null,
  });

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(
      (user) => setAuthState({ user, loading: false, error: null }),
      (error) => setAuthState({ user: null, loading: false, error })
    );

    return () => unsubscribe();
  }, [auth]);

  return authState;
}
