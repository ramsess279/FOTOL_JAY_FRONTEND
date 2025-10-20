# Frontend - Fotol Jay

Application frontend Angular pour la plateforme Fotol Jay.

## Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn
- Angular CLI

## Installation

```bash
npm install
```

## Développement

Pour démarrer le serveur de développement :

```bash
npm start
```

L'application sera disponible sur `http://localhost:4200`

## Build

Pour créer une version de production :

```bash
npm run build
```

Les fichiers de build seront générés dans le dossier `dist/`

## Tests

Pour exécuter les tests unitaires :

```bash
npm test
```

## Structure du projet

```
src/
├── app/
│   ├── core/           # Services centraux (API, Auth, etc.)
│   ├── features/       # Fonctionnalités (Auth, Products, Admin)
│   ├── pages/         # Pages principales
│   └── shared/        # Composants partagés
├── styles/            # Fichiers de styles
└── main.ts           # Point d'entrée de l'application
```

## Technologies utilisées

- Angular 20
- TypeScript
- Tailwind CSS
- RxJS

## Commandes disponibles

- `npm start` - Démarre le serveur de développement
- `npm run build` - Build l'application pour la production
- `npm test` - Lance les tests
- `npm run watch` - Build en mode watch
