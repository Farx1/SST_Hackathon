# 🚗 Orchestration des Requirements avec Single Source of Truth

**Projet Hackathon - Équipe 82**  
**Date** : 26-28 Novembre 2025  
**Contexte** : Capgemini - Enterprise Architecture for Smart Products Development

## 📋 Description du Projet

Ce projet présente une solution d'orchestration des requirements pour le développement de véhicules connectés électriques/hybrides. L'objectif est de répondre à la problématique suivante :

> **Comment orchestrer avec une Single Source of Truth la synchronisation (verticale et horizontale) et la décentralisation entre requirements fonctionnels et physiques pour SW, HW et SYS engineering en parallèle ?**

Le projet propose deux scénarios d'architecture (centralisée et hybride Cloud-Edge-Blockchain) avec une analyse complète incluant :
- Architecture fonctionnelle, logique et technique (F/L/T)
- Analyse SWOT comparative
- Modèle d'affaires et calcul de ROI
- Cas d'usage IA (générative et agentique)
- Conformité réglementaire (ISO 26262, UNECE R155)

## 🛠️ Technologies Utilisées

### Frontend
- **React 18** avec TypeScript
- **Vite** comme build tool
- **Wouter** pour le routing
- **Tailwind CSS** pour le styling
- **Radix UI** pour les composants
- **Framer Motion** pour les animations
- **Recharts** pour les graphiques

### Backend
- **Express.js** pour le serveur
- **Node.js** avec TypeScript

### Outils de Développement
- **pnpm** comme gestionnaire de paquets
- **TypeScript** pour le typage statique
- **ESBuild** pour le bundling du serveur

## 📁 Structure du Projet

```
SST_HAckathon/
├── client/                 # Application React frontend
│   ├── src/
│   │   ├── components/    # Composants réutilisables
│   │   ├── pages/         # Pages de l'application
│   │   ├── hooks/         # Hooks React personnalisés
│   │   ├── contexts/      # Contextes React
│   │   └── lib/           # Utilitaires
│   └── public/            # Assets statiques
├── server/                # Serveur Express backend
│   └── index.ts           # Point d'entrée du serveur
├── shared/                # Code partagé entre client et serveur
├── content/               # Contenu markdown des scénarios
├── diagrams/              # Diagrammes d'architecture
├── documentation/         # Documentation technique
├── presentations/         # Contenu des présentations
├── rapports/              # Rapports du hackathon
└── pdf_livrables/         # Livrables PDF
```

## 🚀 Installation

### Prérequis

- **Node.js** (version 18 ou supérieure, recommandé 20.19+ ou 22.12+)
- **pnpm** (gestionnaire de paquets)

### Installation des dépendances

```bash
# Installer pnpm si ce n'est pas déjà fait
npm install -g pnpm

# Installer les dépendances du projet
pnpm install
```

## 💻 Utilisation

### Mode Développement

Lancer le serveur de développement :

```bash
pnpm dev
```

L'application sera accessible sur `http://localhost:3000` (ou le prochain port disponible).

### Build de Production

Créer une build de production :

```bash
pnpm build
```

Cette commande :
1. Build le frontend avec Vite dans `dist/public`
2. Build le serveur avec ESBuild dans `dist/index.js`

### Lancer en Production

Après le build, lancer le serveur de production :

```bash
pnpm start
```

Le serveur écoutera sur le port défini par la variable d'environnement `PORT` (par défaut 3000).

### Autres Commandes

```bash
# Vérifier les types TypeScript
pnpm check

# Formater le code avec Prettier
pnpm format

# Prévisualiser la build de production
pnpm preview
```

## 📄 Pages Disponibles

L'application contient plusieurs pages accessibles via le routing :

- **/** - Page d'accueil avec présentation du projet
- **/scenarios** - Comparaison des architectures centralisée et hybride
- **/swot** - Analyse SWOT détaillée
- **/ai-use-cases** - Cas d'usage de l'IA
- **/business-model** - Modèle d'affaires et ROI
- **/compliance** - Conformité réglementaire
- **/industrial-cases** - Études de cas industriels
- **/team** - Présentation de l'équipe
- **/references** - Références et sources

## 🎯 Fonctionnalités Principales

1. **Présentation Interactive** : Site web moderne avec animations et compteurs
2. **Comparaison de Scénarios** : Visualisation détaillée des architectures centralisée et hybride Cloud-Edge-Blockchain
3. **Analyse SWOT** : Matrice comparative avec critères pondérés
4. **Calcul ROI** : Graphiques interactifs montrant le retour sur investissement
5. **Documentation Complète** : Accès à tous les rapports et diagrammes

## 🏗️ Scénarios d'Architecture

### Scénario 1 : Architecture Centralisée
Architecture avec référentiel PLM unique (3DExperience ou Codebeamer) servant de Single Source of Truth. Synchronisation temps-réel via Change Data Capture (CDC) avec Debezium et Apache Kafka.

### Scénario 2 : Architecture Hybride Cloud-Edge-Blockchain
Architecture innovante combinant :
- **PLM Cloud Distribué Multi-Région** : Déploiement dans 3 régions (Europe, Chine, USA) avec souveraineté des données
- **Edge Computing** : Traitement local ultra-rapide (<1 sec) pour analyse d'impact F³
- **Blockchain** : Traçabilité immutable avec Hyperledger Fabric pour audits ISO 26262
- **IA Fédérée** : Privacy-preserving avec TensorFlow Federated
- **Digital Twin** : Synchronisation temps réel avec Azure Digital Twins

## 📊 Résultats Clés

- **Scénario Recommandé** : Architecture centralisée avec référentiel PLM unique (ou hybride pour OEM multi-nationaux)
- **Investissement Initial** : 1.2M€
- **Bénéfices Annuels** : 8.2M€ (pour 2 projets/an)
- **Break-even** : 12-15 mois
- **HROI cumulé sur 5 ans** : +38.75M€ (ratio 32x)

## 👥 Équipe

- **GILLES Julien** (Chef d'équipe) - IF E 8
- **MAMLOUK Mehdi** - DIA E 8
- **SEIDLITZ Léonard** - DIA E 8
- **SAYAD-BARTH Jules** - DIA E 8
- **TOUCHEBOEUF Virgil** - MDS E 8
- **ROUMILHAC Clément** - OCC E 8
- **MAAREK Aron** - OCC E 8
- **PATEL Man Vijaybhai** - DIA E 8

## 📚 Documentation Additionnelle

- **Rapport Complet** : `rapport_complet.md`
- **Guide Architecture** : `documentation/Guide_Architecture_ALM_PLM_Complete.md`
- **Scénarios FLT** : `documentation/Guide_Explicatif_Scenarios_FLT.md`
- **Architecture Hybride** : `documentation/Explication_Scenario2_Hybride_Presentation.md`
- **Guide Hybride Cloud-Edge-Blockchain** : `documentation/Guide_Scenario2_Hybride_Cloud_Edge_Blockchain.md`
- **Rapports par Jour** : `rapports/`

## 🐛 Problèmes Connus

- Le serveur de développement utilise Vite qui gère à la fois le frontend et le hot-reload
- En production, le serveur Express sert les fichiers statiques du build
- Certains diagrammes nécessitent des scripts Python (voir `diagrams/`)
- Sur Windows, des erreurs de permissions peuvent survenir lors de l'installation des dépendances. Si cela arrive, fermez tous les processus Node.js et réessayez.

## 📝 Notes de Développement

- Le projet utilise des patches pour `wouter@3.7.1` (voir `patches/`)
- Tailwind CSS est configuré avec le plugin Vite
- Les composants UI sont basés sur Radix UI avec shadcn/ui
- Le projet a été développé dans le cadre d'un hackathon de 3 jours

## 🔧 Configuration

Les variables d'environnement peuvent être définies dans un fichier `.env` à la racine du projet :

```
PORT=3000
NODE_ENV=development
VITE_APP_TITLE=Single Source of Truth
```

## 📄 Licence

MIT

## 🔗 Liens

- **Dépôt GitHub** : [https://github.com/Farx1/SST_Hackathon](https://github.com/Farx1/SST_Hackathon)

---

**Note** : Ce projet a été développé dans le cadre d'un hackathon de 3 jours. Certaines fonctionnalités peuvent nécessiter des améliorations pour un usage en production.

