import { ProtectedRoute } from '@/components/auth/RouteGuards';
import EditorView from '@/views/EditorView';

export const metadata = {
  title: 'Resume Editor — Draftwell',
};

export default function EditorPage() {
  return (
    <ProtectedRoute>
      <EditorView />
    </ProtectedRoute>
  );
}
