'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { Loader2 } from 'lucide-react';
import { STORAGE_KEYS } from '@/lib/storage-keys';

import { BoltLoader } from '@/components/shared/BoltLoader';

const OnboardingWizard = lazy(() => import('@/components/onboarding/OnboardingWizard').then((m) => ({ default: m.OnboardingWizard })));

// ─── Context ──────────────────────────────────────────────────────────────────
interface ProfileContextType {
  userEmail:    string;
  userName:     string;
  userRole:     string;
  customDbUrl:  string;   // always '' — shared Atlas connection used for all users
  dbConnected:  boolean;  // kept for backwards compat
  logout:       () => void;
  updateEmail:  (currentEmail: string, newEmail: string, password: string) => Promise<{ success: boolean; error?: string }>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

// ─── Provider ─────────────────────────────────────────────────────────────────
export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const [sessionResolved, setSessionResolved] = useState(status !== 'loading');
  const [minimumElapsed, setMinimumElapsed] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setMinimumElapsed(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);
  const [onboarding, setOnboarding] = useState<'checking' | 'needed' | 'done'>('checking');
  const email = session?.user?.email;
  const skipKey = email ? `${STORAGE_KEYS.ONBOARDING_SKIPPED}:${email.toLowerCase()}` : null;

  if (!sessionResolved && status !== 'loading') setSessionResolved(true);

  // Check onboarding status when session is ready
  useEffect(() => {
    if (status !== 'authenticated') return;

    const checkOnboarding = async () => {
      // Quick local check first
      const local = localStorage.getItem(STORAGE_KEYS.ONBOARDED);
      if (local === 'true' || (skipKey && localStorage.getItem(skipKey) === 'true')) {
        setOnboarding('done');
        return;
      }

      try {
        if (!email) { setOnboarding('done'); return; }

        const res = await fetch(`/api/db/onboarding?email=${encodeURIComponent(email)}`);
        if (!res.ok) { setOnboarding('done'); return; }

        const data = await res.json();
        if (data.onboarded) {
          localStorage.setItem(STORAGE_KEYS.ONBOARDED, 'true');
          setOnboarding('done');
        } else {
          setOnboarding('needed');
        }
      } catch {
        setOnboarding('done');
      }
    };

    checkOnboarding();
  }, [status, email, skipKey]);

  const handleOnboardingComplete = () => {
    setOnboarding('done');
  };

  const logout = () => signOut({ callbackUrl: '/login' });

  const updateEmail = useCallback(async (currentEmail: string, newEmail: string, password: string) => {
    try {
      const res = await fetch('/api/profile/email', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentEmail, newEmail, password }),
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.error };
      return { success: true };
    } catch {
      return { success: false, error: 'Network error' };
    }
  }, []);

  const userEmail = session?.user?.email ?? '';
  const userName  = session?.user?.name  ?? '';
  const userRole  = (session?.user as { role?: string } | undefined)?.role ?? 'User';

  if (!minimumElapsed || !sessionResolved) return <BoltLoader />;

  return (
    <ProfileContext.Provider value={{ userEmail, userName, userRole, customDbUrl: '', dbConnected: false, logout, updateEmail }}>
      {children}

      {/* Onboarding wizard for first-time users (lazy loaded) */}
      {status === 'authenticated' && onboarding === 'needed' && (
        <Suspense fallback={
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/95">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
          </div>
        }>
          <OnboardingWizard onComplete={handleOnboardingComplete} onSkip={() => {
            try { if (skipKey) localStorage.setItem(skipKey, 'true'); }
            catch { /* Storage may be unavailable; still dismiss for this visit. */ }
            handleOnboardingComplete();
          }} />
        </Suspense>
      )}
    </ProfileContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within a ProfileProvider');
  return ctx;
}
