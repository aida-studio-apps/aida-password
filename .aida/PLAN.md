# Plan d’implémentation — Générateur de mots de passe robustes

## 1. Stack technique

### Template choisi
- **Template : `vite-react-tailwind-v4`**
- **Justification :**
  - L’application est une **SPA frontend simple** avec un **écran unique**.
  - Aucun besoin backend (pas de persistance, pas d’API externe, pas d’upload, pas de traitement serveur).
  - Le besoin couvre uniquement : génération locale, affichage de 5 propositions, copie dans le presse-papiers.
  - Tailwind permet de produire rapidement une interface minimaliste conforme au cahier des charges.

### Dépendances supplémentaires à prévoir
- **Aucune dépendance obligatoire** hors template pour couvrir le besoin fonctionnel minimal.
- Optionnel (confort UI) :
  - `lucide-react` (icône de copie)

---

## 2. Arborescence des fichiers

```bash
/workspace/
├── src/
│   ├── components/
│   │   ├── PasswordGeneratorPanel.tsx
│   │   ├── PasswordList.tsx
│   │   ├── PasswordItem.tsx
│   │   └── CopyFeedback.tsx
│   ├── hooks/
│   │   └── usePasswordGenerator.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── password.ts
│   │   └── clipboard.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
└── ...
```

### Détail de chaque fichier à créer
- `src/types/index.ts` : Définit les types métier (proposition de mot de passe, état de copie, configuration de génération).
- `src/utils/password.ts` : Contient les fonctions utilitaires de génération robuste (alphabet, tirage sécurisé, génération de lot de 5).
- `src/utils/clipboard.ts` : Encapsule la copie via `navigator.clipboard` avec gestion d’erreur.
- `src/hooks/usePasswordGenerator.ts` : Gère la logique de génération successive, stockage en mémoire des 5 propositions et états UI.
- `src/components/PasswordGeneratorPanel.tsx` : Bloc principal avec bouton “Générer 5 mots de passe”.
- `src/components/PasswordList.tsx` : Affiche la liste des propositions générées.
- `src/components/PasswordItem.tsx` : Affiche une proposition unique + bouton copier.
- `src/components/CopyFeedback.tsx` : Affiche un feedback discret (copié / erreur de copie).
- `src/App.tsx` : Compose l’écran unique, orchestre hook + composants visuels.
- `src/main.tsx` : Point d’entrée React.
- `src/index.css` : Styles globaux minimes + directives Tailwind.

---

## 3. Modèles de données (TypeScript)

```ts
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
```

### Règles métier traduites dans les types/logique
- Le `count` est fixé à **5** à chaque génération.
- Pas de configuration imposée par l’utilisateur (la config reste interne, fixe, robuste par défaut).

---

## 4. Architecture des composants

- `App` (parent racine)
  - Responsabilité : mise en page globale et assemblage des blocs.
  - Enfants : `PasswordGeneratorPanel`, `PasswordList`, `CopyFeedback`.

- `PasswordGeneratorPanel`
  - Props :
    - `onGenerate: () => void`
    - `isGenerating?: boolean` (facultatif, pour future extensibilité)
  - Responsabilité : déclencher la génération.

- `PasswordList`
  - Props :
    - `items: PasswordSuggestion[]`
    - `onCopy: (item: PasswordSuggestion) => void`
    - `copiedId: string | null`
  - Responsabilité : rendre une liste lisible de 5 éléments.

- `PasswordItem`
  - Props :
    - `item: PasswordSuggestion`
    - `onCopy: (item: PasswordSuggestion) => void`
    - `isCopied: boolean`
  - Responsabilité : afficher un mot de passe + action de copie.

- `CopyFeedback`
  - Props :
    - `status: CopyStatus`
    - `message: string | null`
  - Responsabilité : retour utilisateur court et sobre.

---

## 5. Gestion d’état

### Stratégie
- **`useState` + hook personnalisé `usePasswordGenerator`** (pas de Context nécessaire pour un écran unique).

### États principaux
- `passwords: PasswordSuggestion[]` — la série courante des 5 propositions.
- `copyState: CopyState` — état de la dernière action de copie.

### Flux
1. Clic sur “Générer” → génération d’une nouvelle série de 5 mots de passe.
2. Remplacement intégral de la liste précédente (couvre le test “générations successives”).
3. Clic sur “Copier” → appel utilitaire clipboard + mise à jour feedback.

### Persistance
- Aucune persistance requise (ni localStorage, ni backend).

---

## 6. Routing

- Pas de routing nécessaire (application mono-écran).
- Une seule vue rendue dans `App.tsx`.

---

## 7. API Design (backend)

- **Aucun backend / aucun endpoint**.
- Toute la logique est locale navigateur.

---

## 8. Parties complexes et solutions

1. **Robustesse des mots de passe**
   - Utiliser `crypto.getRandomValues` pour un tirage aléatoire cryptographiquement plus solide que `Math.random`.
   - Alphabet robuste incluant majuscules, minuscules, chiffres, symboles.
   - Longueur par défaut interne recommandée : 16+ caractères.

2. **Exactement 5 propositions à chaque génération**
   - Fonction dédiée `generatePasswordBatch(count = 5)`.
   - Validation du résultat pour garantir un tableau de longueur 5.

3. **Copie presse-papiers fiable**
   - Utiliser `navigator.clipboard.writeText`.
   - Gérer les cas d’échec (permissions/navigateur) avec message d’erreur utilisateur.

4. **Lisibilité UI en style minimaliste**
   - Contraste suffisant, police mono pour les mots de passe, espacement simple.
   - Bouton de copie clairement visible pour chaque ligne.

---

## 9. Dépendances à installer

### Obligatoire
- Aucune supplémentaire.

### Optionnelle
```bash
npm install lucide-react
```
- Usage : icône de copie pour une action plus explicite sans alourdir l’interface.

---

## 10. Ordre d’implémentation recommandé

1. `src/types/index.ts` (contrats de données)
2. `src/utils/password.ts` (génération robuste + lot de 5)
3. `src/utils/clipboard.ts` (copie + erreurs)
4. `src/hooks/usePasswordGenerator.ts` (orchestration state + actions)
5. `src/components/PasswordGeneratorPanel.tsx`
6. `src/components/PasswordItem.tsx`
7. `src/components/PasswordList.tsx`
8. `src/components/CopyFeedback.tsx`
9. `src/App.tsx` (assemblage final)
10. Ajustements UI dans `src/index.css` (si nécessaire)

---

## Pages / vues nécessaires (récapitulatif)
- **1 seule vue : écran principal**
  - Zone de génération
  - Liste de 5 propositions
  - Action copier par proposition

## Couverture des scénarios de test du cahier des charges
- **Générer 5 mots de passe** : bouton unique → affichage de 5 entrées différentes.
- **Copier un mot de passe** : action de copie par ligne + feedback.
- **Générations successives** : chaque clic régénère une nouvelle série complète de 5.

