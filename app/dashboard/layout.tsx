import { ErrorBoundary } from '@/components/error-boundary';
import { AIChat } from '@/components/dashboard/ai-chat';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ErrorBoundary>
      {children}
      <AIChat />
    </ErrorBoundary>
  );
}
