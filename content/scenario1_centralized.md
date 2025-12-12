# Scénario 1 : Architecture Centralisée avec Data Warehouse

## Vue d'Ensemble

Le scénario d'architecture centralisée repose sur l'utilisation d'un **Data Warehouse unique** comme référentiel central pour l'ensemble des requirements fonctionnels et physiques (SYS, SW, HW). Cette approche s'appuie sur une plateforme PLM intégrée telle que **3DExperience** (Dassault Systèmes) ou **Codebeamer** (PTC), combinée à un mécanisme de synchronisation en temps quasi-réel via **Change Data Capture (CDC)**.

L'objectif principal est de garantir une **Single Source of Truth (SSOT)** absolue, où toutes les disciplines engineering accèdent aux mêmes données, versions et métadonnées, tout en permettant à chacune de travailler dans son environnement d'authoring spécifique (CATIA Magic pour SYS, outils SW pour développement logiciel, outils HW pour conception électronique).

## Architecture Fonctionnelle (F)

L'architecture fonctionnelle définit les capacités métier nécessaires pour orchestrer les requirements dans un contexte de développement produit automobile.

### Capacités Fonctionnelles Clés

**Gestion Centralisée des Requirements**  
Le système doit permettre la création, la modification et la suppression des exigences dans un référentiel unique accessible à toutes les disciplines. Chaque exigence possède un identifiant unique, une version, un statut (draft, approved, validated, obsolete), et des métadonnées de traçabilité (auteur, date, justification).

**Synchronisation Verticale**  
La synchronisation verticale assure la cohérence entre les niveaux d'abstraction : requirements système (SYS) → requirements logiciels (SW) → requirements matériels (HW). Lorsqu'une exigence système est modifiée, toutes les exigences dérivées (SW et HW) sont automatiquement notifiées et marquées pour révision. Un mécanisme de propagation des changements garantit que les impacts sont tracés et validés.

**Synchronisation Horizontale**  
La synchronisation horizontale concerne la cohérence entre disciplines au même niveau d'abstraction. Par exemple, les requirements SW et HW qui implémentent conjointement une fonctionnalité système doivent être alignés. Le système détecte les dépendances croisées et alerte les équipes en cas de conflit ou d'incohérence.

**Traçabilité End-to-End**  
Chaque requirement doit être traçable depuis son origine (besoin client, norme réglementaire) jusqu'à son implémentation (composant logiciel, circuit électronique, sous-système mécanique) et sa validation (cas de test, rapport de vérification). Cette traçabilité bidirectionnelle permet de répondre aux questions : "Pourquoi cette exigence existe-t-elle ?" et "Où est-elle implémentée ?".

**Gestion de Configuration Produit**  
Le système maintient une configuration produit cohérente à tout instant, associant versions des requirements, versions des designs, et versions des composants réutilisés. Les baselines (configurations figées à un instant T) permettent de geler une version pour validation, production ou archivage.

**Workflow de Validation**  
Les exigences suivent un workflow d'approbation impliquant les parties prenantes (product owner, architecte système, responsables SW/HW, qualité). Les transitions d'état sont contrôlées par des règles métier (ex : une exigence ne peut passer en "approved" que si elle est liée à au moins un cas de test).

## Architecture Logique (L)

L'architecture logique décrit les composants logiciels et leurs interactions, indépendamment des technologies d'implémentation.

### Composants Logiques

**Requirements Repository (Référentiel Central)**  
Le référentiel central stocke l'ensemble des exigences dans une base de données relationnelle ou graphe. Chaque exigence est modélisée comme une entité avec attributs (ID, titre, description, type, priorité, statut, version) et relations (parent-child, implements, validates, conflicts-with). Le référentiel expose des APIs REST/GraphQL pour accès programmatique.

**Synchronization Engine (Moteur de Synchronisation)**  
Le moteur de synchronisation utilise le pattern **Change Data Capture (CDC)** pour détecter les modifications dans les outils d'authoring (CATIA Magic, IDE SW, outils HW) et les propager vers le référentiel central. Il maintient un journal de transactions pour garantir la cohérence ACID (Atomicity, Consistency, Isolation, Durability). En cas de conflit (deux utilisateurs modifient la même exigence simultanément), le moteur applique des règles de résolution (last-write-wins, merge automatique, ou escalade manuelle).

**Traceability Matrix Generator (Générateur de Matrice de Traçabilité)**  
Ce composant génère automatiquement des matrices de traçabilité multi-niveaux : SYS-to-SW, SYS-to-HW, SW-to-Test, HW-to-Validation. Il analyse les relations entre exigences et produit des rapports visuels (matrices, graphes de dépendances) pour audits, revues de design, et conformité réglementaire.

**Impact Analysis Module (Module d'Analyse d'Impact)**  
Lorsqu'une exigence est modifiée, ce module calcule l'impact en cascade sur toutes les exigences dépendantes, les designs associés, et les tests liés. Il génère des alertes et des rapports d'impact pour les équipes concernées, permettant une prise de décision éclairée avant validation du changement.

**Workflow Orchestrator (Orchestrateur de Workflow)**  
L'orchestrateur gère les workflows d'approbation, de révision et de validation. Il s'intègre avec les systèmes de notification (email, Slack, Teams) pour alerter les parties prenantes. Il maintient un historique complet des transitions d'état et des décisions prises.

**Integration Adapters (Adaptateurs d'Intégration)**  
Des adaptateurs spécifiques connectent le référentiel central aux outils d'authoring :
- **CATIA Magic Adapter** : Synchronise les exigences système modélisées en SysML/UML
- **SW Development Adapter** : Intègre avec Jira, Azure DevOps, ou systèmes ALM pour requirements SW
- **HW Design Adapter** : Connecte avec outils EDA (Electronic Design Automation) pour requirements HW
- **PLM Adapter** : Interface avec 3DExperience ou Windchill pour gestion de configuration produit

**Reporting & Analytics Dashboard (Tableau de Bord)**  
Interface web permettant de visualiser en temps réel l'état des requirements (couverture, statuts, tendances), les métriques de qualité (taux de traçabilité, nombre de conflits, délai de résolution), et les KPIs projet (vélocité, risques, prédictions de retard).

### Flux de Données

**Création d'Exigence**  
Un ingénieur système crée une exigence dans CATIA Magic → L'adaptateur détecte la création via CDC → L'exigence est insérée dans le référentiel central → Le moteur de synchronisation notifie les équipes SW et HW → Les ingénieurs SW/HW créent des exigences dérivées dans leurs outils → Les adaptateurs propagent ces exigences vers le référentiel → La matrice de traçabilité est mise à jour automatiquement.

**Modification d'Exigence**  
Un ingénieur SW modifie une exigence logicielle → L'adaptateur détecte la modification → Le moteur de synchronisation vérifie les dépendances → Le module d'analyse d'impact identifie les exigences système et HW affectées → Des alertes sont envoyées aux responsables → Un workflow de révision est déclenché → Après approbation, la modification est propagée et la version est incrémentée.

**Validation et Baseline**  
Lorsqu'un jalon projet est atteint, le product owner déclenche une création de baseline → Le système fige toutes les exigences approuvées avec leurs versions → Une configuration produit cohérente est générée (SYS v2.1 + SW v1.5 + HW v3.0) → Cette baseline est archivée et devient immuable → Les équipes peuvent continuer à travailler sur la version suivante sans affecter la baseline.

## Architecture Technique (T)

L'architecture technique spécifie les technologies, infrastructures et patterns d'implémentation.

### Stack Technologique

**Référentiel Central**  
- **Base de données** : PostgreSQL avec extension pg_partman pour partitionnement par projet/version, ou Neo4j pour modèle graphe si relations complexes
- **Schéma** : Tables requirements, relationships, versions, baselines, workflows, audit_logs
- **APIs** : REST via FastAPI (Python) ou Express (Node.js), GraphQL via Apollo Server pour requêtes flexibles
- **Authentification** : OAuth 2.0 + JWT, intégration SSO entreprise (LDAP/Active Directory)

**Moteur de Synchronisation**  
- **CDC** : Debezium (open-source) ou AWS DMS pour capture changements en temps réel
- **Message Broker** : Apache Kafka pour streaming événements, garantie livraison exactly-once
- **Event Processing** : Apache Flink ou Kafka Streams pour transformations et enrichissements
- **Conflict Resolution** : Algorithmes CRDT (Conflict-free Replicated Data Types) ou Operational Transformation

**Adaptateurs d'Intégration**  
- **CATIA Magic** : API REST/SOAP fournie par Dassault Systèmes, polling périodique ou webhooks
- **Codebeamer** : API REST native, support webhooks pour notifications push
- **3DExperience** : ENOVIA Web Services, intégration via connecteurs certifiés
- **Jira/Azure DevOps** : APIs REST standard, plugins disponibles pour synchronisation bidirectionnelle

**Infrastructure**  
- **Cloud** : AWS (RDS pour DB, EKS pour Kubernetes, S3 pour archivage), Azure, ou GCP
- **Containerisation** : Docker pour packaging, Kubernetes pour orchestration et scalabilité
- **CI/CD** : GitLab CI ou GitHub Actions pour déploiement automatisé
- **Monitoring** : Prometheus + Grafana pour métriques, ELK Stack (Elasticsearch, Logstash, Kibana) pour logs
- **Backup** : Snapshots quotidiens, réplication multi-région pour disaster recovery

**Sécurité**  
- **Encryption** : AES-256 pour données au repos, TLS 1.3 pour données en transit
- **Access Control** : RBAC (Role-Based Access Control) avec granularité par projet/discipline
- **Audit** : Logs immuables de toutes opérations (création, modification, suppression, accès)
- **Compliance** : ISO 27001, SOC 2, GDPR (données personnelles ingénieurs), ITAR si export-controlled

### Déploiement et Scalabilité

**Architecture Microservices**  
- Service Requirements Management (CRUD exigences)
- Service Synchronization (CDC, event processing)
- Service Traceability (matrices, graphes)
- Service Workflow (approbations, notifications)
- Service Reporting (analytics, dashboards)

**Scalabilité Horizontale**  
- Load balancing via NGINX ou AWS ALB
- Auto-scaling Kubernetes basé sur CPU/mémoire
- Sharding base de données par projet ou discipline
- Cache distribué Redis pour requêtes fréquentes

**Performance**  
- Indexation optimisée (B-tree pour IDs, GIN pour full-text search)
- Matérialisation des matrices de traçabilité (recalcul incrémental)
- Pagination et lazy loading pour grandes listes
- Compression données (gzip) pour réduire latence réseau

## Avantages du Scénario Centralisé

**Cohérence Absolue**  
Une seule version de vérité garantit qu'il n'existe aucune divergence entre disciplines. Tous les ingénieurs voient exactement les mêmes exigences, versions et statuts.

**Traçabilité Complète**  
La centralisation permet une traçabilité bidirectionnelle exhaustive, essentielle pour audits, conformité réglementaire (ISO 26262 pour sécurité fonctionnelle automobile), et analyse de risques.

**Simplicité de Gouvernance**  
Un seul système à administrer, un seul ensemble de règles de gouvernance, un seul point de contrôle pour accès et permissions.

**Analyse d'Impact Puissante**  
Toutes les données étant centralisées, l'analyse d'impact est immédiate et complète, permettant de prédire les conséquences de tout changement avant validation.

**Optimisation Réutilisation Composants**  
Le référentiel central facilite la recherche et la réutilisation de composants existants (SW libraries, HW modules, SYS patterns), accélérant le développement et réduisant les coûts.

## Inconvénients et Limitations

**Point de Défaillance Unique (SPOF)**  
Si le référentiel central tombe en panne, toutes les disciplines sont bloquées. Mitigation : haute disponibilité (multi-AZ, réplication), disaster recovery plan.

**Latence de Synchronisation**  
Même avec CDC, il existe un délai (quelques secondes à minutes) entre modification dans outil d'authoring et propagation. Peut causer des conflits si deux ingénieurs travaillent simultanément sur exigences liées.

**Complexité d'Intégration**  
Connecter multiples outils hétérogènes (CATIA Magic, Codebeamer, outils HW propriétaires) nécessite développement d'adaptateurs spécifiques, maintenance continue, et gestion de versions d'APIs.

**Coût d'Implémentation Élevé**  
Infrastructure cloud, licences PLM, développement adaptateurs, formation équipes : investissement initial significatif (estimé 500k€ - 2M€ selon taille organisation).

**Résistance au Changement**  
Les équipes habituées à travailler en silos peuvent résister à la centralisation, perçue comme perte d'autonomie. Nécessite conduite du changement, formation, et démonstration de valeur ajoutée.

**Scalabilité Limitée pour Très Grandes Organisations**  
Au-delà de 1000 ingénieurs travaillant simultanément, la base de données centralisée peut devenir un goulot d'étranglement. Nécessite sharding, caching avancé, ou migration vers architecture distribuée.

## Applicabilité au Contexte Produit

Pour le développement de véhicules connectés électriques/hybrides avec réutilisation de composants et délai de 18 mois, le scénario centralisé est **fortement recommandé** car :

- **Délai serré** : La centralisation accélère la collaboration et réduit les itérations de réconciliation entre disciplines.
- **Réutilisation composants** : Le référentiel central facilite la recherche et l'intégration de composants existants.
- **Complexité produit** : Véhicules connectés impliquent forte interdépendance SYS-SW-HW (connectivité, batterie, ADAS), nécessitant traçabilité rigoureuse.
- **Conformité réglementaire** : Industrie automobile exige traçabilité complète (ISO 26262, UNECE R155 cybersécurité), plus facile avec centralisation.

**Risques spécifiques** : Si l'organisation n'a jamais utilisé de PLM centralisé, la courbe d'apprentissage peut retarder le projet. Recommandation : déploiement par phases (pilote sur un sous-système, puis généralisation).
