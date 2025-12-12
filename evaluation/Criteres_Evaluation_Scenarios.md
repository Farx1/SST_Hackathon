# Critères d'Évaluation des Scénarios SST Automobile

**Auteur** : Équipe 82 - Hackathon Capgemini Engineering  
**Date** : 27 novembre 2025  
**Version** : 1.0

---

## Table des Matières

1. [Introduction](#introduction)
2. [Méthodologie d'Évaluation](#méthodologie-dévaluation)
3. [Critères d'Évaluation Détaillés](#critères-dévaluation-détaillés)
4. [Échelle de Notation](#échelle-de-notation)
5. [Pondération des Critères](#pondération-des-critères)

---

## Introduction

Ce document définit les **9 critères d'évaluation** utilisés pour comparer objectivement les deux scénarios d'architecture Single Source of Truth (SST) pour le développement de véhicules connectés électriques. Chaque critère est défini précisément avec une échelle de notation de 1 à 5, permettant une évaluation quantitative et reproductible.

---

## Méthodologie d'Évaluation

L'évaluation suit une approche structurée en 4 étapes :

1. **Définition des critères** : Identification des dimensions critiques pour le succès du projet (technique, économique, organisationnel)
2. **Échelle de notation** : Attribution d'une note de 1 (très faible) à 5 (excellent) pour chaque critère
3. **Pondération** : Attribution d'un poids à chaque critère selon son importance stratégique (total 100%)
4. **Score global** : Calcul du score pondéré pour chaque scénario (somme des notes × poids)

---

## Critères d'Évaluation Détaillés

### **Critère 1 : Latence de Synchronisation**

**Définition** : Temps nécessaire pour propager une modification d'exigence depuis le système source vers tous les outils métiers (Codebeamer, Jira, GitLab, TestRail, Vector CANoe, ANSYS).

**Importance** : Critique pour le time-to-market. Une latence élevée ralentit les cycles de développement et augmente le risque d'incohérences.

**Échelle de Notation** :

| Note | Latence | Description |
|------|---------|-------------|
| 1 | > 2 minutes | Inacceptable - Risque élevé d'incohérences, travail sur données obsolètes |
| 2 | 60-120 secondes | Faible - Latence perceptible, impact sur productivité |
| 3 | 30-60 secondes | Moyen - Latence notable mais gérable |
| 4 | 10-30 secondes | Bon - Latence faible, synchronisation quasi temps-réel |
| 5 | < 10 secondes | Excellent - Synchronisation temps-réel, expérience fluide |

---

### **Critère 2 : Traçabilité Bidirectionnelle**

**Définition** : Capacité à tracer automatiquement les liens entre requirements, design, BOM, tests, normes et pièces dans les deux sens (amont → aval et aval → amont).

**Importance** : Essentielle pour la conformité ISO 26262, UNECE R155/R156 et audits qualité. La traçabilité manuelle est source d'erreurs et non-conformités.

**Échelle de Notation** :

| Note | Traçabilité | Description |
|------|-------------|-------------|
| 1 | 0-20% auto | Quasi-nulle - Traçabilité entièrement manuelle, risque conformité majeur |
| 2 | 20-40% auto | Partielle - Traçabilité semi-manuelle, effort important, erreurs fréquentes |
| 3 | 40-60% auto | Moyenne - Traçabilité mixte, effort modéré, quelques gaps |
| 4 | 60-80% auto | Bonne - Traçabilité majoritairement automatique, gaps mineurs |
| 5 | 80-100% auto | Excellente - Traçabilité 100% automatique bidirectionnelle, zéro gap |

---

### **Critère 3 : Analyse d'Impact Automatique**

**Définition** : Temps nécessaire pour analyser l'impact d'une modification (ex: changement chimie batterie) sur les 3 dimensions Fit-Form-Function, identifier les normes impactées, les tests à refaire, le coût et le délai.

**Importance** : Critique pour la prise de décision rapide et la maîtrise des risques. Une analyse manuelle prend des jours et est incomplète.

**Échelle de Notation** :

| Note | Temps Analyse | Description |
|------|---------------|-------------|
| 1 | > 1 heure | Inacceptable - Analyse manuelle, incomplète, décisions retardées |
| 2 | 30-60 minutes | Faible - Analyse semi-automatique, effort important, gaps possibles |
| 3 | 15-30 minutes | Moyen - Analyse automatique partielle, effort modéré |
| 4 | 5-15 minutes | Bon - Analyse automatique rapide, complète |
| 5 | < 5 minutes | Excellent - Analyse automatique instantanée, exhaustive, tri-dimensionnelle |

---

### **Critère 4 : Risque de Conflits de Données**

**Définition** : Probabilité de conflits lors de modifications concurrentes dans différents systèmes (ex: requirement modifié dans PLM et Codebeamer simultanément).

**Importance** : Impacte la fiabilité du système et la productivité (temps perdu à résoudre conflits).

**Échelle de Notation** :

| Note | Risque | Description |
|------|--------|-------------|
| 1 | Très élevé | Conflits quotidiens, résolution manuelle complexe, perte productivité majeure |
| 2 | Élevé | Conflits hebdomadaires, résolution semi-automatique, impact productivité notable |
| 3 | Moyen | Conflits mensuels, résolution automatique partielle, impact modéré |
| 4 | Faible | Conflits rares (trimestriels), résolution automatique, impact mineur |
| 5 | Très faible | Conflits quasi-inexistants, détection préventive, zéro impact |

---

### **Critère 5 : Complexité de Maintenance**

**Définition** : Effort requis pour maintenir l'infrastructure (nombre de systèmes, interfaces, licences, compétences nécessaires).

**Importance** : Impacte le coût total de possession (TCO) et la pérennité de la solution.

**Échelle de Notation** :

| Note | Complexité | Description |
|------|------------|-------------|
| 1 | Très élevée | 5+ systèmes, 20+ interfaces, compétences multiples, maintenance > 3 ETP |
| 2 | Élevée | 3-5 systèmes, 10-20 interfaces, compétences variées, maintenance 2-3 ETP |
| 3 | Moyenne | 2-3 systèmes, 5-10 interfaces, compétences standards, maintenance 1-2 ETP |
| 4 | Faible | 1-2 systèmes, 2-5 interfaces, compétences limitées, maintenance 0,5-1 ETP |
| 5 | Très faible | 1 système, interfaces minimales, compétences standard, maintenance < 0,5 ETP |

---

### **Critère 6 : Coût Total de Possession (TCO) 5 ans**

**Définition** : Coût total sur 5 ans incluant licences, infrastructure, développement, formation, maintenance, support.

**Importance** : Détermine la viabilité économique du projet et le budget nécessaire.

**Échelle de Notation** :

| Note | TCO 5 ans | Description |
|------|-----------|-------------|
| 1 | > 3,5 M€ | Très élevé - Budget prohibitif, HROI faible |
| 2 | 2,5-3,5 M€ | Élevé - Budget important, HROI moyen |
| 3 | 2-2,5 M€ | Moyen - Budget baseline, HROI acceptable |
| 4 | 1,5-2 M€ | Faible - Budget optimisé, HROI bon |
| 5 | < 1,5 M€ | Très faible - Budget minimal, HROI excellent |

---

### **Critère 7 : SLA et Disponibilité**

**Définition** : Taux de disponibilité garanti du système (uptime) et capacité de traitement (events/sec).

**Importance** : Critique pour la continuité d'activité. Une panne bloque 200+ ingénieurs.

**Échelle de Notation** :

| Note | SLA | Description |
|------|-----|-------------|
| 1 | < 95% | Inacceptable - Pannes fréquentes (> 18 jours/an), impact business majeur |
| 2 | 95-97% | Faible - Pannes régulières (11-18 jours/an), impact business notable |
| 3 | 97-99% | Moyen - Pannes occasionnelles (4-11 jours/an), impact modéré |
| 4 | 99-99,5% | Bon - Pannes rares (2-4 jours/an), impact mineur |
| 5 | > 99,5% | Excellent - Haute disponibilité (< 2 jours/an), continuité assurée |

---

### **Critère 8 : Facilité d'Adoption Utilisateurs**

**Définition** : Effort requis pour former les utilisateurs et obtenir leur adhésion (changement d'outils, nouvelles méthodes).

**Importance** : Détermine le succès du déploiement. Une résistance forte peut faire échouer le projet.

**Échelle de Notation** :

| Note | Adoption | Description |
|------|----------|-------------|
| 1 | Très difficile | Changement radical, résistance forte, formation > 20 jours, échec probable |
| 2 | Difficile | Changement important, résistance notable, formation 10-20 jours, risque élevé |
| 3 | Moyenne | Changement modéré, résistance modérée, formation 5-10 jours, risque moyen |
| 4 | Facile | Changement limité, résistance faible, formation 2-5 jours, risque faible |
| 5 | Très facile | Changement minimal, adhésion naturelle, formation < 2 jours, succès assuré |

---

### **Critère 9 : HROI sur 5 Ans**

**Définition** : Hypothèse de retour sur investissement calculé comme (Gains cumulés - Coûts) / Coûts sur 5 ans.

**Importance** : Mesure la création de valeur économique et justifie l'investissement.

**Échelle de Notation** :

| Note | HROI 5 ans | Description |
|------|------------|-------------|
| 1 | < 2x | Très faible - Investissement peu rentable, gains limités |
| 2 | 2-4x | Faible - Rentabilité modeste, gains modérés |
| 3 | 4-6x | Moyen - Rentabilité acceptable, gains significatifs |
| 4 | 6-10x | Bon - Rentabilité forte, gains importants |
| 5 | > 10x | Excellent - Rentabilité exceptionnelle, gains majeurs |

---

## Échelle de Notation

### **Échelle Générale**

| Note | Niveau | Signification |
|------|--------|---------------|
| 1 | Très Faible | Performance inacceptable, risque majeur, nécessite action corrective immédiate |
| 2 | Faible | Performance insuffisante, risque notable, amélioration nécessaire |
| 3 | Moyen | Performance acceptable, risque modéré, améliorations souhaitables |
| 4 | Bon | Performance satisfaisante, risque faible, solution viable |
| 5 | Excellent | Performance optimale, risque minimal, solution recommandée |

---

## Pondération des Critères

La pondération reflète l'importance stratégique de chaque critère pour le projet Capgemini Engineering.

| Critère | Poids | Justification |
|---------|-------|---------------|
| 1. Latence Synchronisation | 15% | Critique pour time-to-market et productivité quotidienne |
| 2. Traçabilité Bidirectionnelle | 20% | Essentielle pour conformité normes (ISO 26262, UNECE) |
| 3. Analyse d'Impact Auto | 15% | Critique pour prise de décision rapide et maîtrise risques |
| 4. Risque Conflits | 10% | Impacte fiabilité et productivité |
| 5. Complexité Maintenance | 10% | Impacte TCO et pérennité |
| 6. TCO 5 ans | 10% | Contrainte budgétaire importante |
| 7. SLA Disponibilité | 5% | Critique mais solutions matures disponibles |
| 8. Facilité Adoption | 10% | Détermine succès déploiement |
| 9. HROI 5 ans | 5% | Validation économique finale |
| **TOTAL** | **100%** | |

---

## Utilisation des Critères

Ces critères sont utilisés pour :

1. **Évaluer chaque scénario** : Attribution d'une note 1-5 pour chaque critère avec justification détaillée
2. **Calculer le score pondéré** : Score = Σ (Note critère × Poids critère)
3. **Comparer objectivement** : Identification du scénario optimal basé sur données quantitatives
4. **Justifier la recommandation** : Argumentation factuelle auprès des décideurs

Le scénario avec le **score pondéré le plus élevé** est recommandé, sauf contraintes spécifiques (budget, délai, compétences) nécessitant un arbitrage.

---

**Document préparé par l'Équipe 82 - Hackathon Capgemini Engineering 26-28 novembre 2025**
