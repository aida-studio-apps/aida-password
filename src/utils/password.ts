import type { PasswordGenerationConfig, PasswordSuggestion } from '../types';

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.<>?';

const DEFAULT_CONFIG: PasswordGenerationConfig = {
  count: 5,
  length: 18,
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSymbols: true,
};

function secureRandomInt(max: number): number {
  const randomArray = new Uint32Array(1);
  crypto.getRandomValues(randomArray);
  const value = randomArray[0] ?? 0;
  return value % max;
}

function buildCharset(config: PasswordGenerationConfig): string {
  let charset = '';

  if (config.includeUppercase) charset += UPPERCASE;
  if (config.includeLowercase) charset += LOWERCASE;
  if (config.includeNumbers) charset += NUMBERS;
  if (config.includeSymbols) charset += SYMBOLS;

  if (!charset) {
    throw new Error('Le jeu de caractères est vide.');
  }

  return charset;
}

export function generatePassword(config: PasswordGenerationConfig = DEFAULT_CONFIG): string {
  const charset = buildCharset(config);
  let password = '';

  for (let i = 0; i < config.length; i += 1) {
    password += charset[secureRandomInt(charset.length)];
  }

  return password;
}

export function generatePasswordBatch(count = 5): PasswordSuggestion[] {
  const uniqueValues = new Set<string>();

  while (uniqueValues.size < count) {
    uniqueValues.add(generatePassword());
  }

  return Array.from(uniqueValues).map((value, index) => ({
    id: `${Date.now()}-${index}-${value.slice(0, 4)}`,
    value,
  }));
}


