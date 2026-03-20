export interface PasswordSuggestion {
  id: string;
  value: string;
}

export type CopyStatus = 'idle' | 'success' | 'error';

export interface CopyState {
  copiedId: string | null;
  status: CopyStatus;
  message: string | null;
}

export interface PasswordGenerationConfig {
  count: 5;
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
}

