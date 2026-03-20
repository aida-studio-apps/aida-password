import type { PasswordSuggestion } from '../types';

interface PasswordItemProps {
  item: PasswordSuggestion;
  onCopy: (item: PasswordSuggestion) => void;
  isCopied: boolean;
}

export function PasswordItem({ item, onCopy, isCopied }: PasswordItemProps) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-white px-4 py-3">
      <code className="overflow-x-auto text-sm text-slate-800">{item.value}</code>
      <button
        type="button"
        onClick={() => onCopy(item)}
        className="shrink-0 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
      >
        {isCopied ? 'Copié' : 'Copier'}
      </button>
    </li>
  );
}

