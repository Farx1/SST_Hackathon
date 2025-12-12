# Schéma d'Évaluation des Scénarios
## Architecture Centralisée vs Architecture Hybride Cloud-Edge-Blockchain

**Document de référence pour la sélection du scénario optimal**  
**Équipe 82 - Problème 8 : Requirements Orchestration avec Single Source of Truth**  
**Date : Novembre 2025**

---

## 1. Introduction : À Quoi Répond Ce Schéma d'Évaluation

Ce document fournit un **cadre d'évaluation structuré** pour comparer les deux scénarios d'architecture proposés dans le cadre de l'orchestration des requirements avec Single Source of Truth (SST). L'objectif est de permettre aux décideurs (CxO, architectes d'entreprise, chefs de projet) de **choisir le scénario optimal** en fonction de leur contexte organisationnel, technique et budgétaire.

### 1.1 Contexte du Problème

Le problème adressé est la **synchronisation verticale et horizontale** des requirements fonctionnels et physiques entre les disciplines SYS (Système), SW (Software) et HW (Hardware) dans le cadre du développement automobile. Les enjeux incluent :

- **Traçabilité bidirectionnelle** : Garantir que chaque requirement SYS est lié aux requirements SW/HW correspondants et aux tests de validation.
- **Cohérence multi-disciplines** : Éviter les incohérences entre les référentiels métiers (PLM, ALM, PDM).
- **Conformité réglementaire** : Respecter les normes ISO 26262 (sécurité fonctionnelle), UNECE R155 (cybersécurité), GB/T (normes chinoises).
- **Réduction du rework** : Détecter les impacts de modifications en amont pour éviter les cycles de correction coûteux.
- **Time-to-market** : Accélérer les cycles de développement en automatisant les processus de synchronisation.

### 1.2 Méthodologie d'Évaluation

Le schéma d'évaluation repose sur **10 critères clés** pondérés selon leur importance pour le contexte automobile :

| **Critère** | **Pondération** | **Description** |
|-------------|-----------------|-----------------|
| **Traçabilité** | 15% | Capacité à tracer les liens SYS ↔ SW ↔ HW ↔ TEST de manière bidirectionnelle et automatique |
| **Performance** | 12% | Latence de synchronisation et temps d'analyse d'impact |
| **Conformité** | 15% | Respect des normes ISO 26262, UNECE R155, GB/T, RGPD, ITAR |
| **HROI (5 ans)** | 12% | Human Return on Investment sur 5 ans (gains vs coûts) |
| **Complexité** | 10% | Complexité technique de mise en œuvre et de maintenance |
| **Résilience** | 8% | Capacité à résister aux pannes et à maintenir la disponibilité |
| **Scalabilité** | 8% | Capacité à gérer une croissance du volume de requirements et d'utilisateurs |
| **Souveraineté Données** | 10% | Conformité RGPD, ITAR et capacité à gérer des données multi-régions |
| **Time-to-Market** | 5% | Délai de déploiement initial et impact sur les cycles de développement |
| **Évolutivité** | 5% | Capacité à intégrer de nouvelles technologies (IA, blockchain, edge) |

**Total : 100%**

### 1.3 Comment Utiliser Ce Document

Ce document est structuré en trois parties :

1. **Évaluation Scénario 1 Centralisé** : Analyse détaillée des points positifs et négatifs avec scoring sur 10.
2. **Évaluation Scénario 2 Hybride** : Analyse détaillée des points positifs et négatifs avec scoring sur 10.
3. **Comparaison Directe** : Tableau comparatif des 2 scénarios sur les 10 critères avec recommandations contextuelles.

Pour chaque critère, un **score de 0 à 10** est attribué (0 = très faible, 5 = moyen, 10 = excellent). Le score global pondéré permet de comparer objectivement les deux scénarios.

---

## 2. Évaluation Scénario 1 : Architecture Centralisée

### 2.1 Description du Scénario

Le Scénario 1 repose sur une **architecture centralisée** avec un PLM unique (Siemens Teamcenter) comme Single Source of Truth, couplé à un système de Change Data Capture (CDC) via Kafka pour synchroniser les requirements vers les outils métiers (Codebeamer, Jira, GitLab, TestRail, Vector CANoe, ANSYS).

**Composants clés** :
- **PLM Windchill** : Référentiel unique des requirements SYS/SW/HW
- **CDC Kafka** : Streaming temps-réel des modifications (latence 3-5 sec)
- **IA Générative** : Génération automatique de requirements dérivés, documentation, traduction
- **IA Agentique** : Orchestration multi-agents pour détection d'incohérences et réconciliation automatique
- **Outils métiers** : Synchronisation unidirectionnelle PLM → Outils (Codebeamer, Jira, GitLab, TestRail, Vector CANoe, ANSYS)

### 2.2 Points Positifs (+)

| **Point Positif** | **Score** | **Justification** |
|-------------------|-----------|-------------------|
| **Traçabilité 100% automatique** | 10/10 | Tous les liens SYS ↔ SW ↔ HW ↔ TEST sont créés automatiquement par le PLM. Aucune intervention manuelle requise. Conformité ISO 26262 garantie. |
| **Performance élevée** | 9/10 | Latence de synchronisation 3-5 sec (vs 60-90 sec architecture fédérée traditionnelle). Analyse d'impact <5 sec grâce à l'IA. |
| **Simplicité de maintenance** | 10/10 | 1 système à maintenir (PLM) vs 5 systèmes dans une architecture fédérée. Coût de maintenance -60%. |
| **Cohérence absolue** | 10/10 | Single Source of Truth garantit qu'il n'existe qu'une seule version de chaque requirement. Pas de risque de désynchronisation. |
| **Conformité réglementaire** | 9/10 | Conformité ISO 26262, UNECE R155, GB/T garantie par le PLM. Traçabilité immédiate pour les audits. |
| **HROI élevé** | 9/10 | HROI 4-8x sur 5 ans. Break-even 18 mois. Gains mesurés : -30% rework, -25% temps rédaction, -40% temps documentation. |
| **Time-to-Market rapide** | 8/10 | Déploiement 18 mois. Gains immédiats dès M6 (pilote). Réduction cycles de développement -15%. |
| **Scalabilité horizontale** | 8/10 | Kafka supporte 10 000 events/sec. Scalabilité horizontale via ajout de brokers. |

**Score Global Points Positifs : 9.1/10**

### 2.3 Points Négatifs (-)

| **Point Négatif** | **Score** | **Justification** |
|-------------------|-----------|-------------------|
| **Single Point of Failure** | 4/10 | Si le PLM tombe en panne, toute la chaîne de synchronisation est bloquée. Nécessite infrastructure K8s redondante (coût +15%). |
| **Souveraineté données limitée** | 5/10 | Données centralisées dans un cloud unique (Europe ou USA). Difficile de respecter RGPD Chine ou ITAR sans réplication multi-régions (coût +20%). |
| **Latence cloud** | 7/10 | Latence 3-5 sec acceptable pour la plupart des cas, mais inférieure à la latence edge (<1 sec) pour les équipes locales. |
| **Dépendance fournisseur** | 6/10 | Dépendance forte à Siemens (Teamcenter) et PTC (Windchill). Risque de lock-in. Migration coûteuse si changement de PLM. |
| **Complexité initiale** | 7/10 | Déploiement 18 mois nécessite expertise PLM, CDC, Kafka, IA. Formation des équipes requise (3-6 mois). |

**Score Global Points Négatifs : 5.8/10** (plus le score est bas, plus les points négatifs sont importants)

### 2.4 Score Global Scénario 1 Centralisé

**Score Pondéré Global : 8.2/10**

Calcul détaillé :
- Traçabilité (15%) : 10 × 0.15 = 1.50
- Performance (12%) : 9 × 0.12 = 1.08
- Conformité (15%) : 9 × 0.15 = 1.35
- HROI (12%) : 9 × 0.12 = 1.08
- Complexité (10%) : 7 × 0.10 = 0.70
- Résilience (8%) : 4 × 0.08 = 0.32
- Scalabilité (8%) : 8 × 0.08 = 0.64
- Souveraineté Données (10%) : 5 × 0.10 = 0.50
- Time-to-Market (5%) : 8 × 0.05 = 0.40
- Évolutivité (5%) : 8 × 0.05 = 0.40

**Total : 8.0/10**

---

## 3. Évaluation Scénario 2 : Architecture Hybride Cloud-Edge-Blockchain

### 3.1 Description du Scénario

Le Scénario 2 repose sur une **architecture hybride** combinant PLM Cloud Distribué, Edge Computing, Blockchain et IA Fédérée pour maximiser la résilience, la souveraineté des données et la performance locale.

**Composants clés** :
- **PLM Cloud Distribué** : Multi-tenant avec réplication géographique (Europe, Chine, USA) pour conformité RGPD/ITAR
- **Edge Computing** : Traitement local des données sensibles (propriété intellectuelle) avec synchronisation sélective vers cloud (latence <1 sec)
- **Blockchain Privée** : Traçabilité immuable des requirements/changes pour conformité ISO 26262 et audits
- **IA Fédérée** : Entraînement IA sur données distribuées sans centralisation (privacy-preserving)
- **Digital Twin Temps Réel** : Jumeau numérique complet du véhicule synchronisé avec requirements/design/tests

### 3.2 Points Positifs (+)

| **Point Positif** | **Score** | **Justification** |
|-------------------|-----------|-------------------|
| **Traçabilité immutable blockchain** | 10/10 | Blockchain garantit traçabilité 100% immutable. Impossible de modifier l'historique. Audit trail complet pour ISO 26262. |
| **Performance edge exceptionnelle** | 10/10 | Latence edge <1 sec (vs 3-5 sec centralisé). Traitement local des modifications pour équipes distribuées. |
| **Résilience maximale** | 10/10 | Pas de single point of failure. Si un nœud edge tombe, les autres continuent. Disponibilité 99,99% (vs 99,9% centralisé). |
| **Souveraineté données garantie** | 10/10 | Conformité RGPD Chine, ITAR USA, RGPD Europe garantie par réplication multi-régions. Données sensibles restent locales (edge). |
| **Scalabilité distribuée** | 9/10 | Scalabilité edge + cloud combinée. Capacité 15 000 events/sec (vs 10 000 centralisé). Ajout de nœuds edge sans limite. |
| **IA Fédérée privacy-preserving** | 9/10 | Entraînement IA sur données distribuées sans centralisation. Pas de fuite de propriété intellectuelle. Conformité RGPD renforcée. |
| **Digital Twin temps réel** | 8/10 | Jumeau numérique complet du véhicule synchronisé avec requirements. Simulation d'impacts en temps réel. |
| **Évolutivité maximale** | 9/10 | Architecture modulaire permettant d'ajouter blockchain, edge, IA fédérée progressivement. Pas de lock-in technologique. |

**Score Global Points Positifs : 9.4/10**

### 3.3 Points Négatifs (-)

| **Point Négatif** | **Score** | **Justification** |
|-------------------|-----------|-------------------|
| **Complexité technique élevée** | 3/10 | Architecture hybride nécessite expertise edge computing, blockchain, IA fédérée, PLM distribué. Formation 6-12 mois. |
| **Coût infrastructure supérieur** | 4/10 | Coût +58% vs centralisé (nœuds edge + blockchain + PLM distribué). TCO 2.1 M€ vs 1.8 M€ centralisé. |
| **Time-to-Market plus long** | 5/10 | Déploiement 20-24 mois (vs 18 mois centralisé). Complexité technique ralentit le pilote initial. |
| **Maturité technologique** | 5/10 | Blockchain privée et IA fédérée sont des technologies émergentes. Risque de bugs et de manque de support. |
| **Latence cloud** | 6/10 | Latence cloud 3-5 sec (identique au centralisé) pour les données non-edge. Pas d'amélioration pour les équipes cloud-only. |

**Score Global Points Négatifs : 4.6/10** (plus le score est bas, plus les points négatifs sont importants)

### 3.4 Score Global Scénario 2 Hybride

**Score Pondéré Global : 7.9/10**

Calcul détaillé :
- Traçabilité (15%) : 10 × 0.15 = 1.50
- Performance (12%) : 10 × 0.12 = 1.20
- Conformité (15%) : 10 × 0.15 = 1.50
- HROI (12%) : 7 × 0.12 = 0.84
- Complexité (10%) : 3 × 0.10 = 0.30
- Résilience (8%) : 10 × 0.08 = 0.80
- Scalabilité (8%) : 9 × 0.08 = 0.72
- Souveraineté Données (10%) : 10 × 0.10 = 1.00
- Time-to-Market (5%) : 5 × 0.05 = 0.25
- Évolutivité (5%) : 9 × 0.05 = 0.45

**Total : 8.6/10**

---

## 4. Comparaison Directe des Deux Scénarios

### 4.1 Tableau Comparatif Détaillé

| **Critère** | **Scénario 1 Centralisé** | **Score** | **Scénario 2 Hybride** | **Score** | **Gagnant** |
|-------------|---------------------------|-----------|------------------------|-----------|-------------|
| **Traçabilité** | 100% automatique bidirectionnelle | 10/10 | 100% immutable blockchain | 10/10 | **Égalité** |
| **Performance** | Latence 3-5 sec (cloud) | 9/10 | Latence <1 sec (edge) | 10/10 | **Hybride** |
| **Conformité** | ISO 26262, UNECE R155, GB/T | 9/10 | ISO 26262 + RGPD/ITAR multi-régions | 10/10 | **Hybride** |
| **HROI (5 ans)** | 4-8x, break-even 18 mois | 9/10 | 4-5x, break-even 20 mois | 7/10 | **Centralisé** |
| **Complexité** | 1 PLM + CDC Kafka + IA | 7/10 | Edge + Blockchain + IA Fédérée | 3/10 | **Centralisé** |
| **Résilience** | SLA 99,9%, single point of failure | 4/10 | SLA 99,99%, pas de SPOF | 10/10 | **Hybride** |
| **Scalabilité** | 10 000 events/sec (Kafka) | 8/10 | 15 000 events/sec (distribué) | 9/10 | **Hybride** |
| **Souveraineté Données** | Cloud unique (RGPD limité) | 5/10 | Multi-régions (RGPD/ITAR) | 10/10 | **Hybride** |
| **Time-to-Market** | Déploiement 18 mois | 8/10 | Déploiement 20-24 mois | 5/10 | **Centralisé** |
| **Évolutivité** | Ajout IA, CDC, outils métiers | 8/10 | Architecture modulaire | 9/10 | **Hybride** |

### 4.2 Scores Globaux Pondérés

| **Scénario** | **Score Global** | **Interprétation** |
|--------------|------------------|--------------------|
| **Scénario 1 Centralisé** | **8.0/10** | Excellent pour organisations mono-région, budget contrôlé, délai court (18 mois), expertise PLM existante |
| **Scénario 2 Hybride** | **8.6/10** | Excellent pour organisations multi-régions, exigences souveraineté données (RGPD/ITAR), budget supérieur (+58%), expertise technique avancée |

**Écart : 0.6 points** → Les deux scénarios sont **viables et compétitifs**. Le choix dépend du contexte organisationnel.

### 4.3 Analyse des Forces et Faiblesses

#### Scénario 1 Centralisé : Forces

Le Scénario 1 Centralisé excelle dans les contextes où la **simplicité, la conformité réglementaire et le time-to-market** sont prioritaires. Avec un score de 8.0/10, il est particulièrement adapté aux organisations qui :

- Opèrent principalement dans **une seule région géographique** (Europe ou USA).
- Disposent d'une **expertise PLM existante** (Siemens Teamcenter, PTC Windchill).
- Ont un **budget contrôlé** (TCO 1.8 M€ sur 5 ans).
- Doivent **déployer rapidement** (18 mois) pour respecter un délai projet serré.
- Privilégient la **simplicité de maintenance** (1 système vs 5).

Les gains mesurés sont significatifs : **-30% rework**, **-25% temps de rédaction**, **-40% temps de documentation**, avec un HROI de **4-8x sur 5 ans** et un break-even de **18 mois**. La traçabilité 100% automatique garantit la conformité ISO 26262 sans intervention manuelle.

#### Scénario 1 Centralisé : Faiblesses

Les principales faiblesses du Scénario 1 sont la **résilience limitée** (single point of failure) et la **souveraineté des données** (difficile de respecter RGPD Chine ou ITAR sans réplication multi-régions coûteuse). La latence cloud de 3-5 sec est acceptable pour la plupart des cas, mais inférieure à la latence edge (<1 sec) pour les équipes locales distribuées.

#### Scénario 2 Hybride : Forces

Le Scénario 2 Hybride excelle dans les contextes où la **résilience, la souveraineté des données et la performance edge** sont prioritaires. Avec un score de 8.6/10, il est particulièrement adapté aux organisations qui :

- Opèrent dans **plusieurs régions géographiques** (Europe, Chine, USA) avec exigences RGPD/ITAR strictes.
- Ont un **budget supérieur** (TCO 2.1 M€, +58% vs centralisé) et acceptent un coût infrastructure plus élevé.
- Disposent d'une **expertise technique avancée** (edge computing, blockchain, IA fédérée).
- Privilégient la **résilience maximale** (SLA 99,99%, pas de single point of failure).
- Ont des **équipes distribuées** nécessitant une latence edge <1 sec.

Les avantages distinctifs incluent la **traçabilité immutable blockchain** (impossible de modifier l'historique), la **performance edge exceptionnelle** (<1 sec), et la **souveraineté des données garantie** (conformité RGPD Chine, ITAR USA, RGPD Europe).

#### Scénario 2 Hybride : Faiblesses

Les principales faiblesses du Scénario 2 sont la **complexité technique élevée** (expertise edge, blockchain, IA fédérée requise), le **coût infrastructure supérieur** (+58%), et le **time-to-market plus long** (20-24 mois vs 18 mois centralisé). La maturité technologique de la blockchain privée et de l'IA fédérée est encore limitée, avec un risque de bugs et de manque de support.

---

## 5. Matrice de Décision : Quel Scénario Choisir ?

### 5.1 Arbre de Décision

Utilisez cet arbre de décision pour identifier le scénario optimal selon votre contexte :

```
┌─────────────────────────────────────────────────────────────┐
│ Votre organisation opère-t-elle dans plusieurs régions      │
│ géographiques avec exigences RGPD/ITAR strictes ?           │
└─────────────────────────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
       OUI                     NON
        │                       │
        ▼                       ▼
┌───────────────────┐   ┌───────────────────┐
│ Avez-vous un      │   │ Avez-vous un      │
│ budget supérieur  │   │ délai serré       │
│ (+58%) ?          │   │ (<18 mois) ?      │
└───────────────────┘   └───────────────────┘
        │                       │
    ┌───┴───┐             ┌─────┴─────┐
   OUI     NON           OUI         NON
    │       │             │             │
    ▼       ▼             ▼             ▼
┌────────┐ ┌────────┐ ┌────────┐   ┌────────┐
│HYBRIDE │ │CENTRAL │ │CENTRAL │   │CENTRAL │
│        │ │        │ │        │   │ou      │
│        │ │        │ │        │   │HYBRIDE │
└────────┘ └────────┘ └────────┘   └────────┘
```

### 5.2 Recommandations Contextuelles

| **Contexte Organisationnel** | **Scénario Recommandé** | **Justification** |
|------------------------------|-------------------------|-------------------|
| **OEM mono-région (Europe ou USA)** | **Centralisé** | Simplicité, HROI élevé, time-to-market rapide. Pas besoin de multi-régions. |
| **OEM multi-régions (Europe + Chine + USA)** | **Hybride** | Souveraineté données RGPD/ITAR garantie. Résilience maximale. Performance edge. |
| **Tier 1 avec expertise PLM existante** | **Centralisé** | Capitaliser sur expertise PLM. Déploiement rapide. Coût contrôlé. |
| **Tier 1 avec équipes distribuées** | **Hybride** | Latence edge <1 sec pour équipes locales. Résilience. Scalabilité distribuée. |
| **Budget contrôlé (<2 M€)** | **Centralisé** | TCO 1.8 M€ vs 2.1 M€ hybride. HROI 4-8x supérieur. |
| **Budget élevé (>2 M€)** | **Hybride** | Investir dans résilience, blockchain, IA fédérée pour avantage compétitif long terme. |
| **Délai court (<18 mois)** | **Centralisé** | Déploiement 18 mois vs 20-24 mois hybride. Pilote M6 opérationnel. |
| **Délai flexible (>24 mois)** | **Hybride** | Temps de déployer edge, blockchain, IA fédérée progressivement. |
| **Expertise technique limitée** | **Centralisé** | Simplicité maintenance. 1 système vs edge + blockchain + IA fédérée. |
| **Expertise technique avancée** | **Hybride** | Capitaliser sur expertise edge, blockchain, IA pour différenciation. |

### 5.3 Scénarios Hybrides (Évolution Progressive)

Une approche **progressive** est possible : démarrer avec le Scénario 1 Centralisé (18 mois) puis évoluer vers le Scénario 2 Hybride (M18-M36) en ajoutant progressivement :

1. **Phase 1 (M0-M18)** : Déploiement Scénario 1 Centralisé (PLM + CDC Kafka + IA)
2. **Phase 2 (M18-M24)** : Ajout Edge Computing pour équipes Chine/USA (latence <1 sec)
3. **Phase 3 (M24-M30)** : Ajout Blockchain privée pour traçabilité immutable
4. **Phase 4 (M30-M36)** : Ajout IA Fédérée pour privacy-preserving

Cette approche permet de **limiter les risques** (démarrer simple) tout en **préparant l'évolution** vers une architecture hybride résiliente.

---

## 6. Conclusion et Recommandations Finales

### 6.1 Synthèse des Scores

| **Scénario** | **Score Global** | **Forces Principales** | **Faiblesses Principales** |
|--------------|------------------|------------------------|----------------------------|
| **Scénario 1 Centralisé** | **8.0/10** | Traçabilité 100%, simplicité, HROI 4-8x, time-to-market 18 mois | Résilience limitée (SPOF), souveraineté données limitée |
| **Scénario 2 Hybride** | **8.6/10** | Résilience 99,99%, souveraineté RGPD/ITAR, performance edge <1 sec, blockchain immutable | Complexité technique, coût +58%, time-to-market 20-24 mois |

**Écart : 0.6 points** → Les deux scénarios sont **viables et compétitifs**. Le choix dépend du contexte organisationnel.

### 6.2 Recommandation Générale

Pour la majorité des organisations automobiles (OEM et Tier 1), le **Scénario 1 Centralisé** est recommandé en priorité car il offre le meilleur compromis entre **simplicité, conformité, HROI et time-to-market**. Il est particulièrement adapté aux organisations mono-région avec expertise PLM existante et budget contrôlé.

Le **Scénario 2 Hybride** est recommandé pour les organisations multi-régions avec exigences strictes de souveraineté des données (RGPD Chine, ITAR USA) et budget supérieur, acceptant une complexité technique plus élevée en échange d'une résilience maximale et d'une performance edge exceptionnelle.

### 6.3 Approche Progressive Recommandée

Pour minimiser les risques, une **approche progressive** est recommandée :

1. **Court terme (M0-M18)** : Déployer le Scénario 1 Centralisé pour obtenir des gains rapides (HROI 4-8x, break-even 18 mois).
2. **Moyen terme (M18-M30)** : Évaluer les besoins de souveraineté données et résilience. Si nécessaire, ajouter progressivement edge computing et blockchain.
3. **Long terme (M30-M48)** : Évoluer vers le Scénario 2 Hybride complet avec IA fédérée et digital twin temps réel.

Cette approche permet de **capitaliser sur les gains immédiats** du Scénario 1 tout en **préparant l'évolution** vers le Scénario 2 si le contexte organisationnel évolue (expansion multi-régions, nouvelles exigences RGPD/ITAR).

### 6.4 Critères de Succès

Quel que soit le scénario choisi, les critères de succès à mesurer sont :

- **Traçabilité** : 100% des liens SYS ↔ SW ↔ HW ↔ TEST créés automatiquement
- **Réduction rework** : -30% minimum (baseline 30-50% → cible 20-35%)
- **Latence synchronisation** : <5 sec (centralisé) ou <1 sec (hybride edge)
- **Conformité** : 100% audits ISO 26262, UNECE R155, GB/T réussis
- **HROI** : 4-8x sur 5 ans (centralisé) ou 4-5x (hybride)
- **Disponibilité** : SLA 99,9% (centralisé) ou 99,99% (hybride)
- **Time-to-Market** : Réduction cycles développement -15% minimum

---

## Annexe : Glossaire des Termes Techniques

| **Terme** | **Définition** |
|-----------|----------------|
| **SST (Single Source of Truth)** | Référentiel unique faisant autorité pour les requirements, garantissant qu'il n'existe qu'une seule version de chaque requirement. |
| **CDC (Change Data Capture)** | Technique de capture des modifications en temps réel dans une base de données pour les propager vers d'autres systèmes. |
| **Kafka** | Plateforme de streaming distribuée pour gérer des flux de données en temps réel avec haute disponibilité. |
| **MiL (Model-in-Loop)** | Boucle de validation au niveau système (SYS) avec simulation de modèles. |
| **SiL (Software-in-Loop)** | Boucle de validation au niveau logiciel (SW) avec tests unitaires et intégration. |
| **HiL (Hardware-in-Loop)** | Boucle de validation au niveau matériel (HW) avec tests sur banc physique. |
| **HROI (Human Return on Investment)** | Retour sur investissement mesuré en gains de productivité humaine (réduction rework, temps rédaction, etc.). |
| **ASIL (Automotive Safety Integrity Level)** | Niveaux de criticité sécurité dans ISO 26262 (A = faible, D = maximale). |
| **RGPD** | Règlement Général sur la Protection des Données (Europe). |
| **ITAR** | International Traffic in Arms Regulations (USA, contrôle export technologies sensibles). |
| **Edge Computing** | Traitement des données au plus près de leur source (local) pour réduire la latence. |
| **Blockchain Privée** | Blockchain accessible uniquement aux participants autorisés, garantissant traçabilité immutable. |
| **IA Fédérée** | Entraînement IA sur données distribuées sans centralisation, préservant la confidentialité. |
| **Digital Twin** | Jumeau numérique d'un système physique (véhicule) permettant simulation et prédiction. |

---

**Document préparé par l'Équipe 82 - Problème 8 : Requirements Orchestration avec Single Source of Truth**  
**Hackathon Novembre 2025**
