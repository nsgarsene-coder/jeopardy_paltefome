# HETIC Jeopardy

Plateforme interactive de compétition de type Jeopardy pour l'école HETIC, conçue pour animer 4 journées d'événements avec 244 questions réparties sur 7 thématiques.
(avec utilisation du no-code pour des fonctionnalités avancées backend @manus)

## Aperçu

HETIC Jeopardy est une application web full-stack permettant d'organiser des compétitions de quiz au format Jeopardy avec 3 joueurs simultanés. Chaque événement comprend deux manches de jeu (Manche 1 et Manche 2) suivies d'une phase finale avec système de paris.

**URL de démonstration** : [heticjeopar-mkycakvu.manus.space](https://heticjeopar-mkycakvu.manus.space)

## Caractéristiques Principales

### Format de Jeu Authentique
- **Deux manches** avec grille de 6 catégories × 5 valeurs (200€ à 1000€)
- **Daily Doubles** cachés permettant de miser et doubler les gains
- **Final Jeopardy** avec système de paris avant révélation de la question
- **Gestion des scores** en temps réel avec possibilité de scores négatifs

### 4 Événements Distincts
Chaque journée propose un ensemble unique de 61 questions réparties sur 7 thématiques :
- Cinéma
- Musique
- Sport
- Culture Web
- IA & Logique
- Analyse & Cinéma Critique
- Histoire d'HETIC (Jour 1) / Réseaux Sociaux & Internet (Jours 2-4)

### Interface Animateur
- **Mode plein écran** (F11) pour projection
- **Raccourcis clavier** pour navigation rapide
- **Sélection manuelle** du joueur qui répond
- **Validation Correct/Incorrect** avec mise à jour automatique des scores
- **Indicateurs visuels** pour Daily Doubles et questions déjà jouées

### Intégration Buzzers Externe
Compatible avec [BuzzIn.live](https://buzzin.live) pour la gestion des buzzers sur smartphones. L'animateur voit qui a buzzé en premier et sélectionne le joueur dans l'interface.

## Stack Technique

### Frontend
- **React 19** avec hooks modernes
- **Tailwind CSS 4** pour le design
- **Wouter** pour le routing
- **tRPC** pour la communication type-safe avec le backend

### Backend
- **Express 4** comme serveur HTTP
- **tRPC 11** pour l'API type-safe
- **Drizzle ORM** pour les requêtes base de données
- **MySQL/TiDB** comme base de données

### Fonctionnalités Avancées
- **Authentification OAuth** via Manus
- **Gestion d'état** avec React Query (intégré dans tRPC)
- **Superjson** pour la sérialisation avancée (Date, Map, Set)
- **Mode Test** pour prévisualiser les questions sans affecter les scores

## Installation

### Prérequis
- Node.js 18+
- pnpm
- Base de données MySQL/TiDB

### Configuration

1. Cloner le repository
```bash
git clone https://github.com/votre-username/hetic-jeopardy.git
cd hetic-jeopardy
```

2. Installer les dépendances
```bash
pnpm install
```

3. Configurer les variables d'environnement
Créer un fichier `.env` à la racine :
```env
DATABASE_URL="mysql://user:password@localhost:3306/hetic_jeopardy"
JWT_SECRET="votre-secret-jwt-aleatoire"
VITE_APP_TITLE="HETIC Jeopardy"
```

4. Initialiser la base de données
```bash
pnpm db:push
```

5. Lancer le serveur de développement
```bash
pnpm dev
```

L'application sera accessible sur `http://localhost:3000`

## Utilisation

### Démarrer un Événement

1. Accéder à la page d'accueil
2. Cliquer sur "JOUR 1", "JOUR 2", "JOUR 3" ou "JOUR 4"
3. Configurer les 3 noms de joueurs
4. Cliquer sur "Démarrer l'événement"

### Pendant le Jeu

**Raccourcis Clavier** :
- `Espace` : Fermer la question actuelle
- `C` : Marquer la réponse comme correcte
- `I` : Marquer la réponse comme incorrecte
- `F11` : Mode plein écran
- `Échap` : Quitter le mode plein écran

**Flux de Jeu** :
1. Le joueur qui contrôle choisit une case
2. La question s'affiche
3. Les joueurs buzzent sur leurs téléphones (BuzzIn.live)
4. L'animateur sélectionne le joueur qui a buzzé en premier
5. Le joueur répond oralement
6. L'animateur valide "Correct" (C) ou "Incorrect" (I)
7. Le score est mis à jour automatiquement

### Daily Doubles

Quand un joueur tombe sur un Daily Double :
1. L'écran affiche "DAILY DOUBLE"
2. Le joueur mise un montant (entre la valeur de la case et son score total)
3. La question est révélée
4. Seul ce joueur peut répondre
5. Il gagne ou perd le montant misé selon sa réponse

### Final Jeopardy

Après les deux manches :
1. Chaque joueur mise secrètement (jusqu'à son score total)
2. La question finale est révélée
3. Chaque joueur répond mentalement
4. L'animateur valide les réponses une par une
5. Les scores finaux déterminent le gagnant

## Structure du Projet

```
hetic_jeopardy/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Pages de l'application
│   │   ├── components/    # Composants réutilisables
│   │   ├── lib/           # Configuration tRPC
│   │   └── App.tsx        # Routes principales
│   └── public/            # Assets statiques
├── server/                # Backend Express + tRPC
│   ├── routers.ts         # Définition des procédures tRPC
│   ├── db.ts              # Fonctions d'accès base de données
│   └── _core/             # Infrastructure (OAuth, contexte, etc.)
├── drizzle/               # Schémas et migrations base de données
│   └── schema.ts          # Définition des tables
└── shared/                # Types et constantes partagés
```

## Base de Données

### Tables Principales

**events** : Les 4 journées d'événements
- `id`, `name`, `date`, `status`

**questions** : 244 questions réparties sur les 4 jours
- `id`, `eventId`, `round`, `category`, `value`, `question`, `answer`, `isDailyDouble`

**gameStates** : État de chaque partie en cours
- `id`, `eventId`, `players`, `scores`, `currentRound`, `answeredQuestions`

## Déploiement

Le projet est déployé sur Manus avec domaine personnalisé disponible.

### Publier une Nouvelle Version

1. Créer un checkpoint dans l'interface Manus
2. Cliquer sur "Publish" dans le panneau de gestion
3. Le site sera automatiquement déployé sur `heticjeopar-mkycakvu.manus.space`

### Configuration Domaine Personnalisé

Accéder à **Settings → Domains** dans l'interface Manus pour :
- Modifier le sous-domaine `.manus.space`
- Acheter un nouveau domaine
- Connecter un domaine existant

## Ressources Complémentaires

- **Guide d'utilisation complet** : Voir `Guide_Utilisation_HETIC_Jeopardy.md`
- **Guide BuzzIn.live** : Voir `Guide_BuzzIn_Live.md`
- **Plan de formation développeur** : Voir `Plan_Formation_30_Jours_Jeopardy.md`

## Contribution

Pour contribuer au projet :

1. Créer une branche depuis `main`
2. Effectuer les modifications
3. Tester en local avec `pnpm dev`
4. Pousser les changements et créer une Pull Request

## Licence

Projet développé pour l'école HETIC - Usage interne uniquement.

## Support

Pour toute question ou problème technique, contacter l'équipe organisatrice de l'événement HETIC Jeopardy.
