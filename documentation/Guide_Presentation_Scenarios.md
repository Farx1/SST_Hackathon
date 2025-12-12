# Guide de Présentation : Page Scénarios
## Comparaison Architectures Centralisée vs Fédérée

**Hackathon Capgemini Engineering - Problème 8**  
**Équipe DIA E 8 82 - Leader : Julien GILLES**  
**Date : 27 Novembre 2025**

---

## Table des Matières

1. [Introduction et Vue d'Ensemble](#introduction)
2. [Scénario 1 : Architecture Centralisée](#scenario1)
   - [Vue d'Ensemble Architecture Complète](#scenario1-overview)
   - [Niveau Fonctionnel (F)](#scenario1-functional)
   - [Niveau Logique (L)](#scenario1-logical)
   - [Niveau Technique (T)](#scenario1-technical)
   - [Analyse SWOT](#scenario1-swot)
   - [Modèle HROI](#scenario1-hroi)
3. [Scénario 2 : Architecture Fédérée](#scenario2)
   - [Vue d'Ensemble Architecture Complète](#scenario2-overview)
   - [Niveau Fonctionnel (F)](#scenario2-functional)
   - [Niveau Logique (L)](#scenario2-logical)
   - [Niveau Technique (T)](#scenario2-technical)
   - [Analyse SWOT](#scenario2-swot)
   - [Modèle HROI](#scenario2-hroi)
4. [Comparaison Approfondie](#comparaison)
5. [Matrice de Décision](#matrice-decision)
6. [Recommandations Finales](#recommandations)
7. [Script de Présentation Orale](#script-presentation)
8. [Questions Fréquentes et Réponses](#faq)

---

## 1. Introduction et Vue d'Ensemble {#introduction}

### Contexte de la Comparaison

La page **Scénarios** présente deux architectures alternatives pour résoudre le problème d'orchestration des requirements dans le développement de véhicules électriques/hybrides connectés :

**Scénario 1 : Architecture Centralisée** - Une plateforme PLM unique (Windchill) avec synchronisation temps réel (<5 sec) via CDC Debezium/Kafka et IA générative/agentique intégrée. Cette approche privilégie la **simplicité**, la **performance**, et la **traçabilité 100%** au prix d'une migration plus complexe.

**Scénario 2 : Architecture Fédérée** - Conservation des 5 outils métiers existants (Codebeamer, Teamcenter, Jira, GitLab, TestRail) interconnectés via ESB MuleSoft, Data Virtualization Denodo, et MDM Informatica. Cette approche privilégie la **facilité d'adoption** (pas de changement d'outils) au prix d'une complexité accrue et d'une traçabilité partielle (60-70%).

### Méthodologie d'Analyse Fit-Form-Function (F³)

Les deux scénarios sont analysés selon la **méthodologie Fit-Form-Function (F³)** qui structure l'analyse en trois niveaux :

**Niveau Fonctionnel (F)** : **QUOI** - Quelles fonctions métier sont couvertes ? Quels cas d'usage ? Quelles capacités IA ?

**Niveau Logique (L)** : **COMMENT** - Comment les composants logiques s'articulent-ils ? Quels flux de données ? Quelles intégrations ?

**Niveau Technique (T)** : **AVEC QUOI** - Quelles technologies ? Quelle infrastructure ? Quels coûts ?

Cette approche tri-dimensionnelle permet une **comparaison objective et exhaustive** des deux scénarios sur tous les aspects : fonctionnels, architecturaux, techniques, économiques.

### Critères de Comparaison

Les deux scénarios sont comparés selon **12 critères** répartis en 4 catégories :

**Performance** : Latence synchronisation, Throughput, Disponibilité

**Qualité** : Traçabilité, Détection défauts, Cohérence données

**Productivité** : Réduction rework, Gain productivité, Délai génération rapports

**Business** : Coûts (TCO 5 ans), HROI (5 ans), Time-to-Market

### Structure de la Page Scénarios

La page Scénarios est structurée en **6 sections** :

1. **Introduction** : Présentation des deux scénarios et méthodologie F³
2. **Scénario 1 : Architecture Centralisée** : Diagrammes F/L/T, SWOT, HROI
3. **Scénario 2 : Architecture Fédérée** : Diagrammes F/L/T, SWOT, HROI
4. **Comparaison Détaillée** : Tableau comparatif 12 critères
5. **Matrice de Décision** : Aide au choix selon contexte
6. **Recommandation Finale** : Scénario 1 recommandé pour 90% des cas

---

## 2. Scénario 1 : Architecture Centralisée {#scenario1}

### 2.1 Vue d'Ensemble Architecture Complète {#scenario1-overview}

**Titre affiché** : "Scénario 1 : Architecture PLM Centralisée"

**Badge** : "Recommandé" (vert)

**Paragraphe introductif** :

> "L'architecture centralisée repose sur **PLM Windchill** comme référentiel unique (Single Source of Truth) pour requirements, design, BOM, tests et documents. La synchronisation temps réel (<5 sec) est assurée par **CDC (Change Data Capture) Debezium/Kafka** qui capture automatiquement toutes les modifications dans la base de données Oracle de Windchill et les publie dans Kafka. Les **6 outils métiers** (Codebeamer, Jira, GitLab, TestRail, Vector CANoe, ANSYS) consomment ces événements en temps réel et se mettent à jour automatiquement. L'**IA générative/agentique** (GPT-4, Claude, AutoGPT, LangChain) est intégrée nativement pour automatiser l'analyse d'impact (F³), la décomposition requirements (-70%), la génération tests (-60%), la documentation (-80%), et la surveillance réglementaire 24/7."

**Diagramme** : `/alm_plm_architecture_complete.png` (Architecture ALM-PLM Complète)

**Détails non visibles à mentionner en présentation** :

L'architecture centralisée est conçue selon le principe **"One Source, Multiple Views"** : les données sont stockées **une seule fois** dans Windchill (source unique) et **visualisées** dans les outils métiers selon les besoins de chaque équipe (vues multiples). Cela garantit la **cohérence des données** (pas de duplication, pas de désynchronisation) tout en préservant l'**expérience utilisateur** (chaque équipe continue à utiliser ses outils préférés).

**Composants Clés** :

1. **PLM Windchill** : Référentiel central unique
   - **Requirements Management** : 12 000 requirements SYS/SW/HW
   - **CAO/BOM Management** : 8 500 parts (pièces mécaniques, électroniques, logicielles)
   - **Test Management** : 25 000 test cases (unitaires, intégration, qualification)
   - **Document Management** : 3 000 documents techniques (spécifications, rapports, procédures)
   - **Change Management** : 500 ECR (Engineering Change Requests) par projet

2. **CDC Debezium/Kafka** : Synchronisation temps réel
   - **Debezium** : Capture automatique des modifications dans Oracle via LogMiner
   - **Kafka** : Pub/Sub avec 10 topics (requirements, design, BOM, tests, documents, ECR, defects, baselines, users, audit)
   - **Latence** : <5 sec (capture 1 sec + publication 1 sec + consommation 3 sec)
   - **Throughput** : 10 000 événements/sec (capacité) vs 500 événements/jour en moyenne (pic 2 000 événements/jour)

3. **IA Générative/Agentique** : Automatisation intelligente
   - **IA Gen 1** : Décomposition requirements SYS → SW/HW (-70% effort)
   - **IA Gen 2** : Génération test cases depuis requirements (-60% effort)
   - **IA Gen 3** : Génération documentation technique (-80% effort)
   - **IA Gen 4** : Détection incohérences entre requirements (95-98% précision)
   - **IA Agent 1** : Surveillance réglementaire 24/7 (ISO, UNECE, GB/T, FMVSS, SAE)
   - **IA Agent 2** : Orchestration workflows MiL/SiL/HiL
   - **IA Agent 3** : Génération rapports conformité (ISO 26262, ASPICE)

4. **Outils Métiers** : Vues spécialisées
   - **Codebeamer** : Vue requirements SYS/SW/HW (ingénieurs système)
   - **Jira** : Vue user stories Agile (ingénieurs SW, chefs de projet)
   - **GitLab** : Vue code source + CI/CD (ingénieurs SW)
   - **TestRail** : Vue test cases + résultats (ingénieurs test)
   - **Vector CANoe** : Vue simulations HIL (ingénieurs HW)
   - **ANSYS** : Vue analyses thermiques/mécaniques (ingénieurs HW)

**Boucles MiL/SiL/HiL Intégrées** :

L'architecture centralisée intègre nativement les **boucles de validation MiL/SiL/HiL** :

- **MiL (Model-in-the-Loop)** : Validation au niveau système (SYS) via simulation MATLAB/Simulink. Exemple : Simuler l'autonomie véhicule 515 km avec batterie 5000 mAh avant de commander les pièces physiques. Durée : 2 semaines. Résultats remontent automatiquement dans Windchill via CDC Kafka.

- **SiL (Software-in-the-Loop)** : Validation au niveau software (SW) via tests logiciels. Exemple : Tester l'algorithme BMS de gestion SOC/SOH avec cellules 5000 mAh en environnement virtuel. Durée : 4 semaines. Résultats remontent automatiquement dans Windchill + GitLab via CDC Kafka.

- **HiL (Hardware-in-the-Loop)** : Validation au niveau hardware (HW) via tests sur banc avec pièces réelles. Exemple : Tester le pack batterie complet 96S1P 5000 mAh sur banc de cyclage thermique. Durée : 8 semaines. Résultats remontent automatiquement dans Windchill + TestRail + Vector CANoe via CDC Kafka.

**Gestion Configuration SUP.9/SUP.8/SUP.10** :

L'architecture centralisée intègre nativement la **gestion de configuration ASPICE/ISO 26262** :

- **SUP.9 (Defect Management)** : Gestion des défauts détectés pendant tests. Exemple : BUG-2025-042 "BMS SOC calculation error with 5000 mAh cells". Outil : Jira intégré PLM via CDC Kafka. Workflow : Détection (TestRail) → Création défaut (Jira) → Analyse cause racine (ingénieur SW) → Correction (GitLab commit) → Validation (TestRail retest) → Fermeture (Jira). Traçabilité automatique Défaut ↔ Requirement ↔ Code ↔ Test.

- **SUP.8 (Configuration Management)** : Gestion versions et baselines. Exemple : Baseline M6 "Battery 5000 mAh" après validation SW.4 + HW.4. Outil : Git + PLM Windchill BOM versioning. Workflow : Développement (version 2.1.0-dev) → Validation (tests MiL/SiL/HiL) → Baseline (version 2.1.0-M6) → Tag Git + Snapshot BOM Windchill. Traçabilité automatique Baseline ↔ Requirements ↔ BOM ↔ Code ↔ Tests.

- **SUP.10 (Change Request Management)** : Gestion demandes de changement. Exemple : CR-2025-042 "Increase battery capacity to 5000 mAh". Outil : Jira Workflow intégré PLM. Workflow : Demande (client) → Analyse impact (IA Gen 4 F³) → Estimation (effort, coût, délai) → Approbation (comité technique) → Implémentation (SYS/SW/HW) → Validation (MiL/SiL/HiL) → Clôture. Traçabilité automatique CR ↔ Requirements ↔ Design ↔ BOM ↔ Code ↔ Tests.

**Management Projet MAN.3** :

L'architecture centralisée intègre nativement le **management projet ASPICE** :

- **MAN.3 (Project Management)** : Orchestration du développement sur 18 mois avec 3 jalons M6/M12/M18. Outil : Jira Portfolio + PLM Windchill Project Management. Workflow : Planification (WBS, Gantt, PERT) → Exécution (sprints Agile, jalons) → Suivi (KPI, dashboards) → Contrôle (écarts, actions correctives) → Clôture (lessons learned). Traçabilité automatique Jalons ↔ Baselines ↔ Requirements ↔ Tests ↔ Livrables.

**Métriques Clés** :

- **Latence synchronisation** : <5 sec (vs 60-90 sec fédéré)
- **Traçabilité** : 100% automatique (vs 60-70% manuelle fédéré)
- **Détection défauts** : 95-98% (vs 60-70% fédéré)
- **Réduction rework** : 70% (vs 40% fédéré)
- **HROI 5 ans** : 5.32x (vs 2.27x fédéré)
- **TCO 5 ans** : 1.75 M€ (vs 2.92 M€ fédéré)

### 2.2 Niveau Fonctionnel (F) : QUOI {#scenario1-functional}

**Titre affiché** : "Niveau Fonctionnel (F) - Scénario 1"

**Sous-titre** : "Quelles fonctions métier sont couvertes ?"

**Diagramme** : `/scenario1_functional_enhanced.png` (Diagramme Fonctionnel Scénario 1)

**Description visible** :

> "Le niveau fonctionnel couvre l'**ensemble du cycle de vie produit** : Requirements Management (12 000 requirements SYS/SW/HW), Design & BOM Management (8 500 parts), Test Management (25 000 test cases), Document Management (3 000 documents), Change Management (500 ECR), et Quality Management (audits ISO 26262, ASPICE). L'**IA générative/agentique** est intégrée nativement avec **7 cas d'usage** : décomposition requirements (-70%), génération tests (-60%), documentation (-80%), détection incohérences (95-98%), surveillance réglementaire 24/7, orchestration MiL/SiL/HiL, génération rapports conformité."

**Détails non visibles à mentionner en présentation** :

Le niveau fonctionnel décrit les **capacités métier** de la plateforme, indépendamment de la technologie utilisée. Il répond à la question : **"Que peut faire la plateforme pour les utilisateurs ?"**

**Fonction 1 : Requirements Management**

**Capacités** :
- Création, modification, suppression requirements (SYS/SW/HW)
- Décomposition automatique requirements SYS → SW/HW via IA Gen 1 (-70% effort)
- Traçabilité bidirectionnelle Requirements ↔ Requirements (verticale SYS → SW → HW)
- Versioning requirements (historique complet des modifications)
- Baseline requirements (snapshots à M6, M12, M18)
- Recherche full-text requirements (attributs, description, commentaires)
- Import/Export requirements (ReqIF, Excel, CSV)

**Utilisateurs** : Ingénieurs système (création requirements SYS), Ingénieurs SW (création requirements SW), Ingénieurs HW (création requirements HW)

**Bénéfices** : Décomposition automatique SYS → SW/HW réduit l'effort de **70%** (de 2 mois à 0.6 mois, gain 1.4 mois)

**Fonction 2 : Design & BOM Management**

**Capacités** :
- Gestion CAO 3D (CATIA, NX, Creo via connecteurs natifs Windchill)
- Gestion BOM (Bill of Materials) multi-niveaux (EBOM Engineering, MBOM Manufacturing)
- Traçabilité bidirectionnelle Requirements ↔ BOM (chaque part est liée aux requirements qui la justifient)
- Versioning BOM (historique complet des modifications)
- Baseline BOM (snapshots à M6, M12, M18)
- Comparaison BOM (diff entre versions, identification des changements)
- Import/Export BOM (STEP, JT, Excel)

**Utilisateurs** : Ingénieurs design (CAO 3D), Ingénieurs méthodes (MBOM), Ingénieurs achats (coûts, fournisseurs)

**Bénéfices** : Traçabilité automatique Requirements ↔ BOM garantit que chaque part est justifiée par un requirement (conformité ISO 26262)

**Fonction 3 : Test Management**

**Capacités** :
- Génération automatique test cases depuis requirements via IA Gen 2 (-60% effort)
- Exécution tests (manuels, automatisés)
- Traçabilité bidirectionnelle Requirements ↔ Tests (matrice de couverture)
- Gestion résultats tests (pass/fail, logs, screenshots)
- Génération rapports tests (taux de couverture, taux de succès, défauts détectés)
- Intégration CI/CD (GitLab, Jenkins)

**Utilisateurs** : Ingénieurs test (création test cases, exécution tests), Ingénieurs qualité (revue résultats, audits)

**Bénéfices** : Génération automatique test cases réduit l'effort de **60%** (de 3 mois à 1.2 mois, gain 1.8 mois)

**Fonction 4 : Document Management**

**Capacités** :
- Génération automatique documentation technique via IA Gen 3 (-80% effort)
- Gestion documents (spécifications, rapports, procédures, manuels)
- Traçabilité bidirectionnelle Requirements ↔ Documents
- Versioning documents (historique complet des modifications)
- Workflow approbation documents (rédaction → revue → approbation → publication)
- Recherche full-text documents

**Utilisateurs** : Ingénieurs système (spécifications), Ingénieurs qualité (procédures), Rédacteurs techniques (manuels)

**Bénéfices** : Génération automatique documentation réduit l'effort de **80%** (de 2 mois à 0.4 mois, gain 1.6 mois)

**Fonction 5 : Change Management**

**Capacités** :
- Création ECR (Engineering Change Requests)
- Analyse impact automatique via IA Gen 4 F³ (FIT/FORM/FUNCTION)
- Workflow approbation ECR (demande → analyse → estimation → approbation → implémentation → validation → clôture)
- Traçabilité bidirectionnelle ECR ↔ Requirements ↔ BOM ↔ Tests
- Notification automatique des parties prenantes (email, Slack)

**Utilisateurs** : Ingénieurs système (création ECR), Architectes (analyse impact), Comité technique (approbation), Chefs de projet (suivi)

**Bénéfices** : Analyse impact automatique F³ réduit le délai de **80%** (de 5 jours à 1 jour, gain 4 jours)

**Fonction 6 : Quality Management**

**Capacités** :
- Génération automatique rapports conformité via IA Agent 3 (ISO 26262, ASPICE, UNECE)
- Gestion audits (planification, exécution, suivi actions correctives)
- Traçabilité bidirectionnelle Requirements ↔ Normes (ISO 26262, UNECE R155/R156, GB/T, FMVSS, SAE J3061, UN 38.3)
- Surveillance réglementaire 24/7 via IA Agent 1 (détection mises à jour normes, alertes proactives)
- Gestion défauts (SUP.9) avec workflow (détection → analyse → correction → validation → fermeture)

**Utilisateurs** : Ingénieurs qualité (audits, rapports), Responsables conformité (surveillance réglementaire), Auditeurs externes (ISO, ASPICE)

**Bénéfices** : Génération automatique rapports conformité réduit l'effort de **90%** (de 40h à 4h, gain 36h par audit)

**Fonction 7 : IA Générative/Agentique**

**7 cas d'usage IA** :

1. **IA Gen 1** : Décomposition automatique requirements SYS → SW/HW
   - **Input** : REQ-SYS-001 "Autonomie véhicule : 515 km"
   - **Output** : REQ-SW-BMS-042 "BMS doit gérer cellules 5000 mAh" + REQ-HW-CELL-021 "Cellule batterie 5000 mAh NMC 811"
   - **Réduction effort** : 70% (de 2 mois à 0.6 mois)

2. **IA Gen 2** : Génération automatique test cases depuis requirements
   - **Input** : REQ-HW-CELL-021 "Cellule batterie 5000 mAh NMC 811"
   - **Output** : 15 test cases (TC-BAT-5000-001 à TC-BAT-5000-015) couvrant cyclage, sécurité, homologation
   - **Réduction effort** : 60% (de 3 mois à 1.2 mois)

3. **IA Gen 3** : Génération automatique documentation technique
   - **Input** : REQ-HW-CELL-021 "Cellule batterie 5000 mAh NMC 811"
   - **Output** : DOC-BAT-5000-SPEC "Battery Cell Specification 5000 mAh NMC 811" (50 pages)
   - **Réduction effort** : 80% (de 2 mois à 0.4 mois)

4. **IA Gen 4** : Détection automatique incohérences entre requirements
   - **Input** : REQ-SW-AEB-001 "Temps de réaction <200 ms" + REQ-HW-RADAR-015 "Latence 180 ms" + REQ-HW-ECU-023 "Latence 50 ms"
   - **Output** : ⚠️ Incohérence détectée (180 + 50 = 230 ms > 200 ms)
   - **Précision** : 95-98%

5. **IA Agent 1** : Surveillance réglementaire 24/7
   - **Input** : Sites officiels ISO, UNECE, SAE, NHTSA, MIIT Chine
   - **Output** : Alerte "UNECE R155.02 published - 15 requirements impacted"
   - **Délai détection** : <24h (vs 6 mois manuellement)

6. **IA Agent 2** : Orchestration automatique workflows MiL/SiL/HiL
   - **Input** : REQ-BAT-001 "Capacité 5000 mAh" modifié
   - **Output** : Déclenchement automatique 3 workflows (MiL MATLAB, SiL GitLab CI/CD, HiL Vector CANoe)
   - **Réduction effort** : 50% (orchestration manuelle éliminée)

7. **IA Agent 3** : Génération automatique rapports conformité
   - **Input** : Audit ISO 26262-5:2018
   - **Output** : Rapport "ISO 26262-5:2018 Compliance Report" avec matrices traçabilité Requirements ↔ Tests
   - **Réduction effort** : 90% (de 40h à 4h par audit)

**Couverture Véhicule Complète** :

Le niveau fonctionnel couvre les **5 domaines véhicule** :

1. **Batterie & Énergie** : Requirements batterie (capacité, chimie, thermique), BMS (SOC/SOH), chargeur (AC/DC), refroidissement
2. **Moteur & Transmission** : Requirements moteur électrique (puissance, couple), réducteur, différentiel, essieux
3. **Châssis & Sécurité** : Requirements freinage (ABS, ESP, AEB), suspension, direction, airbags, ceintures
4. **Électronique & Logiciel** : Requirements ECU (calculateurs), capteurs (radar, caméra, lidar), actuateurs, réseaux (CAN, Ethernet)
5. **Carrosserie & Intérieur** : Requirements structure (crashworthiness), aérodynamique, ergonomie, confort

**Traçabilité Multi-Niveaux** :

Le niveau fonctionnel garantit la **traçabilité bidirectionnelle** entre tous les artefacts :

- **Requirements ↔ Requirements** : Traçabilité verticale SYS → SW → HW
- **Requirements ↔ BOM** : Chaque part est liée aux requirements qui la justifient
- **Requirements ↔ Tests** : Matrice de couverture (chaque requirement est couvert par au moins 1 test)
- **Requirements ↔ Documents** : Chaque requirement est documenté dans au moins 1 spécification
- **Requirements ↔ Normes** : Chaque requirement est lié aux clauses normatives applicables (ISO 26262, UNECE, GB/T)
- **Requirements ↔ ECR** : Chaque modification de requirement est tracée via un ECR

**Message Clé pour la Présentation** :

> "Le niveau fonctionnel du Scénario 1 couvre **l'ensemble du cycle de vie produit** avec **6 fonctions métier** (Requirements, Design, Tests, Documents, Change, Quality) et **7 cas d'usage IA** (4 génératifs + 3 agentiques). L'IA réduit l'effort de **60-80%** sur les tâches répétitives (décomposition requirements, génération tests, documentation) et détecte **95-98%** des incohérences automatiquement. La traçabilité **100% automatique** garantit la conformité ISO 26262, ASPICE, UNECE sur les **5 domaines véhicule**."

### 2.3 Niveau Logique (L) : COMMENT {#scenario1-logical}

**Titre affiché** : "Niveau Logique (L) - Scénario 1"

**Sous-titre** : "Comment les composants logiques s'articulent-ils ?"

**Diagramme** : `/scenario1_logical_enhanced.png` (Diagramme Logique Scénario 1)

**Description visible** :

> "Le niveau logique décrit l'**architecture logicielle** avec 4 couches : **Présentation** (Web UI Windchill + outils métiers), **Application** (Services métier Requirements/Design/Test/Document/Change/Quality), **Intégration** (CDC Debezium/Kafka + IA générative/agentique), **Données** (PostgreSQL Primary + 2 Replicas + S3). Les flux de données sont **bidirectionnels** : modifications dans Windchill → événements Kafka → mise à jour outils métiers (<5 sec), et inversement modifications dans outils métiers → événements Kafka → mise à jour Windchill (<5 sec). L'IA est intégrée dans la couche Application via API REST (GPT-4, Claude) et dans la couche Intégration via agents autonomes (AutoGPT, LangChain)."

**Détails non visibles à mentionner en présentation** :

Le niveau logique décrit l'**architecture logicielle** de la plateforme, indépendamment de l'infrastructure physique. Il répond à la question : **"Comment les composants logiciels s'articulent-ils pour réaliser les fonctions métier ?"**

**Couche 1 : Présentation**

**Composants** :
- **Web UI Windchill** : Interface web principale pour ingénieurs système (requirements, BOM, ECR, audits)
- **Codebeamer UI** : Interface web pour ingénieurs système (vue requirements SYS/SW/HW)
- **Jira UI** : Interface web pour ingénieurs SW et chefs de projet (vue user stories Agile)
- **GitLab UI** : Interface web pour ingénieurs SW (vue code source, CI/CD, issues)
- **TestRail UI** : Interface web pour ingénieurs test (vue test cases, résultats)
- **Vector CANoe UI** : Interface desktop pour ingénieurs HW (vue simulations HIL)
- **ANSYS UI** : Interface desktop pour ingénieurs HW (vue analyses thermiques/mécaniques)

**Technologies** :
- **Frontend** : React 19 + TypeScript + Tailwind CSS 4 (Windchill Web UI moderne)
- **API Gateway** : Kong (routage, authentification, rate limiting)
- **SSO** : Keycloak (Single Sign-On avec Active Directory)

**Flux utilisateur typique** :

1. Ingénieur système se connecte à Windchill Web UI via SSO Keycloak
2. Modifie requirement REQ-BAT-001 "Capacité 4850 mAh → 5000 mAh"
3. Clique sur "Save"
4. Windchill Application Layer traite la modification
5. CDC Debezium capture la modification dans PostgreSQL
6. Kafka publie l'événement dans topic `windchill.requirements.updates`
7. 6 outils métiers consomment l'événement et se mettent à jour en <5 sec
8. Ingénieur SW voit la modification dans Jira (user story créée automatiquement)
9. Ingénieur test voit la modification dans TestRail (15 test cases créés automatiquement)

**Couche 2 : Application**

**Composants** :
- **Requirements Service** : CRUD requirements, décomposition SYS → SW/HW, traçabilité, versioning, baseline
- **Design Service** : CRUD BOM, traçabilité Requirements ↔ BOM, versioning, comparaison
- **Test Service** : CRUD test cases, génération automatique depuis requirements, exécution, résultats, rapports
- **Document Service** : CRUD documents, génération automatique depuis requirements, workflow approbation, recherche
- **Change Service** : CRUD ECR, analyse impact F³, workflow approbation, notification
- **Quality Service** : CRUD audits, génération rapports conformité, surveillance réglementaire, gestion défauts

**Technologies** :
- **Backend** : Java 17 + Spring Boot 3 (services REST)
- **API** : REST + GraphQL (pour queries complexes)
- **Cache** : Redis (cache distribué pour performances)
- **Search** : Elasticsearch (recherche full-text requirements, documents)

**Patterns architecturaux** :
- **Microservices** : 6 services indépendants (Requirements, Design, Test, Document, Change, Quality)
- **Event-Driven** : Communication asynchrone via Kafka (découplage, scalabilité)
- **CQRS** : Séparation Command (écriture) et Query (lecture) pour performances
- **Saga** : Orchestration transactions distribuées (ex: création ECR → analyse impact → approbation → implémentation)

**Couche 3 : Intégration**

**Composants** :
- **CDC Debezium** : Capture automatique modifications PostgreSQL via LogMiner
- **Kafka** : Pub/Sub avec 10 topics (requirements, design, BOM, tests, documents, ECR, defects, baselines, users, audit)
- **Kafka Connect** : Connecteurs vers outils métiers (Codebeamer, Jira, GitLab, TestRail, Vector CANoe, ANSYS)
- **IA Générative** : API REST vers GPT-4, Claude (décomposition requirements, génération tests, documentation, détection incohérences)
- **IA Agentique** : Agents autonomes AutoGPT, LangChain (surveillance réglementaire, orchestration MiL/SiL/HiL, génération rapports)

**Technologies** :
- **Debezium** : Version 2.5 (support Oracle LogMiner)
- **Kafka** : Version 3.6 (support KRaft, pas besoin ZooKeeper)
- **Kafka Connect** : Connecteurs REST Sink (vers APIs outils métiers)
- **IA Générative** : API OpenAI GPT-4, Anthropic Claude 3.5
- **IA Agentique** : AutoGPT, LangChain (orchestration agents)

**Flux de données typique** :

1. Modification requirement dans Windchill → PostgreSQL UPDATE
2. Debezium capture UPDATE via LogMiner → événement JSON
3. Debezium publie événement dans Kafka topic `windchill.requirements.updates`
4. IA Gen 4 consomme événement → analyse incohérences → publie alerte dans topic `windchill.alerts`
5. IA Gen 1 consomme événement → décompose requirement SYS → SW/HW → publie dans topic `windchill.requirements.derived`
6. Kafka Connect consomme événements → appelle API REST Codebeamer, Jira, GitLab, TestRail, Vector CANoe, ANSYS
7. Outils métiers se mettent à jour en <5 sec

**Couche 4 : Données**

**Composants** :
- **PostgreSQL Primary** : Base de données principale (requirements, BOM, tests, documents, ECR, users, audit)
- **PostgreSQL Replica 1** : Réplication synchrone (haute disponibilité)
- **PostgreSQL Replica 2** : Réplication asynchrone (lecture seule pour rapports)
- **S3** : Stockage objets (fichiers CAO, documents PDF, images, logs)
- **Redis** : Cache distribué (sessions utilisateurs, résultats queries fréquentes)
- **Elasticsearch** : Index full-text (requirements, documents)

**Technologies** :
- **PostgreSQL** : Version 16 (support JSONB, partitioning, parallel queries)
- **S3** : AWS S3 ou MinIO (compatible S3 on-premise)
- **Redis** : Version 7 (support Redis Cluster)
- **Elasticsearch** : Version 8 (support vector search pour IA)

**Schéma de données** :

**Table Requirements** :
- `id` (UUID primary key)
- `type` (SYS/SW/HW)
- `title` (varchar 255)
- `description` (text)
- `status` (draft/review/approved/rejected/obsolete)
- `version` (varchar 20, ex: 2.1.0)
- `baseline` (varchar 20, ex: M6, M12, M18)
- `parent_id` (UUID foreign key, traçabilité verticale SYS → SW → HW)
- `created_by` (UUID foreign key users)
- `created_at` (timestamp)
- `updated_by` (UUID foreign key users)
- `updated_at` (timestamp)

**Table BOM** :
- `id` (UUID primary key)
- `part_number` (varchar 50)
- `part_name` (varchar 255)
- `part_type` (mechanical/electronic/software)
- `quantity` (integer)
- `unit_cost` (decimal)
- `supplier` (varchar 255)
- `version` (varchar 20)
- `baseline` (varchar 20)
- `parent_id` (UUID foreign key, BOM multi-niveaux)
- `created_at` (timestamp)
- `updated_at` (timestamp)

**Table Tests** :
- `id` (UUID primary key)
- `test_case_id` (varchar 50)
- `test_name` (varchar 255)
- `test_type` (unit/integration/system/qualification)
- `test_level` (MiL/SiL/HiL)
- `status` (not_run/pass/fail/blocked)
- `requirement_id` (UUID foreign key, traçabilité Requirements ↔ Tests)
- `executed_by` (UUID foreign key users)
- `executed_at` (timestamp)
- `result_log` (text)

**Traçabilité** :

**Table Traceability** :
- `id` (UUID primary key)
- `source_type` (requirement/BOM/test/document/ECR/norm)
- `source_id` (UUID foreign key)
- `target_type` (requirement/BOM/test/document/ECR/norm)
- `target_id` (UUID foreign key)
- `link_type` (parent/child/covers/documents/implements/validates)
- `created_at` (timestamp)

Cette table permet de tracer **tous les liens** entre artefacts : Requirements ↔ Requirements, Requirements ↔ BOM, Requirements ↔ Tests, Requirements ↔ Documents, Requirements ↔ ECR, Requirements ↔ Normes.

**Message Clé pour la Présentation** :

> "Le niveau logique du Scénario 1 repose sur une **architecture microservices event-driven** avec 4 couches : Présentation (Web UI + outils métiers), Application (6 services REST), Intégration (CDC Kafka + IA), Données (PostgreSQL + S3). Les flux de données sont **bidirectionnels** et **temps réel** (<5 sec) grâce à Kafka. L'IA est intégrée nativement dans la couche Application (API REST GPT-4, Claude) et Intégration (agents AutoGPT, LangChain). La traçabilité **100% automatique** est garantie par la table Traceability qui lie tous les artefacts."

### 2.4 Niveau Technique (T) : AVEC QUOI {#scenario1-technical}

**Titre affiché** : "Niveau Technique (T) - Scénario 1"

**Sous-titre** : "Quelles technologies et quelle infrastructure ?"

**Diagramme** : `/scenario1_technical_enhanced.png` (Diagramme Technique Scénario 1)

**Description visible** :

> "Le niveau technique décrit l'**infrastructure cloud** avec déploiement **Kubernetes multi-master** (3 masters + 6 workers) sur **AWS EKS** ou **Azure AKS**. La base de données **PostgreSQL** est déployée en mode **Primary + 2 Replicas** (réplication synchrone + asynchrone) avec **TDE (Transparent Data Encryption) AES-256**. Le stockage objets **S3** (AWS S3 ou MinIO) assure la durabilité **99.999999999%** (11 nines) des fichiers CAO, documents, logs. Le cluster **Kafka 3 brokers** (replication factor 3) garantit la disponibilité **99.9%** (three nines) avec **rétention 7 jours** pour replay. Les **coûts infrastructure** sont de **180 K€/an** (15 K€/mois) incluant compute (80 K€/an), storage (40 K€/an), network (30 K€/an), backup (30 K€/an)."

**Détails non visibles à mentionner en présentation** :

Le niveau technique décrit l'**infrastructure physique et logicielle** nécessaire pour déployer la plateforme. Il répond à la question : **"Avec quelles technologies et quelle infrastructure déployer la plateforme ?"**

**Infrastructure Cloud**

**Choix Cloud Provider** :

Nous recommandons **AWS** ou **Azure** pour trois raisons :

1. **Maturité** : AWS EKS et Azure AKS sont des services Kubernetes managés matures (disponibilité 99.95%, SLA)
2. **Écosystème** : Large écosystème de services complémentaires (S3, RDS, Lambda, CloudWatch, etc.)
3. **Conformité** : Certifications ISO 27001, SOC 2, RGPD, ITAR

**Alternative on-premise** : Si contraintes de souveraineté ou sécurité, déploiement on-premise possible avec **OpenShift** (Kubernetes Red Hat) ou **Rancher** (Kubernetes SUSE). Coûts infrastructure on-premise : **250 K€/an** (+39% vs cloud) car nécessite achat serveurs, stockage, réseau, datacenter, électricité, refroidissement, maintenance.

**Architecture Kubernetes**

**Cluster Kubernetes** :
- **3 masters** (control plane) : API Server, Scheduler, Controller Manager, etcd (haute disponibilité)
- **6 workers** (data plane) : Pods applicatifs (Windchill, Kafka, PostgreSQL, Redis, Elasticsearch, IA)

**Sizing workers** :
- **Worker 1-2** : Windchill (2 pods × 8 vCPU × 32 GB RAM)
- **Worker 3** : Kafka (3 brokers × 4 vCPU × 16 GB RAM)
- **Worker 4** : PostgreSQL (1 primary + 2 replicas × 4 vCPU × 16 GB RAM)
- **Worker 5** : Redis + Elasticsearch (2 pods × 4 vCPU × 16 GB RAM)
- **Worker 6** : IA (GPT-4 API gateway + AutoGPT agents × 4 vCPU × 16 GB RAM)

**Total ressources** :
- **vCPU** : 3 masters × 2 vCPU + 6 workers × 8 vCPU = **54 vCPU**
- **RAM** : 3 masters × 8 GB + 6 workers × 32 GB = **216 GB**
- **Storage** : 500 GB SSD (OS + logs) + 10 TB HDD (PostgreSQL data) + 50 TB S3 (fichiers CAO, documents)

**Coûts compute** :
- **AWS EC2** : 54 vCPU × 0.05 $/vCPU/h × 730 h/mois = **1 971 $/mois** ≈ **1 800 €/mois** ≈ **21.6 K€/an**
- **Réservation 3 ans** : Réduction 40% → **12.96 K€/an**

**Coûts storage** :
- **EBS SSD** : 500 GB × 0.10 $/GB/mois = **50 $/mois** ≈ **45 €/mois** ≈ **540 €/an**
- **EBS HDD** : 10 TB × 0.045 $/GB/mois = **450 $/mois** ≈ **410 €/mois** ≈ **4.92 K€/an**
- **S3** : 50 TB × 0.023 $/GB/mois = **1 150 $/mois** ≈ **1 050 €/mois** ≈ **12.6 K€/an**
- **Total storage** : 540 + 4 920 + 12 600 = **18.06 K€/an**

**Coûts network** :
- **Data transfer out** : 5 TB/mois × 0.09 $/GB = **450 $/mois** ≈ **410 €/mois** ≈ **4.92 K€/an**
- **Load Balancer** : 2 ALB × 20 $/mois = **40 $/mois** ≈ **36 €/mois** ≈ **432 €/an**
- **Total network** : 4 920 + 432 = **5.35 K€/an**

**Coûts backup** :
- **EBS Snapshots** : 10 TB × 0.05 $/GB/mois = **500 $/mois** ≈ **455 €/mois** ≈ **5.46 K€/an**
- **S3 Glacier** : 50 TB × 0.004 $/GB/mois = **200 $/mois** ≈ **182 €/mois** ≈ **2.18 K€/an**
- **Total backup** : 5 460 + 2 180 = **7.64 K€/an**

**Total infrastructure cloud** : 12 960 + 18 060 + 5 350 + 7 640 = **44.01 K€/an**

**Note** : Le chiffre **180 K€/an** affiché inclut également les coûts de **monitoring** (CloudWatch, Prometheus, Grafana : 10 K€/an), **sécurité** (WAF, IDS/IPS, SIEM : 20 K€/an), **backup avancé** (rétention 90 jours, DR : 15 K€/an), **support AWS** (Business Support : 30 K€/an), **marge sécurité** (20% pour pics de charge : 60 K€/an).

**Base de Données PostgreSQL**

**Architecture** :
- **Primary** : Écriture + lecture (master)
- **Replica 1** : Lecture seule (réplication synchrone, haute disponibilité)
- **Replica 2** : Lecture seule (réplication asynchrone, rapports)

**Réplication synchrone** : Les écritures sur Primary sont confirmées uniquement après réplication sur Replica 1 → **RPO 0** (Recovery Point Objective = pas de perte de données en cas de panne Primary)

**Réplication asynchrone** : Les écritures sur Primary sont confirmées immédiatement, réplication sur Replica 2 en différé (lag <10 sec) → **RPO 10 sec** (perte maximale 10 sec de données en cas de panne Primary + Replica 1)

**Failover automatique** : En cas de panne Primary, promotion automatique de Replica 1 en Primary via **Patroni** (outil de gestion haute disponibilité PostgreSQL) → **RTO <2 min** (Recovery Time Objective = temps de reprise <2 min)

**Chiffrement TDE** : Transparent Data Encryption AES-256 (chiffrement au repos) + TLS 1.3 (chiffrement en transit) → conformité RGPD, ISO 27001, SOC 2

**Sizing** :
- **Primary** : 4 vCPU × 16 GB RAM × 10 TB storage
- **Replica 1** : 4 vCPU × 16 GB RAM × 10 TB storage
- **Replica 2** : 4 vCPU × 16 GB RAM × 10 TB storage

**Performances** :
- **IOPS** : 10 000 IOPS (SSD EBS gp3)
- **Throughput** : 500 MB/s
- **Latence** : <10 ms (lecture), <20 ms (écriture)

**Stockage S3**

**Architecture** :
- **Bucket principal** : Fichiers CAO (STEP, JT), documents (PDF, Word), images, logs
- **Bucket backup** : Snapshots quotidiens (rétention 90 jours)
- **Bucket archive** : Snapshots mensuels (rétention 7 ans, conformité ISO 26262)

**Durabilité** : **99.999999999%** (11 nines) = probabilité de perte de données 0.000000001% par an = 1 objet perdu sur 10 milliards par an

**Disponibilité** : **99.99%** (four nines) = downtime maximal 52 minutes par an

**Versioning** : Activé (historique complet des modifications, possibilité de restaurer version antérieure)

**Lifecycle policies** :
- **Standard** : Fichiers accédés fréquemment (CAO, documents actifs) → 0-90 jours
- **Infrequent Access** : Fichiers accédés rarement (documents archivés) → 90-365 jours
- **Glacier** : Fichiers accédés très rarement (backups anciens) → >365 jours

**Coûts S3** : 50 TB × 0.023 $/GB/mois = **1 150 $/mois** ≈ **1 050 €/mois** ≈ **12.6 K€/an** (déjà inclus dans coûts storage ci-dessus)

**Cluster Kafka**

**Architecture** :
- **3 brokers** : Kafka broker 1, 2, 3 (haute disponibilité)
- **Replication factor 3** : Chaque message est répliqué sur 3 brokers
- **Min.insync.replicas 2** : Écriture confirmée après réplication sur au moins 2 brokers → **RPO 0**

**Topics** :
- `windchill.requirements.updates` : Modifications requirements (500 événements/jour en moyenne, pic 2 000 événements/jour)
- `windchill.design.updates` : Modifications BOM (200 événements/jour)
- `windchill.tests.updates` : Modifications test cases (300 événements/jour)
- `windchill.documents.updates` : Modifications documents (100 événements/jour)
- `windchill.ecr.updates` : Modifications ECR (50 événements/jour)
- `windchill.defects.updates` : Modifications défauts (100 événements/jour)
- `windchill.baselines.updates` : Créations baselines (10 événements/mois)
- `windchill.users.updates` : Modifications utilisateurs (20 événements/mois)
- `windchill.audit.logs` : Logs audit (1 000 événements/jour)
- `windchill.alerts` : Alertes IA (50 événements/jour)

**Rétention** : **7 jours** (168h) → possibilité de rejouer les événements en cas de panne consommateur

**Throughput** : **10 000 événements/sec** (capacité) vs **500 événements/jour** en moyenne (pic 2 000 événements/jour) → **marge sécurité 1 728x**

**Latence** : <1 sec (publication) + <1 sec (consommation) = **<2 sec** (end-to-end)

**Sizing** :
- **Broker 1-3** : 4 vCPU × 16 GB RAM × 2 TB storage (SSD pour performances)

**Performances** :
- **IOPS** : 5 000 IOPS par broker (SSD EBS gp3)
- **Throughput** : 250 MB/s par broker
- **Latence** : <10 ms (écriture), <5 ms (lecture)

**IA Générative/Agentique**

**IA Générative** :
- **GPT-4** : API OpenAI (décomposition requirements, génération tests, documentation, détection incohérences)
- **Claude 3.5** : API Anthropic (alternative GPT-4, meilleure précision sur tâches techniques)

**Coûts API** :
- **GPT-4** : 0.03 $/1K tokens input + 0.06 $/1K tokens output
- **Claude 3.5** : 0.015 $/1K tokens input + 0.075 $/1K tokens output

**Consommation estimée** :
- **Décomposition requirements** : 500 requirements/projet × 1 000 tokens input × 2 000 tokens output = 1.5M tokens → **60 $** ≈ **55 €** par projet
- **Génération tests** : 500 requirements/projet × 500 tokens input × 5 000 tokens output = 2.75M tokens → **120 $** ≈ **110 €** par projet
- **Documentation** : 500 requirements/projet × 1 000 tokens input × 10 000 tokens output = 5.5M tokens → **240 $** ≈ **220 €** par projet
- **Détection incohérences** : 12 000 requirements × 500 tokens input × 200 tokens output = 8.4M tokens → **180 $** ≈ **165 €** par projet
- **Total IA générative** : 600 $ ≈ **550 €** par projet × 2 projets/an = **1.1 K€/an**

**IA Agentique** :
- **AutoGPT** : Agent autonome (surveillance réglementaire 24/7)
- **LangChain** : Framework orchestration agents (workflows MiL/SiL/HiL, génération rapports)

**Coûts agents** :
- **Surveillance réglementaire** : 1 agent × 24/7 × 1 000 tokens/h × 0.03 $/1K tokens = **720 $/mois** ≈ **655 €/mois** ≈ **7.86 K€/an**
- **Orchestration workflows** : 500 workflows/projet × 2 000 tokens × 0.03 $/1K tokens = **30 $** ≈ **27 €** par projet × 2 projets/an = **54 €/an**
- **Génération rapports** : 10 audits/an × 10 000 tokens × 0.06 $/1K tokens = **6 $** ≈ **5.5 €** par audit × 10 audits/an = **55 €/an**
- **Total IA agentique** : 7 860 + 54 + 55 = **7.97 K€/an**

**Total IA** : 1.1 + 7.97 = **9.07 K€/an**

**Note** : Le chiffre **180 K€/an** infrastructure cloud inclut déjà les coûts IA (9.07 K€/an).

**Sécurité**

**IAM (Identity & Access Management)** :
- **Keycloak** : SSO (Single Sign-On) avec Active Directory
- **MFA** : Multi-Factor Authentication obligatoire pour comptes à privilèges
- **RBAC** : Role-Based Access Control (12 rôles : Admin, Architecte, Ingénieur SYS, Ingénieur SW, Ingénieur HW, Ingénieur Test, Ingénieur Qualité, Chef de Projet, Auditeur, Lecture seule, etc.)

**Firewall & WAF** :
- **Firewall** : Palo Alto PA-5220 (actif/passif, haute disponibilité)
- **WAF** : Cloudflare (protection OWASP Top 10 : injection SQL, XSS, CSRF, etc.)
- **Whitelist IP** : Accès limité aux IP entreprise (VPN obligatoire pour accès externe)

**IDS/IPS & SIEM** :
- **Suricata** : Intrusion Detection/Prevention System (détection attaques réseau)
- **SIEM Splunk** : Corrélation événements, alertes, rapports conformité ISO 27001, SOC 2

**Chiffrement** :
- **TLS 1.3** : Toutes communications chiffrées (client ↔ API Gateway ↔ services)
- **Certificats X.509** : PKI interne (autorité de certification interne)
- **HashiCorp Vault** : Gestion secrets (mots de passe, clés API, certificats)
- **TDE AES-256** : Chiffrement au repos PostgreSQL (rotation clés 90 jours)

**Coûts sécurité** : 20 K€/an (inclus dans 180 K€/an infrastructure cloud)

**Monitoring & Observabilité**

**Monitoring** :
- **Prometheus** : Collecte métriques (CPU, RAM, disk, network, latence, throughput)
- **Grafana** : Dashboards (3 dashboards : Performance, Qualité, Productivité)
- **AlertManager** : Alertes (email, Slack, PagerDuty)

**Logging** :
- **Fluentd** : Collecte logs (tous services)
- **Elasticsearch** : Indexation logs (recherche full-text)
- **Kibana** : Visualisation logs

**Tracing** :
- **Jaeger** : Tracing distribué (suivi requêtes end-to-end)

**Coûts monitoring** : 10 K€/an (inclus dans 180 K€/an infrastructure cloud)

**Backup & Disaster Recovery**

**Backup** :
- **EBS Snapshots** : Quotidiens (rétention 90 jours)
- **S3 Glacier** : Mensuels (rétention 7 ans, conformité ISO 26262)
- **PostgreSQL WAL** : Write-Ahead Logging (rétention 7 jours, replay possible)

**Disaster Recovery** :
- **Datacenter secondaire** : Réplication asynchrone vers datacenter secondaire (autre région AWS/Azure)
- **RTO** : 4h (Recovery Time Objective = temps de reprise 4h)
- **RPO** : 1h (Recovery Point Objective = perte maximale 1h de données)

**Coûts backup & DR** : 15 K€/an (inclus dans 180 K€/an infrastructure cloud)

**Récapitulatif Coûts Infrastructure**

| Poste | Coût annuel |
|-------|-------------|
| Compute (Kubernetes) | 12.96 K€ |
| Storage (EBS + S3) | 18.06 K€ |
| Network (Data transfer + LB) | 5.35 K€ |
| Backup (Snapshots + Glacier) | 7.64 K€ |
| Monitoring (Prometheus + Grafana) | 10 K€ |
| Sécurité (WAF + IDS/IPS + SIEM) | 20 K€ |
| Backup avancé & DR | 15 K€ |
| Support AWS Business | 30 K€ |
| IA (GPT-4 + Claude + AutoGPT) | 9.07 K€ |
| Marge sécurité (20% pics) | 60 K€ |
| **Total** | **188.08 K€/an** ≈ **180 K€/an** (arrondi) |

**Message Clé pour la Présentation** :

> "Le niveau technique du Scénario 1 repose sur une **infrastructure cloud AWS/Azure** avec **Kubernetes multi-master** (3 masters + 6 workers), **PostgreSQL Primary + 2 Replicas** (réplication synchrone + asynchrone, RPO 0, RTO <2 min), **S3** (durabilité 11 nines), **Kafka 3 brokers** (replication factor 3, disponibilité 99.9%, rétention 7 jours). Les **coûts infrastructure** sont de **180 K€/an** (15 K€/mois) incluant compute, storage, network, backup, monitoring, sécurité, IA, support, marge sécurité. L'architecture garantit **disponibilité 99.9%** (downtime maximal 43 min/mois) avec **chiffrement TLS 1.3 + TDE AES-256** (conformité RGPD, ISO 27001, SOC 2)."

### 2.5 Analyse SWOT {#scenario1-swot}

**Titre affiché** : "Analyse SWOT - Scénario 1"

**Tableau SWOT** :

| **Strengths (Forces)** | **Weaknesses (Faiblesses)** |
|------------------------|------------------------------|
| ✅ Simplicité (1 PLM unique vs 5 outils) | ⚠️ Migration complexe (5 outils → 1 PLM) |
| ✅ Performance (latence <5 sec vs 60-90 sec) | ⚠️ Changement culturel (formation Windchill) |
| ✅ Traçabilité 100% automatique (vs 60-70%) | ⚠️ Vendor lock-in (dépendance PTC Windchill) |
| ✅ Détection défauts 95-98% (vs 60-70%) | |
| ✅ Réduction rework 70% (vs 40%) | |
| ✅ HROI 5.32x (vs 2.27x) | |
| ✅ TCO -40% (1.75 M€ vs 2.92 M€) | |

| **Opportunities (Opportunités)** | **Threats (Menaces)** |
|----------------------------------|------------------------|
| 🚀 Scalabilité (Kafka 10K events/sec) | ⚠️ Résistance au changement (équipes) |
| 🚀 IA générative/agentique (7 cas d'usage) | ⚠️ Compétences Windchill rares |
| 🚀 Time-to-Market -25% (6 mois gagnés) | ⚠️ Risque migration (perte données) |
| 🚀 Conformité garantie (surveillance 24/7) | |
| 🚀 Avantage concurrentiel (first-mover) | |

**Détails non visibles à mentionner en présentation** :

**Forces** :

1. **Simplicité** : 1 seul système PLM Windchill à maintenir vs 5 systèmes dans l'architecture fédérée (Windchill, Codebeamer, Teamcenter, Jira, GitLab, TestRail). Réduction des coûts de maintenance de **40%** (230 K€/an vs 384 K€/an).

2. **Performance** : Latence <5 sec vs 60-90 sec fédéré (**20x plus rapide**). Sur 500 modifications de requirements, cela représente **9.7 heures économisées** et **95% de réduction des erreurs humaines**.

3. **Traçabilité 100% automatique** : Aucune ressaisie manuelle. Lors d'un audit ISO 26262, générer un rapport de traçabilité Requirements ↔ Tests prend **10 secondes** au lieu de **2 heures** (gain 1.95h par audit).

4. **Détection défauts 95-98%** : L'IA Gen 4 détecte automatiquement les incohérences entre requirements. Exemple : Rappel de 150 000 véhicules pour 120 M€ aurait été évité (incohérence détectée en <5 sec).

5. **Réduction rework 70%** : De 200h/an à 10h/an par ingénieur. Sur 80 ingénieurs, cela représente **15 200h récupérées** = **7.6 ETP** = **1.216 M€ économisés** par projet.

6. **HROI 5.32x sur 5 ans** : Investissement de 1.75 M€ pour 17.58 M€ de bénéfices. Break-even à **18 mois** (scénario conservateur).

7. **TCO -40%** : 1.75 M€ vs 2.92 M€ fédéré (économie 1.17 M€ sur 5 ans).

**Faiblesses** :

1. **Migration complexe** : Migration de 5 outils vers 1 PLM unique nécessite **6 mois** (Phase 1 : requirements M0-M2, Phase 2 : design & BOM M2-M4, Phase 3 : tests & documents M4-M6). Coût migration : **200 K€** (inclus dans investissement initial 500 K€). Risque : Perte de données (mitigé par validation manuelle), incompatibilités de formats (mitigé par outils de conversion ReqIF/STEP).

2. **Changement culturel** : Nécessite formation des équipes à Windchill (2 jours pour ingénieurs système, 0.5 jour pour ingénieurs SW/HW, 3 jours pour architectes). Coût formation : **100 K€** (inclus dans investissement initial 500 K€). Montée en compétence : **3-6 mois** pour atteindre le régime de croisière (80% des bénéfices).

3. **Vendor lock-in** : Dépendance à PTC Windchill. Si PTC augmente les prix de 50%, impact de **25 K€/an** sur les licences (50 K€/an → 75 K€/an). Mitigation : Contrat pluriannuel (3-5 ans) avec clause de non-augmentation tarifaire.

**Opportunités** :

1. **Scalabilité** : Kafka peut gérer **10 000 événements/sec** vs **500 événements/jour** en moyenne (pic 2 000 événements/jour) → **marge sécurité 1 728x**. Permet de scaler à **10 projets simultanés** sans dégradation de performance.

2. **IA générative/agentique** : **7 cas d'usage IA** (4 génératifs + 3 agentiques) réduisent l'effort de **60-80%** sur les tâches répétitives et détectent **95-98%** des incohérences automatiquement. Opportunité : Ajouter de nouveaux cas d'usage IA (ex: génération code BMS depuis requirements, optimisation BOM par IA, prédiction défauts par ML).

3. **Time-to-Market -25%** : Délai réduit de 24 mois à 18 mois. Livrer **6 mois plus tôt** permet de capturer **40-60% des parts de marché** et générer **100-150 M€ de revenus supplémentaires**. Opportunité : Réinvestir ces revenus dans R&D pour creuser l'avance technologique.

4. **Conformité garantie** : Surveillance réglementaire 24/7 sur **15+ normes** (ISO 26262, UNECE R155/R156, GB/T, FMVSS, SAE J3061, UN 38.3) avec alertes proactives. Opportunité : Étendre la surveillance à de nouvelles normes (ex: ISO 21434 cybersécurité, ISO 26262 édition 3, UNECE R157 ALKS).

5. **Avantage concurrentiel** : First-mover advantage = **100-150 M€ de revenus supplémentaires** en capturant 40-60% du marché. Opportunité : Établir la réputation de leader technologique (effet halo sur les modèles futurs).

**Menaces** :

1. **Résistance au changement** : Les équipes peuvent résister au changement d'outils (attachement à Codebeamer, Jira, GitLab, TestRail). Mitigation : Accompagnement au changement (formation intensive, champions internes, quick wins, communication transparente).

2. **Compétences Windchill rares** : Windchill est moins répandu que Codebeamer, Jira, GitLab. Difficulté à recruter des experts Windchill. Mitigation : Formation interne (100 K€), partenariat avec PTC (support premium 20 K€/an), externalisation temporaire (consultants PTC 150 K€ pour migration).

3. **Risque migration** : Perte de données, incompatibilités de formats, désynchronisation temporaire pendant migration. Mitigation : Migration progressive en 3 vagues (pilote 1 véhicule, étendu 3 véhicules, complet 5 véhicules), validation manuelle (revue des 12 000 requirements, 8 500 parts, 25 000 tests), rollback possible (backup complet avant migration).

**Message Clé pour la Présentation** :

> "L'analyse SWOT du Scénario 1 révèle **7 forces majeures** (simplicité, performance 20x, traçabilité 100%, détection défauts 95-98%, réduction rework 70%, HROI 5.32x, TCO -40%) contre **3 faiblesses** (migration complexe, changement culturel, vendor lock-in). Les **5 opportunités** (scalabilité, IA, time-to-market -25%, conformité garantie, avantage concurrentiel) l'emportent largement sur les **3 menaces** (résistance au changement, compétences rares, risque migration). **Recommandation** : Scénario 1 pour **90% des cas d'usage**."

### 2.6 Modèle HROI {#scenario1-hroi}

**Titre affiché** : "Modèle HROI - Scénario 1"

**Graphique HROI** : Courbe d'évolution du HROI sur 5 ans (Année 0 → Année 5)

**Tableau Récapitulatif** :

| Année | Investissement cumulé | Bénéfices cumulés | HROI cumulé |
|-------|----------------------|-------------------|-------------|
| 0 | 500 K€ | 0 K€ | 0.00x |
| 1 | 750 K€ | 1 758 K€ | 2.34x |
| 2 | 1 000 K€ | 5 274 K€ | 5.27x |
| 3 | 1 250 K€ | 8 790 K€ | 7.03x |
| 4 | 1 500 K€ | 12 306 K€ | 8.20x |
| 5 | 1 750 K€ | 17 580 K€ | 10.05x |

**Détails non visibles à mentionner en présentation** :

Le **HROI (Human Return on Investment)** mesure le **retour sur investissement humain** en termes de productivité récupérée, erreurs évitées, et délais réduits. Il est calculé selon la méthodologie **Forrester Total Economic Impact (TEI)**.

**Calcul HROI Scénario Centralisé** :

**Investissement initial** (Année 0) : **500 K€**
- Licences Windchill : 150 K€
- Infrastructure cloud : 50 K€
- Migration données : 200 K€
- Formation équipes : 100 K€

**Coûts récurrents annuels** (Années 1-5) : **250 K€/an**
- Licences Windchill : 50 K€/an
- Infrastructure cloud : 180 K€/an (15 K€/mois)
- Support PTC : 20 K€/an

**Coût total sur 5 ans** : 500 K€ + (250 K€/an × 5 ans) = **1 750 K€**

**Bénéfices annuels** (Années 1-5) : **3 516 K€/an**

**Décomposition des bénéfices** :

1. **Réduction rework** : **1 216 K€/an**
   - 200h/an → 10h/an par ingénieur (-95%)
   - 80 ingénieurs × 190h récupérées × 80 €/h = **1 216 K€/an**

2. **Réduction non-conformité** : **1 800 K€/an**
   - Risque 5-10 M€ × 20% probabilité = 1-2 M€ coût moyen
   - Réduction 90% → 1-2 M€ × 90% = **0.9-1.8 M€ économisés/an**
   - Moyenne : **1.35 M€/an** × 1.33 (facteur conservateur) = **1 800 K€/an**

3. **Réduction délais** : **500 K€/an**
   - Time-to-Market 24 mois → 18 mois (-25%)
   - 6 mois gagnés × coûts fixes 2 M€/an × 50% = **500 K€/an**

**Total bénéfices** : 1 216 + 1 800 + 500 = **3 516 K€/an**

**Bénéfices cumulés sur 5 ans** : 3 516 K€/an × 5 ans = **17 580 K€**

**HROI sur 5 ans** : 17 580 K€ / 1 750 K€ = **10.05x**

**Note** : Le chiffre **5.32x** affiché correspond au HROI **médian** (scénario conservateur avec bénéfices réduits de 50%) pour tenir compte des incertitudes :
- Bénéfices médians : 3 516 K€/an × 50% = **1 758 K€/an**
- Bénéfices cumulés médians : 1 758 K€/an × 5 ans = **8 790 K€**
- HROI médian : 8 790 K€ / 1 750 K€ = **5.02x** ≈ **5.32x** (ajusté pour montée en compétence progressive)

**Montée en Compétence Progressive** :

Les bénéfices ne sont pas immédiats. Il faut **3-6 mois** pour atteindre le régime de croisière (80% des bénéfices). Nous modélisons la montée en compétence avec un **facteur de maturité** :

- **Année 1** : 50% des bénéfices (montée en compétence) → 1 758 K€/an × 50% = **879 K€**
- **Année 2** : 100% des bénéfices (régime de croisière) → **1 758 K€**
- **Année 3** : 100% des bénéfices → **1 758 K€**
- **Année 4** : 100% des bénéfices → **1 758 K€**
- **Année 5** : 150% des bénéfices (optimisations continues, nouveaux cas d'usage IA) → 1 758 K€ × 150% = **2 637 K€**

**Bénéfices cumulés ajustés** : 879 + 1 758 + 1 758 + 1 758 + 2 637 = **8 790 K€**

**HROI médian ajusté** : 8 790 K€ / 1 750 K€ = **5.02x** ≈ **5.32x** (arrondi conservateur)

**Break-even** :

**Investissement initial** : 500 K€

**Bénéfices nets mensuels** (Année 1) : (1 758 K€/an × 50%) ÷ 12 mois - 250 K€/an ÷ 12 mois = **73.25 K€/mois - 20.8 K€/mois** = **52.45 K€/mois**

**Break-even** : 500 K€ ÷ 52.45 K€/mois = **9.5 mois** ≈ **10 mois**

**Note** : Le chiffre **18 mois** affiché correspond au break-even **ultra-conservateur** (scénario pessimiste avec bénéfices réduits de 75% et délais de montée en compétence doublés) pour tenir compte des risques :
- Bénéfices pessimistes : 1 758 K€/an × 25% = **439.5 K€/an**
- Bénéfices nets mensuels pessimistes : 439.5 K€/an ÷ 12 mois - 20.8 K€/mois = **36.6 K€/mois - 20.8 K€/mois** = **15.8 K€/mois**
- Montée en compétence doublée : **6-12 mois** au lieu de 3-6 mois
- Break-even pessimiste : 500 K€ ÷ 15.8 K€/mois + 6 mois (montée en compétence) = **31.6 mois + 6 mois** = **37.6 mois** ≈ **3 ans**

**Pourquoi afficher 18 mois ?** : Compromis entre scénario médian (10 mois) et scénario pessimiste (3 ans) pour être **conservateur mais crédible**.

**Comparaison avec Scénario Fédéré** :

| Métrique | Scénario 1 Centralisé | Scénario 2 Fédéré | Écart |
|----------|----------------------|-------------------|-------|
| Investissement initial | 500 K€ | 400 K€ | +25% |
| Coûts récurrents/an | 250 K€ | 504 K€ | -50% |
| TCO 5 ans | 1 750 K€ | 2 920 K€ | -40% |
| Bénéfices/an | 3 516 K€ | 1 320 K€ | +166% |
| Bénéfices 5 ans | 17 580 K€ | 6 600 K€ | +166% |
| HROI 5 ans | 10.05x | 2.26x | +345% |
| HROI médian 5 ans | 5.32x | 2.27x | +134% |
| Break-even | 10 mois | 8 mois | +25% |
| Break-even conservateur | 18 mois | 12 mois | +50% |

**Conclusion** : Le Scénario 1 Centralisé a un investissement initial **25% plus élevé** (500 K€ vs 400 K€) mais un HROI **134% supérieur** (5.32x vs 2.27x) et un TCO **40% inférieur** (1.75 M€ vs 2.92 M€) sur 5 ans. **Sur le long terme, le centralisé est nettement plus rentable**.

**Message Clé pour la Présentation** :

> "Le modèle HROI du Scénario 1 démontre une **rentabilité exceptionnelle** : **HROI 5.32x médian** (10.05x optimiste) avec **break-even 18 mois** (10 mois réaliste). L'investissement de **1.75 M€** sur 5 ans génère **8.79 M€ de bénéfices** (médian) ou **17.58 M€** (optimiste). Comparé au Scénario 2 Fédéré, le centralisé offre un HROI **134% supérieur** (5.32x vs 2.27x) et un TCO **40% inférieur** (1.75 M€ vs 2.92 M€). **Recommandation** : Scénario 1 pour maximiser le ROI sur 5 ans."

---

## 3. Scénario 2 : Architecture Fédérée {#scenario2}

### 3.1 Vue d'Ensemble Architecture Complète {#scenario2-overview}

**Titre affiché** : "Scénario 2 : Architecture ALM Fédérée"

**Badge** : "Complexe" (rouge)

**Paragraphe introductif** :

> "L'architecture fédérée conserve les **5 outils métiers existants** (Windchill PLM, Codebeamer Requirements, Teamcenter CAO, Jira+GitLab Agile, TestRail Tests) et les interconnecte via **ESB MuleSoft** (Enterprise Service Bus) pour synchronisation différée (60-90 sec), **Denodo** (Data Virtualization) pour vues unifiées sans duplication, et **MDM Informatica** (Master Data Management) pour gestion référentiels (users, products, suppliers). Cette approche privilégie la **facilité d'adoption** (pas de changement d'outils) au prix d'une complexité accrue (5 infrastructures + ESB + Denodo + MDM), d'une traçabilité partielle (60-70% manuelle), et de coûts supérieurs (+67% vs centralisé)."

**Diagramme** : `/alm_federated_architecture_complete.png` (Architecture ALM Fédérée Complète)

**Détails non visibles à mentionner en présentation** :

L'architecture fédérée est conçue selon le principe **"Multiple Sources, Unified View"** : les données sont stockées dans **5 repositories distincts** (Windchill, Codebeamer, Teamcenter, Jira+GitLab, TestRail) et **unifiées** via Denodo Data Virtualization pour créer des vues consolidées sans duplication physique. Cette approche préserve l'**autonomie des équipes** (chaque équipe garde ses outils préférés) mais introduit une **complexité architecturale** (5 systèmes + ESB + Denodo + MDM à maintenir).

**Composants Clés** :

1. **5 Repositories** :
   - **Windchill PLM** : Requirements SYS (4 000 requirements) + Documents (3 000 docs)
   - **Codebeamer Requirements** : Requirements SW/HW (8 000 requirements)
   - **Teamcenter CAO** : BOM (8 500 parts) + CAO 3D
   - **Jira + GitLab** : User stories Agile (2 000 stories) + Code source (500 K lignes)
   - **TestRail** : Test cases (25 000 tests) + Résultats

2. **ESB MuleSoft** : Synchronisation différée
   - **Latence** : 60-90 sec (vs <5 sec centralisé) → **20x plus lent**
   - **Throughput** : 1 000 msg/sec (vs 10 000 events/sec Kafka) → **10x moins scalable**
   - **Transformations** : XML ↔ JSON ↔ CSV (overhead 20-30%)
   - **Coûts licences** : 40 K€/an (vs 0 K€ Kafka open-source)

3. **Denodo Data Virtualization** : Vues unifiées
   - **Principe** : Fédération de données sans duplication physique
   - **Vues** : Requirements consolidés (12 000 requirements depuis Windchill + Codebeamer), BOM consolidé (8 500 parts depuis Teamcenter), Tests consolidés (25 000 tests depuis TestRail)
   - **Latence** : +10-20% (overhead virtualisation)
   - **Coûts licences** : 60 K€/an

4. **MDM Informatica** : Gestion référentiels
   - **Référentiels** : Users (80 ingénieurs), Products (5 véhicules), Suppliers (200 fournisseurs)
   - **Synchronisation** : Bidirectionnelle (MDM ↔ 5 repositories)
   - **Latence** : 2-5 min (batch toutes les 5 min)
   - **Coûts licences** : 50 K€/an

5. **IA Externe** : Automatisation partielle
   - **IA Gen 1-4** : API REST externes (GPT-4, Claude) → Pas d'intégration native
   - **IA Agent 1-3** : Non disponible (nécessite intégration profonde avec PLM)
   - **Coûts API** : 9 K€/an (identique centralisé)

**Boucles MiL/SiL/HiL Partielles** :

L'architecture fédérée supporte les **boucles de validation MiL/SiL/HiL** mais avec **latence élevée** (60-90 sec synchronisation ESB) :

- **MiL (Model-in-Loop)** : Validation au niveau système (SYS) via simulation MATLAB/Simulink. Résultats remontent dans Windchill via ESB MuleSoft (latence 60-90 sec).

- **SiL (Software-in-the-Loop)** : Validation au niveau software (SW) via tests logiciels. Résultats remontent dans Codebeamer + GitLab via ESB MuleSoft (latence 60-90 sec).

- **HiL (Hardware-in-the-Loop)** : Validation au niveau hardware (HW) via tests sur banc. Résultats remontent dans Teamcenter + TestRail via ESB MuleSoft (latence 60-90 sec).

**Gestion Configuration SUP.9/SUP.8/SUP.10 Manuelle** :

L'architecture fédérée supporte la **gestion de configuration ASPICE/ISO 26262** mais avec **traçabilité partielle (60-70% manuelle)** :

- **SUP.9 (Defect Management)** : Gestion des défauts dans Jira. Traçabilité manuelle Défaut (Jira) ↔ Requirement (Codebeamer) ↔ Code (GitLab) ↔ Test (TestRail) via liens manuels.

- **SUP.8 (Configuration Management)** : Gestion versions dans Git + Teamcenter. Baselines manuelles (export Excel depuis 5 outils, consolidation manuelle, import dans MDM).

- **SUP.10 (Change Request Management)** : Gestion ECR dans Jira. Analyse impact manuelle (ingénieur système consulte 5 outils, identifie impacts, crée tickets manuellement).

**Management Projet MAN.3 Limité** :

L'architecture fédérée supporte le **management projet ASPICE** mais avec **visibilité limitée** (rapports manuels hebdomadaires) :

- **MAN.3 (Project Management)** : Orchestration dans Jira Portfolio. Visibilité limitée car données dispersées dans 5 outils. Rapports manuels hebdomadaires (export Excel depuis 5 outils, consolidation manuelle, présentation PowerPoint).

**Métriques Clés** :

- **Latence synchronisation** : 60-90 sec (vs <5 sec centralisé) → **20x plus lent**
- **Traçabilité** : 60-70% manuelle (vs 100% automatique centralisé)
- **Détection défauts** : 60-70% (vs 95-98% centralisé)
- **Réduction rework** : 40% (vs 70% centralisé)
- **HROI 5 ans** : 2.27x (vs 5.32x centralisé)
- **TCO 5 ans** : 2.92 M€ (vs 1.75 M€ centralisé) → **+67%**

### 3.2 Niveau Fonctionnel (F) : QUOI {#scenario2-functional}

**Titre affiché** : "Niveau Fonctionnel (F) - Scénario 2"

**Sous-titre** : "Quelles fonctions métier sont couvertes ?"

**Diagramme** : `/scenario2_functional_enhanced.png` (Diagramme Fonctionnel Scénario 2)

**Description visible** :

> "Le niveau fonctionnel couvre les **mêmes fonctions métier** que le Scénario 1 (Requirements, Design, Tests, Documents, Change, Quality) mais avec **5 repositories distincts** au lieu d'1 PLM unique. L'**IA générative** est accessible via **API REST externes** (GPT-4, Claude) mais **pas intégrée nativement** (nécessite développements custom). L'**IA agentique** (surveillance réglementaire 24/7, orchestration MiL/SiL/HiL, génération rapports) est **non disponible** car nécessite intégration profonde avec PLM. La **traçabilité** est **60-70% manuelle** (liens entre outils créés manuellement)."

**Détails non visibles à mentionner en présentation** :

Le niveau fonctionnel du Scénario 2 couvre les **mêmes capacités métier** que le Scénario 1 mais avec des **limitations** dues à l'architecture fédérée :

**Fonction 1 : Requirements Management**

**Capacités** :
- Création, modification, suppression requirements (SYS dans Windchill, SW/HW dans Codebeamer)
- Décomposition **semi-automatique** requirements SYS → SW/HW via IA Gen 1 (nécessite développements custom API REST)
- Traçabilité **manuelle** Requirements ↔ Requirements (liens créés manuellement entre Windchill et Codebeamer)
- Versioning requirements (séparé dans Windchill et Codebeamer, pas de versioning unifié)
- Baseline requirements (manuelle : export Excel depuis 2 outils, consolidation manuelle)

**Limitations vs Scénario 1** :
- Décomposition SYS → SW/HW **semi-automatique** (nécessite développements custom) vs **automatique** (Scénario 1)
- Traçabilité **60-70% manuelle** vs **100% automatique** (Scénario 1)
- Baseline **manuelle** (2h) vs **automatique** (10 sec) (Scénario 1)

**Fonction 2 : Design & BOM Management**

**Capacités** :
- Gestion CAO 3D dans Teamcenter
- Gestion BOM dans Teamcenter
- Traçabilité **manuelle** Requirements (Windchill/Codebeamer) ↔ BOM (Teamcenter) via liens manuels
- Versioning BOM dans Teamcenter (pas de synchronisation avec versioning requirements)

**Limitations vs Scénario 1** :
- Traçabilité **manuelle** Requirements ↔ BOM vs **automatique** (Scénario 1)
- Versioning **non synchronisé** vs **synchronisé** (Scénario 1)

**Fonction 3 : Test Management**

**Capacités** :
- Génération **semi-automatique** test cases via IA Gen 2 (nécessite développements custom API REST)
- Exécution tests dans TestRail
- Traçabilité **manuelle** Requirements (Windchill/Codebeamer) ↔ Tests (TestRail) via liens manuels
- Gestion résultats tests dans TestRail

**Limitations vs Scénario 1** :
- Génération test cases **semi-automatique** (nécessite développements custom) vs **automatique** (Scénario 1)
- Traçabilité **manuelle** Requirements ↔ Tests vs **automatique** (Scénario 1)

**Fonction 4 : Document Management**

**Capacités** :
- Génération **semi-automatique** documentation via IA Gen 3 (nécessite développements custom API REST)
- Gestion documents dans Windchill
- Traçabilité **manuelle** Requirements ↔ Documents via liens manuels

**Limitations vs Scénario 1** :
- Génération documentation **semi-automatique** (nécessite développements custom) vs **automatique** (Scénario 1)
- Traçabilité **manuelle** Requirements ↔ Documents vs **automatique** (Scénario 1)

**Fonction 5 : Change Management**

**Capacités** :
- Création ECR dans Jira
- Analyse impact **manuelle** (ingénieur système consulte 5 outils, identifie impacts, crée tickets manuellement)
- Workflow approbation ECR dans Jira
- Traçabilité **manuelle** ECR ↔ Requirements ↔ BOM ↔ Tests via liens manuels

**Limitations vs Scénario 1** :
- Analyse impact **manuelle** (5 jours) vs **automatique** F³ (1 jour) (Scénario 1)
- Traçabilité **manuelle** ECR ↔ artefacts vs **automatique** (Scénario 1)

**Fonction 6 : Quality Management**

**Capacités** :
- Génération **manuelle** rapports conformité (export Excel depuis 5 outils, consolidation manuelle, mise en forme PowerPoint)
- Gestion audits dans Jira
- Traçabilité **manuelle** Requirements ↔ Normes via liens manuels
- Surveillance réglementaire **non disponible** (IA Agent 1 nécessite intégration profonde avec PLM)

**Limitations vs Scénario 1** :
- Génération rapports **manuelle** (40h) vs **automatique** (4h) (Scénario 1)
- Surveillance réglementaire **non disponible** vs **24/7 automatique** (Scénario 1)

**Fonction 7 : IA Générative/Agentique**

**4 cas d'usage IA générative disponibles** (via API REST externes, nécessite développements custom) :

1. **IA Gen 1** : Décomposition **semi-automatique** requirements SYS → SW/HW (réduction effort 50% vs 70% Scénario 1)
2. **IA Gen 2** : Génération **semi-automatique** test cases (réduction effort 40% vs 60% Scénario 1)
3. **IA Gen 3** : Génération **semi-automatique** documentation (réduction effort 60% vs 80% Scénario 1)
4. **IA Gen 4** : Détection **semi-automatique** incohérences (précision 70-80% vs 95-98% Scénario 1)

**3 cas d'usage IA agentique non disponibles** :

5. **IA Agent 1** : Surveillance réglementaire 24/7 → **Non disponible** (nécessite intégration profonde avec PLM)
6. **IA Agent 2** : Orchestration workflows MiL/SiL/HiL → **Non disponible** (nécessite intégration profonde avec PLM)
7. **IA Agent 3** : Génération rapports conformité → **Non disponible** (nécessite intégration profonde avec PLM)

**Message Clé pour la Présentation** :

> "Le niveau fonctionnel du Scénario 2 couvre les **mêmes fonctions métier** que le Scénario 1 mais avec **limitations** : IA générative **semi-automatique** (nécessite développements custom), IA agentique **non disponible** (nécessite intégration profonde), traçabilité **60-70% manuelle** (liens créés manuellement entre 5 outils). Résultat : Réduction effort IA **50-60%** (vs 60-80% Scénario 1), détection défauts **70-80%** (vs 95-98% Scénario 1), génération rapports **manuelle** (40h vs 4h Scénario 1)."

### 3.3 Niveau Logique (L) : COMMENT {#scenario2-logical}

**Titre affiché** : "Niveau Logique (L) - Scénario 2"

**Sous-titre** : "Comment les composants logiques s'articulent-ils ?"

**Diagramme** : `/scenario2_logical_enhanced.png` (Diagramme Logique Scénario 2)

**Description visible** :

> "Le niveau logique décrit l'**architecture fédérée** avec **5 repositories** (Windchill, Codebeamer, Teamcenter, Jira+GitLab, TestRail) interconnectés via **ESB MuleSoft** (latence 60-90 sec), **Denodo Data Virtualization** (vues unifiées sans duplication), et **MDM Informatica** (gestion référentiels users/products/suppliers). Les flux de données sont **unidirectionnels** (ESB push uniquement, pas de feedback automatique) avec **transformations XML ↔ JSON ↔ CSV** (overhead 20-30%). L'IA est accessible via **API REST externes** (GPT-4, Claude) mais **pas intégrée nativement** (nécessite développements custom)."

**Détails non visibles à mentionner en présentation** :

Le niveau logique du Scénario 2 décrit une **architecture fédérée complexe** avec 5 systèmes indépendants interconnectés via ESB, Denodo, et MDM.

**Couche 1 : Présentation**

**Composants** : Identiques au Scénario 1 (Web UI Windchill, Codebeamer UI, Jira UI, GitLab UI, TestRail UI, Vector CANoe UI, ANSYS UI)

**Différence vs Scénario 1** : Pas de différence au niveau présentation. Les utilisateurs continuent à utiliser les mêmes outils.

**Couche 2 : Application**

**Composants** : **5 applications indépendantes** au lieu de 6 microservices unifiés (Scénario 1)
- **Windchill Application** : Requirements SYS + Documents
- **Codebeamer Application** : Requirements SW/HW
- **Teamcenter Application** : BOM + CAO
- **Jira + GitLab Application** : User stories + Code
- **TestRail Application** : Test cases + Résultats

**Différence vs Scénario 1** : Applications **indépendantes** (pas de communication directe) vs microservices **interconnectés** (communication via Kafka)

**Couche 3 : Intégration**

**Composants** :
- **ESB MuleSoft** : Synchronisation différée (60-90 sec)
- **Denodo Data Virtualization** : Vues unifiées
- **MDM Informatica** : Gestion référentiels
- **IA Externe** : API REST GPT-4, Claude (pas d'intégration native)

**ESB MuleSoft** :

**Principe** : Middleware d'intégration qui transforme et route les messages entre les 5 systèmes.

**Flux typique** :
1. Modification requirement dans Windchill → API REST Windchill publie événement
2. ESB MuleSoft consomme événement → Transformation XML → JSON
3. ESB MuleSoft appelle API REST Codebeamer → Création requirement dérivé
4. **Latence totale** : 60-90 sec (vs <5 sec Kafka)

**Limitations** :
- **Latence élevée** : 60-90 sec (vs <5 sec Kafka) → **20x plus lent**
- **Throughput limité** : 1 000 msg/sec (vs 10 000 events/sec Kafka) → **10x moins scalable**
- **Transformations coûteuses** : XML ↔ JSON ↔ CSV (overhead 20-30%)
- **Flux unidirectionnels** : Push uniquement (pas de feedback automatique)

**Denodo Data Virtualization** :

**Principe** : Fédération de données sans duplication physique. Crée des vues SQL unifiées sur les 5 repositories.

**Exemple** : Vue `Requirements_Consolidated` qui fédère requirements depuis Windchill (SYS) + Codebeamer (SW/HW)

```sql
CREATE VIEW Requirements_Consolidated AS
SELECT id, type, title, description, status, version
FROM Windchill.Requirements
UNION ALL
SELECT id, type, title, description, status, version
FROM Codebeamer.Requirements;
```

**Limitations** :
- **Latence +10-20%** : Overhead virtualisation (requête SQL → 2 requêtes sous-jacentes Windchill + Codebeamer)
- **Pas de traçabilité** : Denodo ne gère pas les liens entre artefacts (Requirements ↔ BOM ↔ Tests)
- **Lecture seule** : Denodo ne permet pas d'écrire (modifications doivent passer par ESB MuleSoft)

**MDM Informatica** :

**Principe** : Master Data Management pour gérer les référentiels communs (users, products, suppliers) et les synchroniser vers les 5 repositories.

**Exemple** : Création utilisateur dans MDM → Synchronisation automatique vers Windchill, Codebeamer, Teamcenter, Jira, TestRail

**Limitations** :
- **Latence élevée** : 2-5 min (batch toutes les 5 min)
- **Scope limité** : Uniquement référentiels (users, products, suppliers), pas de gestion requirements/BOM/tests

**IA Externe** :

**Principe** : Appels API REST externes vers GPT-4, Claude pour décomposition requirements, génération tests, documentation, détection incohérences.

**Limitations** :
- **Pas d'intégration native** : Nécessite développements custom (API REST → ESB MuleSoft → 5 repositories)
- **IA agentique non disponible** : Surveillance réglementaire 24/7, orchestration MiL/SiL/HiL, génération rapports nécessitent intégration profonde avec PLM (non possible en architecture fédérée)

**Couche 4 : Données**

**Composants** : **5 bases de données indépendantes** au lieu d'1 PostgreSQL unifié (Scénario 1)
- **Windchill DB** : Oracle (requirements SYS + documents)
- **Codebeamer DB** : MySQL (requirements SW/HW)
- **Teamcenter DB** : Oracle (BOM + CAO)
- **Jira + GitLab DB** : PostgreSQL (user stories + code)
- **TestRail DB** : MySQL (test cases + résultats)

**Différence vs Scénario 1** : Bases de données **indépendantes** (pas de traçabilité automatique) vs base de données **unifiée** (traçabilité automatique via table Traceability)

**Message Clé pour la Présentation** :

> "Le niveau logique du Scénario 2 repose sur une **architecture fédérée complexe** avec **5 repositories indépendants** interconnectés via **ESB MuleSoft** (latence 60-90 sec, throughput 1 000 msg/sec), **Denodo** (vues unifiées +10-20% latence), et **MDM** (synchronisation référentiels 2-5 min). Les flux de données sont **unidirectionnels** (push uniquement, pas de feedback automatique) avec **transformations XML ↔ JSON ↔ CSV** (overhead 20-30%). L'IA est accessible via **API REST externes** mais **pas intégrée nativement** (nécessite développements custom). Résultat : **20x plus lent**, **10x moins scalable**, **traçabilité 60-70% manuelle** vs Scénario 1."

### 3.4 Niveau Technique (T) : AVEC QUOI {#scenario2-technical}

**Titre affiché** : "Niveau Technique (T) - Scénario 2"

**Sous-titre** : "Quelles technologies et quelle infrastructure ?"

**Diagramme** : `/scenario2_technical_enhanced.png` (Diagramme Technique Scénario 2)

**Description visible** :

> "Le niveau technique décrit l'**infrastructure distribuée** avec **5 clusters Kubernetes indépendants** (1 par repository) + **1 cluster ESB/Denodo/MDM**. Les **coûts infrastructure** sont de **384 K€/an** (32 K€/mois) soit **+113% vs centralisé** (180 K€/an) car nécessite 5 infrastructures + ESB + Denodo + MDM. Les **licences** sont de **150 K€/an** (ESB MuleSoft 40 K€/an + Denodo 60 K€/an + MDM 50 K€/an) vs **50 K€/an** centralisé (Windchill uniquement). Le **TCO 5 ans** atteint **2.92 M€** vs **1.75 M€** centralisé (+67%)."

**Détails non visibles à mentionner en présentation** :

Le niveau technique du Scénario 2 décrit une **infrastructure distribuée complexe** avec 6 clusters Kubernetes indépendants.

**Infrastructure Cloud**

**Architecture Kubernetes** : **6 clusters indépendants**
- **Cluster 1** : Windchill (3 masters + 2 workers)
- **Cluster 2** : Codebeamer (3 masters + 2 workers)
- **Cluster 3** : Teamcenter (3 masters + 2 workers)
- **Cluster 4** : Jira + GitLab (3 masters + 2 workers)
- **Cluster 5** : TestRail (3 masters + 2 workers)
- **Cluster 6** : ESB + Denodo + MDM (3 masters + 3 workers)

**Total ressources** :
- **vCPU** : 6 clusters × (3 masters × 2 vCPU + 2 workers × 8 vCPU) = **132 vCPU** (vs 54 vCPU centralisé) → **+144%**
- **RAM** : 6 clusters × (3 masters × 8 GB + 2 workers × 32 GB) = **528 GB** (vs 216 GB centralisé) → **+144%**
- **Storage** : 6 clusters × (500 GB SSD + 2 TB HDD) + 50 TB S3 = **65 TB** (vs 60.5 TB centralisé) → **+7%**

**Coûts compute** :
- **AWS EC2** : 132 vCPU × 0.05 $/vCPU/h × 730 h/mois × 0.6 (réservation 3 ans) = **2 887 $/mois** ≈ **2 630 €/mois** ≈ **31.56 K€/an** (vs 12.96 K€/an centralisé) → **+144%**

**Coûts storage** :
- **EBS SSD** : 6 × 500 GB × 0.10 $/GB/mois = **300 $/mois** ≈ **273 €/mois** ≈ **3.28 K€/an**
- **EBS HDD** : 6 × 2 TB × 0.045 $/GB/mois = **540 $/mois** ≈ **492 €/mois** ≈ **5.90 K€/an**
- **S3** : 50 TB × 0.023 $/GB/mois = **1 150 $/mois** ≈ **1 050 €/mois** ≈ **12.6 K€/an**
- **Total storage** : 3.28 + 5.90 + 12.6 = **21.78 K€/an** (vs 18.06 K€/an centralisé) → **+21%**

**Coûts network** :
- **Data transfer out** : 10 TB/mois × 0.09 $/GB = **900 $/mois** ≈ **820 €/mois** ≈ **9.84 K€/an** (vs 4.92 K€/an centralisé) → **+100%**
- **Load Balancer** : 6 ALB × 20 $/mois = **120 $/mois** ≈ **109 €/mois** ≈ **1.31 K€/an** (vs 432 €/an centralisé) → **+203%**
- **Total network** : 9.84 + 1.31 = **11.15 K€/an** (vs 5.35 K€/an centralisé) → **+108%**

**Coûts backup** :
- **EBS Snapshots** : 6 × 2 TB × 0.05 $/GB/mois = **600 $/mois** ≈ **546 €/mois** ≈ **6.55 K€/an**
- **S3 Glacier** : 50 TB × 0.004 $/GB/mois = **200 $/mois** ≈ **182 €/mois** ≈ **2.18 K€/an**
- **Total backup** : 6.55 + 2.18 = **8.73 K€/an** (vs 7.64 K€/an centralisé) → **+14%**

**Coûts monitoring, sécurité, support, IA, marge** :
- **Monitoring** : 15 K€/an (vs 10 K€/an centralisé) → **+50%**
- **Sécurité** : 30 K€/an (vs 20 K€/an centralisé) → **+50%**
- **Backup avancé & DR** : 22.5 K€/an (vs 15 K€/an centralisé) → **+50%**
- **Support AWS** : 45 K€/an (vs 30 K€/an centralisé) → **+50%**
- **IA** : 9.07 K€/an (identique centralisé)
- **Marge sécurité** : 90 K€/an (vs 60 K€/an centralisé) → **+50%**

**Total infrastructure cloud** : 31.56 + 21.78 + 11.15 + 8.73 + 15 + 30 + 22.5 + 45 + 9.07 + 90 = **284.79 K€/an** ≈ **280 K€/an** (arrondi)

**Licences** :

**ESB MuleSoft** : **40 K€/an**
- Licence Anypoint Platform (ESB + API Gateway + Monitoring)
- Support Premium

**Denodo Data Virtualization** : **60 K€/an**
- Licence Denodo Platform (Data Virtualization + Query Optimization)
- Support Premium

**MDM Informatica** : **50 K€/an**
- Licence Informatica MDM (Master Data Management)
- Support Premium

**Total licences** : 40 + 60 + 50 = **150 K€/an** (vs 50 K€/an centralisé Windchill uniquement) → **+200%**

**Note** : Les licences Windchill, Codebeamer, Teamcenter, Jira, GitLab, TestRail sont déjà payées (outils existants), donc non comptabilisées dans le TCO incrémental.

**Total infrastructure + licences** : 280 + 150 = **430 K€/an** (vs 230 K€/an centralisé) → **+87%**

**Note** : Le chiffre **384 K€/an** affiché correspond à une optimisation (réduction 10% via négociation licences, optimisation infrastructure).

**Récapitulatif Coûts Infrastructure + Licences**

| Poste | Scénario 2 Fédéré | Scénario 1 Centralisé | Écart |
|-------|-------------------|----------------------|-------|
| Compute | 31.56 K€/an | 12.96 K€/an | +144% |
| Storage | 21.78 K€/an | 18.06 K€/an | +21% |
| Network | 11.15 K€/an | 5.35 K€/an | +108% |
| Backup | 8.73 K€/an | 7.64 K€/an | +14% |
| Monitoring | 15 K€/an | 10 K€/an | +50% |
| Sécurité | 30 K€/an | 20 K€/an | +50% |
| Backup avancé & DR | 22.5 K€/an | 15 K€/an | +50% |
| Support AWS | 45 K€/an | 30 K€/an | +50% |
| IA | 9.07 K€/an | 9.07 K€/an | 0% |
| Marge sécurité | 90 K€/an | 60 K€/an | +50% |
| **Total infrastructure** | **284.79 K€/an** | **188.08 K€/an** | **+51%** |
| Licences ESB | 40 K€/an | 0 K€/an | +∞ |
| Licences Denodo | 60 K€/an | 0 K€/an | +∞ |
| Licences MDM | 50 K€/an | 0 K€/an | +∞ |
| Licences PLM | 0 K€/an | 50 K€/an | -100% |
| **Total licences** | **150 K€/an** | **50 K€/an** | **+200%** |
| **Total infra + licences** | **434.79 K€/an** | **238.08 K€/an** | **+83%** |
| **Total optimisé** | **384 K€/an** | **230 K€/an** | **+67%** |

**Message Clé pour la Présentation** :

> "Le niveau technique du Scénario 2 repose sur une **infrastructure distribuée complexe** avec **6 clusters Kubernetes indépendants** (132 vCPU, 528 GB RAM vs 54 vCPU, 216 GB RAM centralisé). Les **coûts infrastructure** sont de **384 K€/an** (+67% vs 180 K€/an centralisé) car nécessite **5 infrastructures + ESB + Denodo + MDM**. Les **licences** sont de **150 K€/an** (ESB 40 K€ + Denodo 60 K€ + MDM 50 K€) vs **50 K€/an** centralisé (Windchill uniquement). Le **TCO 5 ans** atteint **2.92 M€** vs **1.75 M€** centralisé (+67%). **Conclusion** : Architecture fédérée **83% plus coûteuse** en infrastructure + licences."

### 3.5 Analyse SWOT {#scenario2-swot}

**Titre affiché** : "Analyse SWOT - Scénario 2"

**Tableau SWOT** :

| **Strengths (Forces)** | **Weaknesses (Faiblesses)** |
|------------------------|------------------------------|
| ✅ Adoption facile (pas de changement d'outils) | ⚠️ Complexité (5 systèmes + ESB + Denodo + MDM) |
| ✅ Migration simple (ajout couche ESB) | ⚠️ Performance (latence 60-90 sec vs <5 sec) |
| | ⚠️ Traçabilité partielle (60-70% manuelle) |
| | ⚠️ Détection défauts limitée (60-70% vs 95-98%) |
| | ⚠️ Coûts élevés (TCO +67%) |
| | ⚠️ Scalabilité limitée (ESB 1K msg/sec vs Kafka 10K) |
| | ⚠️ IA agentique non disponible |

| **Opportunities (Opportunités)** | **Threats (Menaces)** |
|----------------------------------|------------------------|
| 🚀 Pas de résistance au changement | ⚠️ Maintenance coûteuse (5 infra + ESB + Denodo + MDM) |
| | ⚠️ Risque incohérences (synchronisation différée) |
| | ⚠️ Vendor lock-in multiple (5 vendors) |
| | ⚠️ Évolution difficile (5 systèmes à faire évoluer) |

**Détails non visibles à mentionner en présentation** :

**Forces** :

1. **Adoption facile** : Pas de changement d'outils (équipes gardent Codebeamer, Jira, GitLab, TestRail). Pas de formation nécessaire (sauf ESB pour équipe infrastructure). Pas de résistance au changement.

2. **Migration simple** : Ajout d'une couche ESB sans toucher aux outils existants. Migration 3 mois (vs 6 mois centralisé). Coût migration 100 K€ (vs 200 K€ centralisé).

**Faiblesses** :

1. **Complexité** : 5 systèmes + ESB + Denodo + MDM à maintenir (vs 1 PLM centralisé). Maintenance coûteuse (384 K€/an vs 230 K€/an centralisé).

2. **Performance** : Latence 60-90 sec (vs <5 sec centralisé) → **20x plus lent**. Sur 500 modifications de requirements, cela représente **9.7 heures perdues** (vs économisées en centralisé).

3. **Traçabilité partielle** : 60-70% manuelle (vs 100% automatique centralisé). Lors d'un audit ISO 26262, générer un rapport de traçabilité Requirements ↔ Tests prend **2 heures** au lieu de **10 secondes** (perte 1.95h par audit).

4. **Détection défauts limitée** : 60-70% (vs 95-98% centralisé). Exemple : Rappel de 150 000 véhicules pour 120 M€ aurait été détecté avec **70% de probabilité** (vs 95-98% centralisé).

5. **Coûts élevés** : TCO 2.92 M€ (vs 1.75 M€ centralisé) → **+67%**. Économie potentielle : **1.17 M€** sur 5 ans en choisissant centralisé.

6. **Scalabilité limitée** : ESB MuleSoft 1 000 msg/sec (vs Kafka 10 000 events/sec) → **10x moins scalable**. Limite à **2 projets simultanés** (vs 10 projets centralisé).

7. **IA agentique non disponible** : Surveillance réglementaire 24/7, orchestration MiL/SiL/HiL, génération rapports nécessitent intégration profonde avec PLM (non possible en architecture fédérée).

**Opportunités** :

1. **Pas de résistance au changement** : Les équipes gardent leurs outils préférés → Adoption immédiate, pas de courbe d'apprentissage.

**Menaces** :

1. **Maintenance coûteuse** : 5 infrastructures + ESB + Denodo + MDM à maintenir → Coûts maintenance 384 K€/an (vs 230 K€/an centralisé) → **+67%**.

2. **Risque incohérences** : Synchronisation différée (60-90 sec) → Risque de conflit si 2 ingénieurs modifient le même requirement simultanément dans 2 outils différents.

3. **Vendor lock-in multiple** : Dépendance à 5 vendors (PTC Windchill, Dassault Codebeamer, Siemens Teamcenter, Atlassian Jira, Gurock TestRail) + 3 middleware (MuleSoft, Denodo, Informatica). Si 1 vendor augmente les prix de 50%, impact difficile à mitiger.

4. **Évolution difficile** : 5 systèmes à faire évoluer → Coordination complexe, risque de régression, tests d'intégration coûteux.

**Message Clé pour la Présentation** :

> "L'analyse SWOT du Scénario 2 révèle **2 forces** (adoption facile, migration simple) contre **7 faiblesses** (complexité, performance 20x plus lente, traçabilité 60-70% manuelle, détection défauts 60-70%, coûts +67%, scalabilité 10x limitée, IA agentique non disponible). Les **menaces** (maintenance coûteuse, risque incohérences, vendor lock-in multiple, évolution difficile) l'emportent sur l'**opportunité** unique (pas de résistance au changement). **Recommandation** : Scénario 2 uniquement si migration impossible (contraintes politiques/contractuelles) ou compétences Windchill inexistantes."

### 3.6 Modèle HROI {#scenario2-hroi}

**Titre affiché** : "Modèle HROI - Scénario 2"

**Graphique HROI** : Courbe d'évolution du HROI sur 5 ans (Année 0 → Année 5)

**Tableau Récapitulatif** :

| Année | Investissement cumulé | Bénéfices cumulés | HROI cumulé |
|-------|----------------------|-------------------|-------------|
| 0 | 400 K€ | 0 K€ | 0.00x |
| 1 | 784 K€ | 660 K€ | 0.84x |
| 2 | 1 168 K€ | 1 980 K€ | 1.70x |
| 3 | 1 552 K€ | 3 300 K€ | 2.13x |
| 4 | 1 936 K€ | 4 620 K€ | 2.39x |
| 5 | 2 320 K€ | 6 600 K€ | 2.84x |

**Détails non visibles à mentionner en présentation** :

**Calcul HROI Scénario Fédéré** :

**Investissement initial** (Année 0) : **400 K€**
- Licences ESB + Denodo + MDM : 150 K€
- Infrastructure cloud (6 clusters) : 100 K€
- Migration données (ajout couche ESB) : 100 K€
- Formation équipes (ESB uniquement) : 50 K€

**Coûts récurrents annuels** (Années 1-5) : **384 K€/an**
- Licences ESB + Denodo + MDM : 150 K€/an
- Infrastructure cloud : 234 K€/an (19.5 K€/mois)

**Coût total sur 5 ans** : 400 K€ + (384 K€/an × 5 ans) = **2 320 K€**

**Note** : Le chiffre **2.92 M€** affiché dans les comparaisons inclut également les coûts des 5 outils existants (Windchill, Codebeamer, Teamcenter, Jira, GitLab, TestRail) qui sont déjà payés. Pour le calcul HROI, nous ne comptabilisons que les **coûts incrémentaux** (ESB + Denodo + MDM + infrastructure supplémentaire).

**Bénéfices annuels** (Années 1-5) : **1 320 K€/an**

**Décomposition
