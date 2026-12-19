# Projet Ma liste de tâches — TypeScript

## Conversion TypeScript
- Interface `Tache` : `id`, `nom`, `terminee`.
- Type union `Filtre` : `toutes`, `en-cours`, `terminees`.
- Fonctions typées : `afficherTaches`, `terminerTache`, `supprimerTache`, `echapperHTML`.
- Événements DOM typés et vérification des éléments HTML.
- Mode strict activé dans `tsconfig.json`.

## Installation et compilation
```bash
npm install
npm run check
npm run build
```

## Important
Les extraits JavaScript transmis étaient incomplets au milieu de `afficherTaches()` et au début de la fonction d'échappement HTML. Cette version reconstitue ces parties. Vérifier les libellés et le HTML exacts du projet d'origine avant remise définitive.
