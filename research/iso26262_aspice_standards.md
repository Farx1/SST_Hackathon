# Normes ISO 26262 et ASPICE : Impact sur Requirements Management

## Source
- Article SodiusWillert: "Automotive Traceability: ISO 26262 & ASPICE Compliance Guide" (Nov 2024)

## ISO 26262 : Functional Safety

### Définition
Norme internationale régulant la **sécurité fonctionnelle des systèmes électriques et électroniques automobiles** (hardware et software). Elle traite des dangers potentiels et risques causés par des dysfonctionnements système.

### Objectifs Principaux
- Prévenir et réduire la probabilité de défaillance des systèmes critiques (freinage d'urgence, régulateur adaptatif, etc.)
- Tester et vérifier les fonctions critiques tôt dans le cycle de vie
- Anticiper les dysfonctionnements pour éviter exposition légale, rappels massifs et dommages réputationnels

### Impacts sur la Traçabilité

#### 1. Requirements Management
**Exigence centrale** : Traçabilité end-to-end des requirements

- **Traçabilité bidirectionnelle obligatoire** : Chaque requirement doit être traçable dans les deux directions (forward et backward)
- **Lien documenté tout au long du cycle** : De la conception initiale → design → implémentation → test → validation → maintenance
- **Démonstration obligatoire** : Les fabricants doivent prouver que toutes les exigences de sécurité ont été adressées, documentées, suivies et validées à chaque étape

**Justification** : Avec l'augmentation du code logiciel (boom du software-driven vehicle), la complexité a drastiquement augmenté. Plus de complexité = plus d'états système possibles = plus difficile d'assurer que les requirements de sécurité sont respectés.

#### 2. HARA (Hazard Analysis and Risk Assessment)
- **Analyse méticuleuse** de tous les dangers et risques possibles
- **ASIL (Automotive Safety Integrity Levels)** : Schéma de classification des risques en 4 niveaux (A à D) basé sur :
  - Sévérité
  - Contrôlabilité
  - Niveau d'exposition
- **Lien obligatoire** : Chaque risque doit être lié à un requirement de sécurité approprié

#### 3. Verification & Validation (V&V)
- **Documentation exhaustive** : Plans de test, cas de test, résultats
- **Traçabilité V&V** : Liens traçables entre toutes les activités V&V (tests, revues) et les requirements de sécurité associés
- **Traçabilité bidirectionnelle** : Depuis les origines jusqu'aux requirements de sécurité

### Implications Architecturales

**Pour Architecture Centralisée** :
- ✅ **Avantage majeur** : Traçabilité immédiate et complète dans un référentiel unique
- ✅ Facilite grandement les audits de conformité (réduction de plusieurs semaines à quelques jours)
- ✅ Pas de risque de divergence entre disciplines
- ⚠️ Nécessite haute disponibilité (99.9%+) pour éviter paralysie en cas de panne

**Pour Architecture Fédérée** :
- ⚠️ **Défi majeur** : Cohérence éventuelle (latence de synchronisation)
- ⚠️ Traçabilité partielle nécessite que tous les référentiels soient disponibles
- ✅ Résilience : pas de point de défaillance unique
- ⚠️ Complexité de démonstration de conformité lors des audits

---

## ASPICE (Automotive SPICE)

### Définition
**Modèle de maturité** évaluant la maturité des processus de développement pour systèmes électroniques et logiciels (ECUs). Version automotive de SPICE (Software Process Improvement and Capability Determination).

### Structure
- **6 niveaux de maturité** : Framework d'évaluation
- **Audits réguliers ASPICE** : Les OEMs exigent la conformité ASPICE, démontrée lors d'audits réguliers
- **Basé sur le modèle en V** : Décomposition stricte des requirements (système → logiciel)

### Impacts sur la Traçabilité

#### 1. Traçabilité Requirements ↔ Implémentation
- **Modèle en V obligatoire** : Requirements système décomposés en requirements logiciel
- **Liens traçables avec implémentation** : Assure que tous les requirements sont adressés durant la phase de développement
- **Traçabilité bidirectionnelle** : Chaque requirement logiciel doit être traçable vers son mécanisme d'implémentation (et vice-versa)
- **Détection gaps** : Aide à identifier incohérences et vérifier que requirements sont bien implémentés

#### 2. End-to-End Traceability
- **Cycle de vie complet** : De la conception → développement → test → implémentation → maintenance
- **Élimination incohérences** : Le modèle en V vise à éliminer les incohérences aux stades les plus précoces
- **Consolidation traçabilité** : Évaluation stricte par testing à chaque étape

#### 3. Change Management & Impact Analysis
- **Tracking systématique** : Tout changement aux requirements, design ou implémentation doit être :
  - Suivi (tracked)
  - Documenté
  - Analysé
  - Structuré
- **Analyse d'impact** : Permet une analyse approfondie de l'impact des changements sur l'ensemble du système

### Implications Architecturales

**Pour Architecture Centralisée** :
- ✅ **Avantage majeur** : Change impact analysis immédiate (toutes données colocalisées)
- ✅ Modèle en V facilité par référentiel unique
- ✅ Audits ASPICE simplifiés (une seule source à auditer)

**Pour Architecture Fédérée** :
- ⚠️ **Défi** : Change impact analysis distribuée (latence cumulée)
- ⚠️ Risque d'incohérences entre référentiels lors de décomposition requirements
- ✅ Flexibilité : Chaque discipline peut adapter son processus V-Model

---

## Autres Normes Mentionnées

L'article mentionne d'autres normes contribuant aux exigences de traçabilité :
- **IATF 16949** : Système de management qualité automobile
- **ISO 9001** : Management de la qualité
- **UN Regulation No. 155** : Cybersécurité des véhicules (UNECE R155)

---

## Chiffres Clés

- **19 minutes** : Temps de lecture de l'article (indicateur de profondeur)
- **4 niveaux ASIL** : De A (faible) à D (critique)
- **6 niveaux ASPICE** : Framework de maturité
- **2 directions** : Traçabilité bidirectionnelle obligatoire dans les deux normes

---

## Outils et Solutions

L'article mentionne des outils facilitant la conformité :
- **IBM DOORS Next** : Requirements management
- **PTC Windchill** : PLM
- **OSLC Connect** : Connecteurs entre outils hétérogènes
- **AUTOSAR** : Architecture logicielle standardisée

---

## Recommandations pour Notre Problématique

### Impact sur Choix Architectural

1. **ISO 26262 favorise fortement l'architecture centralisée** :
   - Traçabilité bidirectionnelle immédiate
   - Démonstration de conformité simplifiée
   - Audits accélérés

2. **ASPICE peut fonctionner avec les deux approches** :
   - Centralisée : Change impact analysis plus rapide
   - Fédérée : Flexibilité par discipline (mais complexité accrue)

3. **Coût de non-conformité** :
   - Rappels massifs et coûteux
   - Exposition légale
   - Dommages réputationnels
   - Impossibilité de vendre dans certains marchés

### Cas d'Usage IA Pertinents

1. **Génération automatique de liens de traçabilité** (IA générative)
   - Réduit effort manuel de création des matrices de traçabilité
   - Suggère liens basés sur analyse sémantique

2. **Détection d'incohérences dans requirements** (IA générative)
   - Analyse sémantique pour détecter conflits
   - Vérifie complétude de la décomposition (système → logiciel)

3. **Automatisation HARA** (IA agentique)
   - Agents spécialisés pour identifier dangers potentiels
   - Suggestion automatique de niveaux ASIL

4. **Change Impact Analysis automatisée** (IA agentique)
   - Agents analysant l'impact d'un changement sur l'ensemble du système
   - Alerte proactive sur risques de non-conformité

5. **Génération automatique de documentation V&V** (IA générative)
   - Réduit effort de documentation (exigé par ISO 26262)
   - Génère plans de test basés sur requirements

### Métriques de Succès

Pour démontrer la valeur de notre solution, nous devons mesurer :
- **Réduction temps d'audit** : De plusieurs semaines à quelques jours
- **Taux de couverture traçabilité** : Objectif 100% (obligatoire)
- **Temps de génération matrices traçabilité** : Réduction de 70-80% avec IA
- **Détection précoce d'incohérences** : Augmentation de 50-60% des défauts détectés en phase design
- **Coût évité de rappels** : Économies substantielles (rappels = millions d'euros)
