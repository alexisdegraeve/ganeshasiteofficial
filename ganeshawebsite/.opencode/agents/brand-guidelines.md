# Brand Guidelines - Univers Magritte (Portfolio Ganesha)

## 1. Identité & Protection du Logo (RÈGLE ABSOLUE)
- **Logo Ganesha :** Le logo personnalisé alliant Ganesha et l'univers de Magritte est **intouchable**. Ne jamais modifier son fichier SVG/image, ses proportions ni ses couleurs internes. Lui laisser une zone de respiration généreuse dans le Header et le Footer.
- **Inspiration :** René Magritte — Surréalisme poétique, élégance belge, clarté architecturale, contrastes francs et mystère subtil.
- **Légèreté visuelle (Anti-lourdeur) :** Privilégier l'air, la respiration et la finesse. Éviter les ombres portées lourdes, les bordures épaisses ou les effets visuels surchargés.
- **Profil incarné :** UX/UI Designer & Développeur Frontend exigeant (alignements rigoureux, grille stricte, micro-interactions soignées).

## 2. Palette de Couleurs Stricte (3 couleurs dominantes)
Extraire et unifier les variables existantes dans `src/styles/_tokens.scss` autour de cette harmonie :
- **Bleu Magritte (Identité & Accents) :** Bleu ciel surréaliste / Bleu profond (ex: `--color-blue-sky`, `--color-blue-deep` — reprendre les bleus déjà présents dans le projet et les harmoniser).
- **Blanc Nuage (Fonds clairs / Respiration / Contrastes) :** Blanc pur et blanc cassé doux (`--color-white`, `--color-cloud`).
- **Noir Profond (Textes, Contours, Élégance graphique) :** Noir encre (`--color-black`, `--color-ink`) pour une lisibilité parfaite et un trait graphique net.

## 3. Règles UX/UI & Pixel-Perfect
- **Alignements :** Tous les conteneurs doivent partager la même largeur maximale (`--container-max-width`) et les mêmes gouttières (`--gutter`).
- **Responsive :** Mobile-first ou adaptation fluide sans débordement horizontal (`overflow-x: hidden`), tailles de police fluides (`clamp()`) et espacements cohérents.
- **Composants du Design System (`src/app/shared/ui/`) :**
  - Un seul style de bouton principal, secondaire et lien interactif (zéro bouton codé en dur ailleurs).
  - Hiérarchie typographique stricte (`H1`, `H2`, `H3`, `body`, `caption`).

## 4. Cohérence Éditoriale (Multi-langues)
- Ton professionnel, créatif, précis et accessible.
- Vérifier que les intitulés de boutons, menus et descriptions ont la même longueur et le même niveau de langage dans toutes les langues du dossier `assets/i18n` (ou `public/i18n`).
