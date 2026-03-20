# Conventions de code — Projet React + TypeScript + Tailwind

## 1) Principes généraux
- Favoriser la simplicité et la lisibilité.
- Éviter toute sur-ingénierie (application mono-écran).
- Respect strict du typage TypeScript, **aucun `any`**.

## 2) Nommage
- Composants React : **PascalCase** (`PasswordList`, `PasswordItem`).
- Fichiers de composants : **PascalCase.tsx**.
- Hooks : préfixe `use` en **camelCase** (`usePasswordGenerator`).
- Fonctions/variables : **camelCase**.
- Types/interfaces : **PascalCase**.
- Constantes globales : **UPPER_SNAKE_CASE** si réellement constantes.

## 3) Exports
- Composants : `export default`.
- Utils, hooks helpers, types : exports nommés.
- Éviter les exports multiples confus dans les composants UI.

## 4) Imports (ordre obligatoire)
1. React et APIs React
2. Libs tierces
3. Imports internes absolus/relatifs (components, hooks, utils)
4. Types
5. Styles

Séparer chaque groupe par une ligne vide.

## 5) Composants React
- Utiliser des **arrow functions**.
- Props typées explicitement (interface de props ou typage inline simple).
- Un composant = une responsabilité claire.
- Limiter la logique métier dans les composants, la déplacer vers `utils/` ou `hooks/`.

## 6) Gestion d’état
- `useState` pour état local.
- Hook custom `usePasswordGenerator` pour centraliser la logique métier.
- Pas de Context API sauf besoin avéré d’état global (non requis ici).

## 7) Typage
- Tous les retours de fonctions utilitaires doivent être typés.
- Les structures métier sont centralisées dans `src/types/index.ts`.
- Interdiction d’utiliser `as` de manière abusive pour contourner le typage.

## 8) Styles
- Utiliser Tailwind CSS directement dans le JSX.
- Pas de CSS custom complexe ; `index.css` uniquement pour base globale minimale.
- Interface sobre/minimaliste : classes utilitaires courtes et cohérentes.

## 9) Gestion d’erreurs
- Toute opération potentiellement faillible (ex: copie presse-papiers) doit être dans un `try/catch`.
- Afficher un feedback utilisateur clair et non technique.
- Ne jamais laisser une promesse rejetée sans gestion.

## 10) Accessibilité & UX
- Boutons avec libellés explicites (`aria-label` si icône seule).
- Contraste lisible pour les mots de passe.
- États visuels clairs pour succès/erreur de copie.

## 11) Structure des fichiers
- `types/` : modèles TypeScript uniquement.
- `utils/` : fonctions pures et réutilisables.
- `hooks/` : orchestration état + logique applicative.
- `components/` : rendu UI.

## 12) Qualité
- Garder les fonctions courtes et testables.
- Supprimer le code mort et les imports inutilisés.
- Respecter le lint/format du template généré.

