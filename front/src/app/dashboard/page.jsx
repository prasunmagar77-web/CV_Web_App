import { ProtectedRoute } from '@/components/auth/RouteGuards';
import DashboardView from '@/views/DashboardView';

export const metadata = {
  title: 'Dashboard — Draftwell',
};

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardView />
    </ProtectedRoute>
  );
}
