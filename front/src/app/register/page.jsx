import { Suspense } from 'react';
import { GuestOnlyRoute } from '@/components/auth/RouteGuards';
import RegisterView from '@/views/RegisterView';

export const metadata = {
  title: 'Create account — Draftwell',
};

function RegisterFallback() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] flex items-center justify-center text-[14px] text-[#64748B] dark:text-slate-400">
      Loading registration...
    </div>
  );
}

export default function RegisterPage() {
  return (
    <GuestOnlyRoute>
      <Suspense fallback={<RegisterFallback />}>
        <RegisterView />
      </Suspense>
    </GuestOnlyRoute>
  );
}
