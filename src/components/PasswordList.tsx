import type { PasswordSuggestion } from '../types';

import { PasswordItem } from './PasswordItem';

interface PasswordListProps {
  items: PasswordSuggestion[];
  copiedId: string | null;
  onCopy: (item: PasswordSuggestion) => void;
}

export function PasswordList({ items, copiedId, onCopy }: PasswordListProps) {
  if (items.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-slate-300 p-4 text-center text-sm text-slate-500">
        Cliquez sur « Générer 5 mots de passe » pour afficher des propositions.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <PasswordItem key={item.id} item={item} onCopy={onCopy} isCopied={copiedId === item.id} />
      ))}
    </ul>
  );
}

