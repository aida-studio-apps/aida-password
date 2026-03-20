import type { CopyStatus } from '../types';

interface CopyFeedbackProps {
  status: CopyStatus;
  message: string | null;
}

export function CopyFeedback({ status, message }: CopyFeedbackProps) {
  if (!message || status === 'idle') {
    return null;
  }

  const colorClass = status === 'success' ? 'text-emerald-700' : 'text-red-700';

  return <p className={`mt-4 text-center text-sm ${colorClass}`}>{message}</p>;
}

