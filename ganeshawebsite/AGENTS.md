# Instructions Projet - Portfolio Ganesha (UX/UI Designer & Frontend)

## 1. Philosophie & Respect de l'Existant (RÈGLE CRITIQUE)
- **Ne pas tout refaire :** Le site existe déjà et reflète la personnalité de son créateur. Conserver la structure visuelle globale, les animations et l'identité existante.
- **Objectif :** Unifier, nettoyer, aligner (pixel-perfect) et rendre l'ensemble ultra-cohérent et professionnel.
- **Multilingue (i18n / Assets) :** Ne jamais casser les clés de traduction ni supprimer les fichiers d'assets existants. Harmoniser uniquement le ton et la cohérence éditoriale dans les langues présentes.

## 2. Architecture & Découpage Angular (Dernière version)
- **Standalone Components & Signals** obligatoires.
- **Pas de tests :** Ne jamais créer ni modifier de fichiers `.spec.ts`.
- **Découpage propre dans `src/app/` :**
  - `src/app/core/` : Services globaux, gestion de langue, modèles.
  - `src/app/shared/ui/` : **Design System unique** (boutons, cartes, titres, badges, liens).
  - `src/app/shared/components/` : Éléments communs (Header/Navbar, Footer, Sélecteur de langue).
  - `src/app/features/` (ou pages actuelles) : Pages du portfolio utilisant uniquement `shared/ui/`.
- **Règle CSS :** Aucune couleur hexadécimale ni espacement en dur dans les composants. Utiliser uniquement les Design Tokens définis dans `src/styles/`.

## 3. Charte & Design
- Consulter impérativement `.opencode/agents/brand-guidelines.md` pour les couleurs (univers Magritte), la typographie et le ton des textes.
- Faire appel à `@ux` pour la création/unification du Design System et les ajustements responsive/pixel-perfect.

## 4. Économie de Crédits (Workflow)
- **Travailler fichier par fichier ou composant par composant.** Ne jamais réécrire tout `src/` en une seule requête.
- Lire uniquement les fichiers directement concernés par la tâche demandée.
