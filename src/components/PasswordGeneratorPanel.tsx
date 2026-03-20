interface PasswordGeneratorPanelProps {
  onGenerate: () => void;
}

export function PasswordGeneratorPanel({ onGenerate }: PasswordGeneratorPanelProps) {
  return (
    <div className="mb-6 flex justify-center">
      <button
        type="button"
        onClick={onGenerate}
        className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        Générer 5 mots de passe
      </button>
    </div>
  );
}

