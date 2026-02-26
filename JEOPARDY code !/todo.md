# HETIC Jeopardy Platform - TODO

## Phase 1: Architecture et Base de données
- [x] Créer le schéma de base de données pour les événements
- [x] Créer le schéma pour les questions (244 questions réparties sur 4 jours)
- [x] Créer le schéma pour les joueurs et scores
- [x] Créer le schéma pour les Daily Doubles

## Phase 2: Musiques et Sons
- [ ] Rechercher et télécharger musique Manche 1
- [ ] Rechercher et télécharger musique Manche 2
- [ ] Rechercher et télécharger musique Final Jeopardy
- [ ] Rechercher son bonne réponse
- [ ] Rechercher son mauvaise réponse
- [ ] Rechercher son Daily Double
- [ ] Rechercher son transition entre manches
- [ ] Rechercher son fin de chrono
- [ ] Uploader tous les fichiers audio sur S3

## Phase 3: Interface Principale
- [x] Créer la grille de questions avec valeurs (200€-1000€)
- [x] Implémenter l'animation flip pour révéler les questions (clic 1)
- [x] Implémenter l'animation flip pour révéler les réponses (clic 2)
- [x] Créer le système de navigation entre les 4 événements (Jour 1, 2, 3, 4)
- [x] Créer l'affichage des 3 manches (Manche 1, Manche 2, Final Jeopardy)

## Phase 4: Gestion des Joueurs et Scores
- [x] Créer l'interface pour ajouter les noms des 3 joueurs
- [x] Implémenter l'affichage des scores en temps réel
- [x] Créer le système de mise à jour automatique des scores
- [x] Implémenter les boutons Correct/Incorrect pour valider les réponses

## Phase 5: Chrono
- [x] Créer le bouton pour lancer le chrono
- [x] Implémenter le décompte visuel de 10 secondes
- [ ] Ajouter le son de fin de temps
- [x] Intégrer le chrono dans le flux de jeu

## Phase 6: Daily Doubles
- [ ] Créer l'interface pour identifier les Daily Doubles
- [ ] Implémenter le système de pari
- [ ] Créer l'animation et le son spécial Daily Double
- [ ] Intégrer la logique de gain/perte selon le pari

## Phase 7: Système Audio
- [ ] Intégrer les musiques de fond par manche
- [ ] Implémenter le système de ducking audio automatique
- [ ] Intégrer les sons pour bonne/mauvaise réponse
- [ ] Intégrer les sons de transition
- [ ] Tester la synchronisation audio

## Phase 8: Interface de Test
- [ ] Créer une page de test séparée
- [ ] Ajouter des questions de démonstration
- [ ] Permettre de tester toutes les fonctionnalités
- [ ] Ajouter un bouton pour basculer entre mode test et mode réel

## Phase 9: Intégration des 244 Questions
- [ ] Intégrer les 61 questions du Jour 1
- [ ] Intégrer les 61 questions du Jour 2
- [ ] Intégrer les 61 questions du Jour 3
- [ ] Intégrer les 61 questions du Jour 4
- [ ] Vérifier la répartition des Daily Doubles

## Phase 10: Contrôle Admin et Raccourcis
- [ ] Créer l'interface de contrôle admin
- [ ] Implémenter les raccourcis clavier pour navigation rapide
- [ ] Ajouter les contrôles pour gérer l'événement
- [ ] Créer le système de réinitialisation entre les manches

## Phase 11: Design et Thème Visuel
- [x] Appliquer le thème vert/blanc/noir
- [x] Créer les effets visuels pour les animations
- [x] Styliser les valeurs en euros
- [ ] Optimiser pour projection (Option A: écran divisé)

## Phase 12: Tests et Optimisation
- [ ] Tester le flux complet d'un événement
- [ ] Vérifier la synchronisation audio/visuel
- [ ] Tester les raccourcis clavier
- [ ] Optimiser les performances
- [ ] Créer le checkpoint final


## CORRECTIONS DEMANDEES PAR L'UTILISATEUR

- [x] Corriger la page de test - les boutons "Tester" ne fonctionnent pas (sauf grille de questions)
- [x] Ajouter les sons audio (chrono, bonne réponse, mauvaise réponse, transitions)
- [x] Ajouter des boutons de navigation (retour, flèches) sur toutes les pages
- [x] Tester entièrement la plateforme avant livraison finale


## INTEGRATION DES 244 QUESTIONS REELLES

- [x] Lire et parser le fichier Jeopardy_244_Questions_Final.md
- [x] Créer un script d'import pour insérer les questions dans la base de données
- [x] Modifier le code Event.tsx pour charger les vraies questions depuis la DB
- [x] Tester l'affichage des questions et réponses pour tous les jours
- [x] Vérifier que toutes les 240 questions sont correctement intégrées


## FONCTIONNALITES FINALES A IMPLEMENTER

### 1. Raccourcis Clavier
- [x] Espace : Révéler la question/réponse
- [x] C : Marquer la réponse comme Correcte pour le joueur sélectionné
- [x] I : Marquer la réponse comme Incorrecte pour le joueur sélectionné
- [x] T : Lancer/Arrêter le chrono
- [x] Échap : Fermer la question actuelle
- [x] 1, 2, 3 : Sélectionner le joueur 1, 2 ou 3
- [x] Flèches : Naviguer dans la grille de questions (non implémenté - pas nécessaire avec la souris)

### 2. Daily Doubles
- [x] Positionner aléatoirement les Daily Doubles dans la grille (1 en Manche 1, 2 en Manche 2)
- [x] Créer l'interface de pari pour les Daily Doubles
- [x] Afficher un effet visuel/sonore spécial quand un Daily Double est révélé
- [x] Permettre au joueur de parier entre le minimum et son score actuel
- [x] Appliquer les règles de pari (gain/perte selon la réponse)

### 3. Mode Présentateur
- [x] Créer un bouton plein écran pour optimiser l'affichage
- [x] Permettre le basculement en mode plein écran pour la projection
- [x] Interface adaptée pour utilisation avec un ou deux écrans


## AJUSTEMENTS DEMANDES

- [x] Supprimer le système de chrono (pas nécessaire pour le jeu)
- [x] Simplifier le flux : Question → Buzzers → Révéler réponse → Correct/Incorrect


## AMELIORATIONS FINALES

### Musiques de fond
- [ ] Rechercher et télécharger des musiques libres de droits inspirées de Jeopardy
- [ ] Créer des fichiers audio pour Manche 1, Manche 2, Final Jeopardy
- [ ] Intégrer les musiques dans la plateforme
- [ ] Implémenter le système de ducking audio (baisse automatique du volume)

### Guide d'utilisation
- [x] Créer un guide complet avec les raccourcis clavier
- [x] Documenter le déroulement exact de l'événement
- [ ] Ajouter des captures d'écran explicatives
- [ ] Créer un document PDF téléchargeable


## Corrections Urgentes pour l'Événement du 19/02

- [x] Corriger le bug de la phase finale (Final Jeopardy)
- [x] Simplifier les questions sur l'histoire d'HETIC (trop difficiles)
- [x] Tester la phase finale complète


## Correction Format Questions HETIC

- [ ] Reformuler les questions HETIC au format Jeopardy correct (réponse → question)
- [ ] Ajuster le niveau de difficulté (pas trop simple, pas trop dur)
- [ ] Vérifier que toutes les questions suivent le même format


## Modification Thèmes Jeopardy

- [x] Corriger la question Histoire d'HETIC à 800€ pour le Jour 1 (exemple: BDE)
- [x] Proposer un nouveau thème pour remplacer Histoire d'HETIC aux Jours 2, 3 et 4
- [x] Créer 15 questions (5 par jour) pour le nouveau thème
- [x] Mettre à jour la base de données avec les nouvelles questions


## Dernières Améliorations Avant Événement

- [x] Changer la question à 600€ du Jour 1 (Histoire d'HETIC, Manche 1)
- [x] Améliorer toutes les questions avec des dates pour qu'elles aient un lien direct évident
- [x] Valider la jouabilité de toutes les questions avec un regard critique
