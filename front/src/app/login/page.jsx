import { Suspense } from 'react';
import { GuestOnlyRoute } from '@/components/auth/RouteGuards';
import LoginView from '@/views/LoginView';

export const metadata = {
  title: 'Sign in — Draftwell',
};

function LoginFallback() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] flex items-center justify-center text-[14px] text-[#64748B] dark:text-slate-400">
      Loading sign in...
    </div>
  );
}

export default function LoginPage() {
  return (
    <GuestOnlyRoute>
      <Suspense fallback={<LoginFallback />}>
        <LoginView />
      </Suspense>
    </GuestOnlyRoute>
  );
}
