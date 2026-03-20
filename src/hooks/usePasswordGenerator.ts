import { useState } from 'react';

import type { CopyState, PasswordSuggestion } from '../types';
import { copyToClipboard } from '../utils/clipboard';
import { generatePasswordBatch } from '../utils/password';

const INITIAL_COPY_STATE: CopyState = {
  copiedId: null,
  status: 'idle',
  message: null,
};

export function usePasswordGenerator() {
  const [passwords, setPasswords] = useState<PasswordSuggestion[]>([]);
  const [copyState, setCopyState] = useState<CopyState>(INITIAL_COPY_STATE);

  const generatePasswords = () => {
    const batch = generatePasswordBatch(5);
    setPasswords(batch);
    setCopyState(INITIAL_COPY_STATE);
  };

  const copyPassword = async (item: PasswordSuggestion) => {
    try {
      await copyToClipboard(item.value);
      setCopyState({
        copiedId: item.id,
        status: 'success',
        message: 'Mot de passe copié.',
      });
    } catch {
      setCopyState({
        copiedId: item.id,
        status: 'error',
        message: 'Impossible de copier ce mot de passe.',
      });
    }
  };

  return {
    passwords,
    copyState,
    generatePasswords,
    copyPassword,
  };
}

