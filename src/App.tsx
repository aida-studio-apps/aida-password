import { CopyFeedback } from './components/CopyFeedback';
import { PasswordGeneratorPanel } from './components/PasswordGeneratorPanel';
import { PasswordList } from './components/PasswordList';
import { usePasswordGenerator } from './hooks/usePasswordGenerator';

export default function App() {
  const { passwords, copyState, generatePasswords, copyPassword } = usePasswordGenerator();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
      <section className="mx-auto w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="mb-2 text-center text-2xl font-bold">Générateur de mots de passe</h1>
        <p className="mb-6 text-center text-sm text-slate-600">
          Générez rapidement 5 mots de passe robustes et copiez celui de votre choix.
        </p>

        <PasswordGeneratorPanel onGenerate={generatePasswords} />
        <PasswordList items={passwords} copiedId={copyState.copiedId} onCopy={copyPassword} />
        <CopyFeedback status={copyState.status} message={copyState.message} />
      </section>
    </main>
  );
}


