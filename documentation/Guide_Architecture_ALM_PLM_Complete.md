# Guide Complet : Architecture ALM-PLM avec Interconnectivité SYS/SW/HW

**Hackathon Capgemini - Problème 8 : Orchestration Requirements avec Single Source of Truth**  
**Équipe DIA E 8 82 - Leader : Julien GILLES**  
**Date : 26-28 Novembre 2025**

---

## Table des Matières

1. [Introduction](#introduction)
2. [Architecture ALM-PLM Centralisée (Scénario 1)](#architecture-centralisée)
3. [Architecture ALM Fédérée (Scénario 2)](#architecture-fédérée)
4. [Boucles de Validation MiL/SiL/HiL](#boucles-validation)
5. [Gestion de Configuration SUP.9/SUP.8/SUP.10](#gestion-configuration)
6. [Management Projet MAN.3](#management-projet)
7. [Modification en Cascade avec Dépendances](#modification-cascade)
8. [Comparaison et Recommandations](#comparaison)

---

## 1. Introduction {#introduction}

Ce guide présente les deux architectures ALM-PLM étudiées pour orchestrer les requirements SYS/SW/HW dans le développement de véhicules connectés électriques/hybrides avec un cycle de 18 mois pour 5 marchés simultanés (Europe, Chine, USA, Japon, Inde).

### Contexte

- **Problématique** : Fragmentation des outils (Codebeamer, Jira, Doors, Polarion, Teamcenter) → 30-50% rework, 5-10M€ non-conformité, 200h/mois perte productivité
- **Objectif** : Single Source of Truth (SST) avec traçabilité bidirectionnelle 100% automatique entre requirements, design, BOM, tests et normes
- **Normes** : ISO 26262 ASIL-C/D, UNECE R155/R156, GB/T 31467, FMVSS 305, SAE J3061, UN 38.3

### Méthodologie

- **F/L/T** : Architecture Fonctionnelle / Logique / Technique
- **F³** : Fit-Form-Function pour analyse d'impact tri-dimensionnelle
- **MiL/SiL/HiL** : Boucles de validation Model/Software/Hardware-in-the-Loop
- **ASPICE/ISO 26262** : Processus SUP.9 (Defect Mgt), SUP.8 (Config Mgt), SUP.10 (CR Mgt), MAN.3 (Project Mgt)

---

## 2. Architecture ALM-PLM Centralisée (Scénario 1) {#architecture-centralisée}

### Vue d'Ensemble

**Principe** : PLM unique Windchill comme Single Source of Truth + CDC (Change Data Capture) Debezium/Kafka pour synchronisation temps réel (<5 sec) vers 6 outils métiers.

![Architecture PLM Centralisée Complète](../diagrams/alm_plm_architecture_complete.png)

### Niveau Fonctionnel (F)

**Fonctions métier principales** :

1. **Requirements Management** (F1-F3) : Élicitation, Analyse & Décomposition, Traçabilité bidirectionnelle 100% automatique
2. **Design Management** (F4-F6) : Architecture SYS/SW/HW, Detailed Design, BOM Management
3. **Test Management** (F7-F9) : Test Case Generation, Execution, Results Analysis
4. **Configuration Management** (F10-F12) : Version Control, Change Requests, Defect Tracking
5. **Compliance Management** (F13-F15) : Normes ISO 26262, UNECE/GB/T, Audit Trail

**IA intégrée** :
- **AI1** : Analyse d'impact automatique <5 sec (vs 15-30 sec manuel)
- **AI2** : Génération tests automatique (-60% effort)
- **AI3** : Détection incohérences temps réel (95-98% précision)
- **AI4** : Surveillance réglementaire 24/7

![Scénario 1 - Niveau Fonctionnel](../diagrams/scenario1_functional_enhanced.png)

**Boucles de validation** :
- **MiL** (Model-in-Loop) : F1→F2→F4 - Validation modèle système
- **SiL** (Software-in-Loop) : F4→F5(SW)→F8 - Validation software
- **HiL** (Hardware-in-Loop) : F4→F5(HW)→F8 - Validation hardware

**Métriques clés** :
- Latence sync : <5 sec
- Traçabilité : 100% automatique
- Détection défauts : 95-98%
- Réduction effort : 70%

### Niveau Logique (L)

**Composants logiques** :

1. **PLM Windchill** (Master Repository)
   - Requirements Module : 12 000+ req
   - BOM Module : 8 500+ parts
   - Documentation Module : 3 000+ docs
   - Test Module : 25 000+ tests

2. **CDC Layer** (Change Data Capture)
   - Debezium Connector : Log-based CDC
   - Apache Kafka : Message Broker (3-5 partitions)
   - Schema Registry : Avro/JSON validation

3. **Outils métiers synchronisés** (6 outils)
   - **SYS Tools (MiL)** : Codebeamer Requirements SYS/SW/HW
   - **SW Tools (SiL)** : Jira (User Stories Agile) + GitLab (Code Repository CI/CD)
   - **HW Tools (HiL)** : TestRail (Test Cases) + Vector CANoe (Simulations HIL) + ANSYS (Thermal/Meca Analysis)

4. **Couche IA** : IA Générative (GPT-4/Claude, 4 cas) + IA Agentique (AutoGPT/LangChain, 3 cas)

5. **Couche Compliance** : ISO 26262 Checker + UNECE R155/R156 Checker + GB/T 31467 Checker

6. **Monitoring** : Grafana (Metrics Visualization) + Prometheus (Time Series DB) + Alerting (Email/Slack)

![Scénario 1 - Niveau Logique](../diagrams/scenario1_logical_enhanced.png)

**Flux de données** :
- PLM → Debezium (Oracle LogMiner CDC) → Kafka (Port 9092) → Schema Registry → 6 outils métiers (REST API HTTPS:443)
- Feedback : Outils → PLM (bidirectionnel <10 sec)

**Métriques clés** :
- Latence PLM → Outils : <5 sec
- Latence Feedback : <10 sec
- Traçabilité : 100% bidirectionnelle automatique
- Scalabilité : 12K req, 8.5K parts, 25K tests, 6 outils

### Niveau Technique (T)

**Infrastructure cloud (AWS/Azure)** :

1. **PLM Windchill Infrastructure**
   - Windchill 12.1 Application Server : 4 vCPU, 16 GB RAM
   - Oracle 19c Database : 8 vCPU, 32 GB RAM, 500 GB SSD
   - S3/Blob Storage Documents : 2 TB

2. **CDC Infrastructure**
   - Debezium 2.5 Kafka Connect : 3 workers, 2 vCPU, 8 GB each
   - Kafka 3.6 : 3 brokers, 4 vCPU, 16 GB each, Replication 3
   - ZooKeeper 3.8 : 3 nodes, 2 vCPU, 4 GB each
   - Schema Registry Confluent 7.5 : 2 vCPU, 4 GB

3. **Tools Infrastructure**
   - Codebeamer 23.04 : VM 4 vCPU, 16 GB, PostgreSQL 15
   - Jira Cloud : Atlassian SaaS API v3
   - GitLab 16.8 : VM 8 vCPU, 32 GB, Redis + PostgreSQL
   - TestRail Cloud : Gurock SaaS API v2
   - Vector CANoe 18 : On-Premise Windows Server 2022
   - ANSYS 2024 R1 : HPC Cluster 64 cores, 256 GB

4. **AI Infrastructure**
   - OpenAI API : GPT-4 Turbo, Rate 10K TPM
   - Anthropic API : Claude 3 Opus, Rate 5K TPM
   - LangChain 0.1 : Python 3.11 Agent Framework

5. **Monitoring Infrastructure**
   - Prometheus 2.48 : VM 4 vCPU, 16 GB, Retention 30d
   - Grafana 10.2 : VM 2 vCPU, 8 GB, Dashboards 15
   - ELK Stack 8.11 : Elasticsearch, Logstash, Kibana

6. **Réseau & Sécurité**
   - VPN Gateway : IPSec/SSL 256-bit AES
   - Firewall : WAF + DDoS Protection
   - Load Balancer : NGINX/HAProxy SSL Termination
   - API Gateway : Kong/Apigee Rate Limiting

![Scénario 1 - Niveau Technique](../diagrams/scenario1_technical_enhanced.png)

**Spécifications techniques** :
- Latence CDC : 0.5-2 sec
- Throughput Kafka : 10K msg/sec
- Disponibilité : 99.9% SLA
- Backup : Daily incremental
- DR : RTO 4h, RPO 1h
- Encryption : TLS 1.3 + AES-256

**Déploiement** :
- Terraform IaC
- Kubernetes (K8s) 1.28
- Docker containers
- CI/CD : GitLab CI
- Blue-Green deployment

**Coûts infrastructure** :
- Cloud : 15K€/mois
- Licenses : 50K€/an
- Support : 20K€/an
- **Total : 230K€/an**

---

## 3. Architecture ALM Fédérée (Scénario 2) {#architecture-fédérée}

### Vue d'Ensemble

**Principe** : 5 repositories distincts (Windchill, Codebeamer, Teamcenter, Jira+GitLab, TestRail) + ESB MuleSoft pour synchronisation différée (60-90 sec) + Denodo (Data Virtualization) + MDM Informatica (Master Data Management).

![Architecture ALM Fédérée Complète](../diagrams/alm_federated_architecture_complete.png)

### Niveau Fonctionnel (F)

**Fonctions métier principales** (mêmes que Scénario 1 mais distribuées) :

1. **Requirements Management** : F1 (Windchill) → F2 (Codebeamer) → F3 (Multi-tools, traçabilité partielle manuelle)
2. **Design Management** : F4 (Teamcenter) → F5 (Jira+GitLab) → F6 (Teamcenter)
3. **Test Management** : F7-F9 (TestRail)
4. **Configuration Management** : F10 (Git multi-repo) → F11-F12 (Jira)
5. **Compliance Management** : F13-F15 (Manual checks, scattered logs)

**IA limitée** :
- **AI1** : Analyse d'impact manuel 15-30 sec (vs <5 sec centralisé)
- **AI2** : Génération tests semi-auto partiel (vs 100% auto centralisé)

**Couche ESB** :
- MuleSoft Message Routing : ⏱️ 60-90 sec
- Data Transformation : ⏱️ +10-20 sec
- Message Queue : ⏱️ Async

![Scénario 2 - Niveau Fonctionnel](../diagrams/scenario2_functional_enhanced.png)

**Boucles de validation** (latence élevée) :
- **MiL** : F1→F2→F4 - Validation modèle ⏱️ 60-90s
- **SiL** : F4→F5(SW)→F8 - Validation software ⏱️ 60-90s
- **HiL** : F4→F5(HW)→F8 - Validation hardware ⏱️ 60-90s

**Métriques clés** :
- Latence sync : 60-90 sec
- Traçabilité : 60-70% manuelle
- Détection défauts : 60-70%
- Overhead intégration : +15-20%

**Défis** :
- 5 repositories à synchroniser
- Traçabilité partielle
- Risque incohérences
- Complexité ESB

### Niveau Logique (L)

**5 Repositories distincts** :

1. **Windchill PLM** : SYS Requirements (4 000+ req SYS)
2. **Codebeamer ALM** : SYS/SW Requirements (6 000+ req SW/SYS)
3. **Teamcenter PLM** : SW/HW Design (8 500+ parts)
4. **Jira + GitLab** : SW Dev + Issues (2 500+ stories)
5. **TestRail** : Test Management (25 000+ tests)

**ESB Layer** (Enterprise Service Bus) :

1. **MuleSoft ESB**
   - Message Router : Routing Logic 60-90 sec
   - Data Transformer : XML/JSON/CSV +10-20 sec
   - Process Orchestrator : Workflow Engine +5-10 sec

2. **Data Integration**
   - Denodo : Data Virtualization Query Federation
   - MDM (Informatica) : Master Data Mgt Golden Records

**Outils métiers** (accès via ESB) :
- **SYS Tools (MiL)** : Codebeamer Requirements ⏱️ Sync 60-90s
- **SW Tools (SiL)** : Jira + GitLab ⏱️ Sync 60-90s
- **HW Tools (HiL)** : TestRail + Vector CANoe (manual sync) + ANSYS (manual sync)

**IA limitée** : IA Semi-Auto GPT-4 API (2 cas d'usage vs 7 centralisé)

**Compliance manuelle** : Vérifications manuelles ISO/UNECE/GB/T

**Monitoring limité** : ESB Monitoring MuleSoft Anypoint + Rapports manuels Excel/PowerBI

![Scénario 2 - Niveau Logique](../diagrams/scenario2_logical_enhanced.png)

**Flux de données** :
- 5 Repos → ESB Router (REST API ⏱️ 60-90s) → ESB Transform → ESB Orchestrator → 6 outils (⏱️ 60-90s)
- Denodo : Query Federation sur 5 repos
- MDM : Golden Records vers 3 repos principaux (ETL Batch Daily)
- Feedback : Outils → ESB Router (⏱️ 60-90s)

**Métriques clés** :
- Latence Repos → Outils : 60-90 sec
- Latence Feedback : 2-4 min
- Overhead : +15-20%
- Traçabilité : 60-70% manuelle, partielle entre repos, risque incohérences
- Complexité : 5 repos, 3 couches ESB, Data virtualization, MDM pour cohérence

**Défis** :
- Sync multi-repo complexe
- Latence élevée
- Traçabilité partielle
- Maintenance ESB coûteuse

### Niveau Technique (T)

**Infrastructure hybride (Cloud + On-Premise)** :

1. **5 Repositories Infrastructure**
   - Windchill 12.1 : On-Premise, 4 vCPU, 16 GB RAM, Oracle 19c
   - Codebeamer 23.04 : Cloud (AWS), 4 vCPU, 16 GB RAM, PostgreSQL 15
   - Teamcenter 14.2 : On-Premise, 8 vCPU, 32 GB RAM, Oracle 19c
   - Jira Cloud + GitLab : Atlassian SaaS + GitLab SaaS, API v3 + v4
   - TestRail Cloud : Gurock SaaS, API v2

2. **ESB Infrastructure**
   - MuleSoft Runtime : Anypoint Platform, 6 workers, 4 vCPU, 16 GB each
   - API Gateway : Rate Limiting, 2 vCPU, 8 GB
   - ActiveMQ : Message Queue, 3 brokers, 2 vCPU, 8 GB each

3. **Data Integration Infrastructure**
   - Denodo 9.0 : Data Virtualization, 8 vCPU, 32 GB RAM, Query Cache 50 GB
   - Informatica MDM : Master Data Hub, 8 vCPU, 32 GB RAM, PostgreSQL 15

4. **Tools Infrastructure**
   - Vector CANoe 18 : On-Premise Windows Server 2022, Manual integration
   - ANSYS 2024 R1 : HPC Cluster 64 cores, 256 GB, Manual integration

5. **AI Infrastructure (Limitée)**
   - OpenAI API : GPT-4, Rate 2K TPM (vs 10K centralisé), Limited usage

6. **Monitoring Infrastructure**
   - MuleSoft Anypoint Monitoring : ESB Metrics
   - Excel + PowerBI : Manual Reports, Weekly sync

7. **Réseau & Sécurité**
   - Multi-Site VPN : IPSec, 5 sites
   - Multi-Firewall : Per repository, Complex rules
   - ESB Load Balancer : NGINX, SSL Termination

![Scénario 2 - Niveau Technique](../diagrams/scenario2_technical_enhanced.png)

**Spécifications techniques** :
- Latence ESB : 60-90 sec
- Throughput : 1K msg/sec (vs 10K centralisé)
- Disponibilité : 99.5% SLA (vs 99.9% centralisé)
- Backup : Weekly full (vs Daily incremental centralisé)
- DR : RTO 24h, RPO 8h (vs RTO 4h, RPO 1h centralisé)
- Encryption : TLS 1.2 + AES-256

**Déploiement** :
- Hybrid Cloud + On-Prem
- Manual deployments
- 5 separate CI/CD pipelines
- Complex integration testing
- Quarterly releases (vs Blue-Green continuous centralisé)

**Coûts infrastructure** :
- Cloud : 12K€/mois
- On-Premise : 80K€/an
- Licenses : 120K€/an
- ESB Support : 40K€/an
- **Total : 384K€/an**
- **⚠️ +67% vs Centralisé (230K€/an)**

**Défis techniques** :
- 5 infrastructures à maintenir
- Complexité réseau VPN multi-site
- Sync async avec risque perte
- Monitoring fragmenté
- Coûts opérationnels élevés
- Scalabilité limitée

---

## 4. Boucles de Validation MiL/SiL/HiL {#boucles-validation}

### Définitions

Les boucles **MiL/SiL/HiL** (Model/Software/Hardware-in-the-Loop) sont des processus de validation itératifs qui permettent de tester les systèmes à différents niveaux d'abstraction avant l'intégration finale.

### MiL (Model-in-the-Loop)

**Niveau** : Système (SYS)

**Processus** :
1. **SYS.1** : Élicitation requirements (ex: REQ-SYS-001 Autonomie 500 km → 515 km)
2. **SYS.2** : Analyse & décomposition (Impact : Batterie, BMS, Thermique)
3. **SYS.3** : Architecture design (Décompose en SW + HW)
4. **Validation** : Simulation modèle système (MATLAB/Simulink)
5. **Feedback** : Résultats → SYS.1 (boucle fermée)

**Outils** : Windchill (Requirements), Codebeamer (SYS Requirements), MATLAB/Simulink (Simulation)

**Latence** :
- Centralisé : <5 sec
- Fédéré : 60-90 sec

### SiL (Software-in-the-Loop)

**Niveau** : Software (SW)

**Processus** :
1. **SWE.1** : SW Req. Analysis (ex: REQ-SW-BMS-042 Gestion 5000 mAh)
2. **SWE.2** : SW Archi. Design (Algo BMS SOC/SOH)
3. **SWE.3** : SW Detailed Design (Code BMS + CAN messages)
4. **SWE.4** : SW Unit Verification (Tests unitaires BMS)
5. **SWE.5** : SW Integration Test (⏳ ATTEND HW.4 ECU dispo)
6. **SWE.6** : SW Qualification Test (Validation BMS 5000 mAh)
7. **Feedback** : Résultats → SWE.1 (boucle fermée)

**Outils** : Codebeamer (SW Requirements), Jira (User Stories), GitLab (Code + CI/CD), TestRail (Tests)

**Latence** :
- Centralisé : <5 sec
- Fédéré : 60-90 sec

**Dépendance critique** : SWE.5 **bloqué** tant que HWE.4 non validé

### HiL (Hardware-in-the-Loop)

**Niveau** : Hardware (HW)

**Processus** :
1. **HWE.1** : HW Req. Analysis (ex: REQ-HW-CELL-021 Cellule 5000 mAh NMC 811)
2. **HWE.2** : HW Archi. Design (Pack 96S1P, 400V, 480 kWh)
3. **HWE.3** : HW Detailed Design (CAD, Thermique, Mécanique)
4. **HWE.4** : HW Unit Verification (Tests cellule isolée)
5. **HWE.5** : HW Integration Test (⏳ ATTEND SW.5 BMS intégré)
6. **HWE.6** : HW Qualification Test (Validation pack complet)
7. **Feedback** : Résultats → HWE.1 (boucle fermée)

**Outils** : Teamcenter (HW Design), TestRail (Tests), Vector CANoe (Simulations HIL), ANSYS (Analyses thermiques)

**Latence** :
- Centralisé : <5 sec
- Fédéré : 60-90 sec

**Dépendance critique** : HWE.5 **bloqué** tant que SWE.5 non validé

### Intégration Système

**SYS.4 - SYS Integration Test** : ⏳ ATTEND SWE.6 + HWE.6

**Flux** :
- SWE.6 (SW Qualification OK) → SYS.4
- HWE.6 (HW Qualification OK) → SYS.4
- SYS.4 → SYS.5 (SYS Qualification Test final)

---

## 5. Gestion de Configuration SUP.9/SUP.8/SUP.10 {#gestion-configuration}

### SUP.9 - Defect Management

**Objectif** : Gérer les défauts détectés pendant les tests et la validation.

**Processus** :
1. **Détection** : SWE.4 (Unit Verification) ou HWE.4 (Unit Verification) ou SYS.4 (Integration Test)
2. **Enregistrement** : Création ticket défaut (ex: 🐛 BUG-2025-042 "BMS SOC calculation error")
3. **Classification** : Sévérité (Critical/Major/Minor), Priorité (P1/P2/P3)
4. **Assignation** : Équipe responsable (SW/HW/SYS)
5. **Résolution** : Correction + tests de régression
6. **Vérification** : Validation correction
7. **Clôture** : Défaut résolu

**Outils** :
- Centralisé : Jira (intégré PLM via CDC Kafka <5 sec)
- Fédéré : Jira (sync ESB 60-90 sec)

**Flux** :
- SWE.4/HWE.4/SYS.4 → SUP.9 (Defect Mgt) → SUP.8 (Config Mgt)

**Métriques** :
- Centralisé : 15 défauts détectés, 95-98% détection automatique
- Fédéré : 15 défauts détectés, 60-70% détection manuelle

### SUP.8 - Configuration Management

**Objectif** : Gérer les versions et configurations des livrables (code, documents, BOM, tests).

**Processus** :
1. **Versioning** : Gestion versions (ex: Version 2.1.0)
2. **Baseline** : Création baseline (ex: Baseline M6, M12, M18)
3. **Change Control** : Contrôle modifications
4. **Traceability** : Traçabilité versions
5. **Release** : Livraison versions validées

**Outils** :
- Centralisé : Git (intégré PLM) + PLM Windchill (BOM versioning)
- Fédéré : Git multi-repo + Teamcenter (BOM versioning)

**Flux** :
- SWE.3/HWE.3 → SUP.8 (Versions)
- SUP.9 (Defects) → SUP.8 (Config Mgt) → SUP.10 (CR Mgt)

**Métriques** :
- Centralisé : 100% traçabilité automatique
- Fédéré : 60-70% traçabilité manuelle

### SUP.10 - Change Request Management

**Objectif** : Gérer les demandes de changement (CR) suite aux défauts ou évolutions.

**Processus** :
1. **Création CR** : Suite défaut SUP.9 ou évolution client (ex: CR-2025-042 "Increase battery capacity to 5000 mAh")
2. **Analyse Impact** : Évaluation impact SYS/SW/HW (Fit-Form-Function)
3. **Approbation** : CCB (Change Control Board) valide/rejette
4. **Planification** : Intégration planning projet
5. **Propagation** : CR propagé vers SYS.2, SWE.1, HWE.1
6. **Implémentation** : Modification requirements
7. **Validation** : Tests de validation
8. **Clôture** : CR implémenté et validé

**Outils** :
- Centralisé : Jira Workflow (intégré PLM via CDC Kafka <5 sec)
- Fédéré : Jira Workflow (sync ESB 60-90 sec)

**Flux** :
- SUP.8 (Config Mgt) → SUP.10 (CR Mgt) → SYS.2/SWE.1/HWE.1 (Propagation)

**Métriques** :
- Centralisé : Propagation <5 sec, 100% traçabilité
- Fédéré : Propagation 60-90 sec, 60-70% traçabilité

---

## 6. Management Projet MAN.3 {#management-projet}

### Objectif

**MAN.3 (Project Management)** orchestre l'ensemble du développement sur 18 mois avec jalons M6/M12/M18.

### Processus

1. **Planning** : Définition planning global (18 mois, 3 jalons M6/M12/M18)
2. **Tracking** : Suivi avancement SYS/SW/HW
3. **Resource Management** : Allocation ressources (8 membres équipe)
4. **Risk Management** : Gestion risques (non-conformité, retards, défauts)
5. **Stakeholder Management** : Communication parties prenantes
6. **Oversight** : Supervision SUP.9/SUP.8/SUP.10

### Outils

- Centralisé : MS Project + Jira (intégré PLM)
- Fédéré : MS Project + Jira (multi-tools)

### Flux

- MAN.3 → SYS_Zone (Planning & Tracking)
- MAN.3 → SW_Zone (Planning & Tracking)
- MAN.3 → HW_Zone (Planning & Tracking)
- MAN.3 → Config_Zone (Oversight SUP.9/SUP.8/SUP.10)

### Jalons

- **M6 (6 mois)** : SYS.5 Qualification Test + SWE.4 Unit Verification + HWE.4 Unit Verification
- **M12 (12 mois)** : SWE.6 SW Qualification + HWE.6 HW Qualification
- **M18 (18 mois)** : SYS.4 Integration Test + SYS.5 Qualification Test final + Homologation 5 marchés

### Métriques

- Centralisé : Visibilité temps réel, dashboards automatiques
- Fédéré : Rapports manuels hebdomadaires, visibilité limitée

---

## 7. Modification en Cascade avec Dépendances {#modification-cascade}

### Exemple Concret : REQ-BAT-001

**Modification** : Capacité Batterie 4850 mAh → 5000 mAh (+3% autonomie)

![Modification en Cascade avec Dépendances](../diagrams/modification_cascade_dependencies.png)

### Flux de Modification

#### 1. Niveau CUSTOMERS

**Demande** : +3% autonomie (500 km → 515 km)

#### 2. Niveau SYS (SYS Engineers - MiL)

**SYS.1 - Req. Elicitation** : REQ-SYS-001 Autonomie 500 km → 515 km

**SYS.2 - Analysis** : Impact Batterie, BMS, Thermique

**SYS.3 - Archi. Design** : Décompose en SW + HW
- REQ-SW-BMS-042 : Gestion 5000 mAh
- REQ-HW-CELL-021 : Cellule 5000 mAh NMC 811

**SYS.4 - Integration Test** : ⏳ **ATTEND** SWE.6 + HWE.6

**SYS.5 - Qualification Test** : Validation finale 515 km

#### 3. Niveau SW (SW Engineers - SiL)

**SWE.1 - Req. Analysis** : REQ-SW-BMS-042 Gestion 5000 mAh

**SWE.2 - Archi. Design** : Algo BMS SOC/SOH

**SWE.3 - Detailed Design** : Code BMS + CAN messages

**SWE.4 - Unit Verification** : Tests unitaires BMS

**SWE.5 - Integration Test** : ⏳ **ATTEND** HWE.4 (ECU dispo)

**SWE.6 - Qualification Test** : Validation BMS 5000 mAh

#### 4. Niveau HW (HW Engineers - HiL)

**HWE.1 - Req. Analysis** : REQ-HW-CELL-021 Cellule 5000 mAh NMC 811

**HWE.2 - Archi. Design** : Pack 96S1P, 400V, 480 kWh

**HWE.3 - Detailed Design** : CAD, Thermique, Mécanique

**HWE.4 - Unit Verification** : Tests cellule isolée

**HWE.5 - Integration Test** : ⏳ **ATTEND** SWE.5 (BMS intégré)

**HWE.6 - Qualification Test** : Validation pack complet

#### 5. Configuration Management

**SUP.9 - Defect Mgt** : 15 défauts détectés (SWE.4, HWE.4, SYS.4)

**SUP.8 - Configuration Mgt** : Version 2.1.0

**SUP.10 - CR Mgt** : CR-2025-042 propagé vers SYS.2, SWE.1, HWE.1

#### 6. Project Management

**MAN.3** : Orchestration 18 mois, Jalons M6/M12/M18

### Points Critiques (Dépendances)

⚠️ **POINTS CRITIQUES** :

1. **SWE.5 bloqué** si HWE.4 non validé
2. **HWE.5 bloqué** si SWE.5 non validé
3. **SYS.4 bloqué** si SWE.6 **OU** HWE.6 non validés
4. **Tout défaut SUP.9** génère CR SUP.10

### Latences

**Centralisé** :
- SYS.3 → SWE.1/HWE.1 : <5 sec
- SWE.6/HWE.6 → SYS.4 : <5 sec
- SUP.9 → SUP.8 → SUP.10 : <10 sec
- **Total cascade : <30 sec**

**Fédéré** :
- SYS.3 → SWE.1/HWE.1 : 60-90 sec
- SWE.6/HWE.6 → SYS.4 : 60-90 sec
- SUP.9 → SUP.8 → SUP.10 : 2-4 min
- **Total cascade : 5-8 min**

---

## 8. Comparaison et Recommandations {#comparaison}

### Tableau Comparatif

| Critère | Centralisé (Scénario 1) | Fédéré (Scénario 2) |
|---------|-------------------------|---------------------|
| **Repositories** | 1 PLM unique | 5 repositories |
| **Latence sync** | <5 sec | 60-90 sec |
| **Traçabilité** | 100% automatique | 60-70% manuelle |
| **Détection défauts** | 95-98% | 60-70% |
| **Boucles MiL/SiL/HiL** | <5 sec | 60-90 sec |
| **IA intégrée** | 7 cas (4 gen + 3 agent) | 2 cas limités |
| **Compliance** | Automatique | Manuelle |
| **Coûts infra/an** | 230K€ | 384K€ (+67%) |
| **Complexité** | Faible | Élevée (ESB + 5 repos) |
| **Scalabilité** | Excellente | Limitée |
| **HROI 5 ans** | 5.32x (médian) | 2.27x (pessimiste) |

### Recommandation

**✅ Architecture Centralisée (Scénario 1)** recommandée pour :

1. **Performance** : Latence <5 sec vs 60-90 sec (20x plus rapide)
2. **Traçabilité** : 100% automatique vs 60-70% manuelle
3. **Coûts** : 230K€/an vs 384K€/an (-40%)
4. **HROI** : 5.32x vs 2.27x (+134%)
5. **Complexité** : 1 système vs 5 systèmes + ESB
6. **Scalabilité** : Excellente vs Limitée
7. **IA** : 7 cas d'usage vs 2 cas limités
8. **Compliance** : Automatique vs Manuelle

### Prochaines Étapes

1. **Phase 1 (M0-M6)** : Déploiement PLM Windchill + CDC Kafka
2. **Phase 2 (M6-M12)** : Intégration 6 outils métiers + IA
3. **Phase 3 (M12-M18)** : Validation complète + homologation 5 marchés

---

**Document créé le 27 Novembre 2025**  
**Équipe DIA E 8 82 - Hackathon Capgemini Problème 8**  
**Leader : Julien GILLES**
