# Scénario 2 : Architecture Fédérée avec Data Virtualization

## Vue d'Ensemble

Le scénario d'architecture fédérée adopte une approche décentralisée où chaque discipline (SYS, SW, HW) conserve son propre référentiel de requirements dans son outil d'authoring préféré, tout en maintenant une **vue unifiée virtuelle** via une couche de **Data Virtualization**. Cette architecture s'appuie sur un **Enterprise Service Bus (ESB)** pour orchestrer la synchronisation et un **Master Data Management (MDM)** pour gérer les données maîtres partagées (composants réutilisables, nomenclatures, interfaces).

L'objectif est de préserver l'**agilité et l'autonomie** de chaque discipline tout en garantissant la **cohérence globale** via des mécanismes de synchronisation événementielle et de réconciliation périodique. Contrairement au scénario centralisé, il n'existe pas de référentiel physique unique, mais une **Single Source of Truth logique** construite dynamiquement par agrégation.

## Architecture Fonctionnelle (F)

L'architecture fonctionnelle définit les capacités métier permettant d'orchestrer les requirements dans un contexte décentralisé.

### Capacités Fonctionnelles Clés

**Gestion Décentralisée des Requirements**  
Chaque discipline gère ses exigences dans son outil natif : CATIA Magic pour SYS, Codebeamer ou Jira pour SW, outils EDA pour HW. Les ingénieurs travaillent dans leur environnement familier sans friction. Les exigences sont stockées localement avec métadonnées standardisées (ID global unique, version, statut, discipline owner).

**Synchronisation Événementielle**  
La synchronisation repose sur un modèle **publish-subscribe** via ESB. Lorsqu'une exigence est créée, modifiée ou supprimée dans un référentiel local, un événement est publié sur le bus. Les disciplines abonnées reçoivent l'événement et mettent à jour leurs vues locales ou déclenchent des workflows de révision. La synchronisation est **asynchrone** et **éventuellement cohérente** (eventual consistency).

**Vue Unifiée Virtuelle**  
Une couche de virtualisation agrège en temps réel les données des référentiels locaux sans duplication physique. Les utilisateurs interrogent cette vue via une interface unique (web portal, API) qui traduit les requêtes en appels distribués vers les systèmes sources, fusionne les résultats, et présente une vue cohérente. Cette approche évite la duplication mais dépend de la disponibilité des systèmes sources.

**Master Data Management (MDM)**  
Un référentiel MDM centralisé gère les données maîtres partagées : catalogue de composants réutilisables, définitions d'interfaces (SW-HW, SYS-SW), taxonomies standardisées (types d'exigences, priorités, statuts). Le MDM applique des règles de gouvernance pour garantir cohérence des métadonnées à travers disciplines.

**Traçabilité Distribuée**  
La traçabilité est maintenue via des **liens inter-référentiels** stockés dans une base de métadonnées séparée. Par exemple, une exigence SYS dans CATIA Magic est liée à une exigence SW dans Codebeamer via un tuple (SYS_REQ_123, SW_REQ_456, "implements"). Un service de traçabilité interroge les référentiels locaux et la base de liens pour reconstruire les matrices de traçabilité à la demande.

**Réconciliation Périodique**  
Un processus batch nocturne ou hebdomadaire vérifie la cohérence globale : détecte les exigences orphelines (non liées), les conflits de versions, les incohérences de statuts. Un rapport de réconciliation est généré et envoyé aux responsables pour correction manuelle ou automatisée.

**Workflow Collaboratif**  
Les workflows d'approbation traversent les disciplines via l'ESB. Par exemple, une exigence système doit être approuvée par l'architecte SYS, puis validée par les responsables SW et HW. Chaque étape déclenche une notification et une tâche dans l'outil local de la discipline concernée.

## Architecture Logique (L)

L'architecture logique décrit les composants logiciels et leurs interactions dans un contexte fédéré.

### Composants Logiques

**Local Requirements Repositories (Référentiels Locaux)**  
Chaque discipline maintient son propre référentiel :
- **SYS Repository** : CATIA Magic avec modèles SysML, exigences système structurées
- **SW Repository** : Codebeamer ou Jira avec user stories, requirements SW, backlogs
- **HW Repository** : Outils EDA (Altium, OrCAD) ou PLM HW avec spécifications circuits, contraintes

Chaque référentiel expose une API standardisée (REST ou GraphQL) pour accès externe et publication d'événements.

**Enterprise Service Bus (ESB)**  
L'ESB (ex : MuleSoft, Apache Camel, Azure Service Bus) orchestre la communication inter-référentiels. Il implémente des patterns :
- **Publish-Subscribe** : Événements diffusés à tous abonnés intéressés
- **Request-Reply** : Requêtes synchrones pour données critiques
- **Message Transformation** : Conversion formats entre systèmes hétérogènes
- **Routing** : Acheminement intelligent basé sur règles métier

**Data Virtualization Layer (Couche de Virtualisation)**  
Une plateforme de virtualisation (ex : Denodo, Tibco Data Virtualization, Dremio) crée une vue unifiée sans duplication. Elle :
- Connecte aux référentiels locaux via adaptateurs
- Maintient un schéma virtuel unifié (modèle canonique des exigences)
- Traduit requêtes SQL/GraphQL en appels distribués
- Fusionne résultats et applique règles de cohérence (ex : résolution conflits de versions)
- Cache résultats fréquents pour performance

**Master Data Management (MDM) Hub**  
Le hub MDM (ex : Informatica MDM, SAP MDM, solution custom) gère :
- **Golden Records** : Versions maîtres des composants réutilisables
- **Taxonomies** : Listes standardisées (types exigences, priorités, disciplines)
- **Mapping Tables** : Correspondances entre identifiants locaux et IDs globaux
- **Governance Rules** : Politiques de nommage, validation, approbation

**Traceability Metadata Store (Base de Métadonnées de Traçabilité)**  
Une base de données légère (PostgreSQL, MongoDB) stocke uniquement les liens entre exigences :
- Table `links` : (source_repo, source_id, target_repo, target_id, link_type, created_at, created_by)
- Indexation optimisée pour requêtes de traçabilité (graphe de dépendances)
- APIs pour création, modification, suppression de liens

**Reconciliation Service (Service de Réconciliation)**  
Un service batch (Python/Java) exécuté périodiquement :
- Interroge tous référentiels locaux et la base de liens
- Détecte incohérences (exigences supprimées mais liens restants, versions désynchronisées)
- Génère rapports avec recommandations de correction
- Peut déclencher workflows de résolution automatique (ex : suppression liens orphelins après confirmation)

**Unified Portal (Portail Unifié)**  
Interface web (React, Angular) offrant :
- Vue consolidée des exigences toutes disciplines
- Recherche globale full-text
- Visualisation matrices de traçabilité
- Dashboards analytics (couverture, statuts, métriques qualité)
- Accès direct aux outils locaux via deep links

**Event Processing Engine (Moteur de Traitement d'Événements)**  
Un moteur CEP (Complex Event Processing) comme Apache Flink ou Kafka Streams :
- Consomme événements de l'ESB
- Applique règles métier (ex : si exigence SYS modifiée, notifier équipes SW/HW dépendantes)
- Enrichit événements avec contexte (historique, dépendances)
- Déclenche actions automatisées (création tâches, envoi notifications)

### Flux de Données

**Création d'Exigence Système**  
Ingénieur SYS crée exigence dans CATIA Magic → CATIA Magic publie événement `REQ_CREATED` sur ESB → ESB route événement vers équipes SW/HW abonnées → Notifications créées dans Codebeamer et outil HW → Ingénieurs SW/HW créent exigences dérivées → Liens de traçabilité enregistrés dans Metadata Store → Vue virtuelle mise à jour automatiquement.

**Modification d'Exigence Logicielle**  
Ingénieur SW modifie exigence dans Codebeamer → Codebeamer publie événement `REQ_UPDATED` → Event Processing Engine détecte dépendances via Metadata Store → Alertes envoyées aux ingénieurs SYS et HW concernés → Workflow de révision déclenché dans outils locaux → Après approbations, événement `REQ_APPROVED` publié → Metadata Store met à jour version et statut du lien.

**Requête de Traçabilité**  
Utilisateur interroge portail unifié : "Afficher toutes exigences HW implémentant SYS_REQ_123" → Portail envoie requête à Data Virtualization Layer → Virtualisation interroge Metadata Store pour liens → Récupère détails exigences HW depuis référentiel HW → Fusionne résultats et retourne matrice de traçabilité → Portail affiche avec liens vers outils sources.

**Réconciliation Nocturne**  
Service de réconciliation s'exécute à 2h du matin → Interroge tous référentiels locaux (SYS, SW, HW) → Compare avec Metadata Store → Détecte 15 liens orphelins (exigences supprimées) et 3 conflits de versions → Génère rapport PDF → Envoie email aux responsables qualité → Crée tickets Jira pour résolution manuelle.

## Architecture Technique (T)

L'architecture technique spécifie les technologies et infrastructures pour implémentation fédérée.

### Stack Technologique

**Référentiels Locaux**  
- **SYS** : CATIA Magic (Dassault Systèmes), API REST via 3DExperience
- **SW** : Codebeamer (PTC) avec API REST native, ou Jira avec REST API v3
- **HW** : Altium 365 API, ou intégration custom avec outils EDA via scripts Python

**Enterprise Service Bus**  
- **Options** : Apache Kafka (open-source, haute performance), MuleSoft Anypoint (commercial, riche en connecteurs), Azure Service Bus (cloud-native)
- **Protocoles** : AMQP, MQTT pour IoT (si véhicules connectés envoient télémétrie), HTTP/REST
- **Sérialisation** : Avro ou Protobuf pour schémas évolutifs, JSON pour simplicité

**Data Virtualization**  
- **Plateforme** : Denodo (leader marché), Dremio (open-source, optimisé analytics), ou Presto/Trino (requêtes SQL distribuées)
- **Connecteurs** : JDBC pour bases relationnelles, REST pour APIs, connecteurs spécifiques pour CATIA Magic, Codebeamer
- **Cache** : Redis pour résultats fréquents, TTL configurable par type de données

**Master Data Management**  
- **Solution** : Informatica MDM, ou solution lightweight custom (PostgreSQL + APIs FastAPI)
- **Schéma** : Tables components, interfaces, taxonomies, mappings
- **Synchronisation** : Bidirectionnelle avec référentiels locaux via ESB

**Metadata Store**  
- **Base de données** : PostgreSQL avec extension pg_trgm pour recherche floue, ou Neo4j pour requêtes graphe complexes
- **Schéma** : Graphe de dépendances (nœuds = exigences, arêtes = liens)
- **APIs** : GraphQL pour requêtes flexibles de traçabilité

**Event Processing**  
- **Moteur** : Apache Flink pour traitement stateful complexe, ou Kafka Streams pour simplicité
- **Règles** : Définies en code (Java/Python) ou via DSL (Domain-Specific Language)

**Infrastructure**  
- **Cloud** : Architecture multi-cloud possible (CATIA Magic sur Azure, Codebeamer sur AWS, ESB sur GCP)
- **Containerisation** : Docker + Kubernetes pour composants custom (portail, réconciliation)
- **CI/CD** : Jenkins ou GitLab CI pour déploiement adaptateurs et services
- **Monitoring** : Datadog ou New Relic pour observabilité distribuée, tracing avec OpenTelemetry

**Sécurité**  
- **Authentification** : SSO fédéré (SAML 2.0 ou OpenID Connect) pour accès unifié
- **Autorisation** : Politiques ABAC (Attribute-Based Access Control) pour contrôle granulaire inter-disciplines
- **Encryption** : TLS 1.3 pour communications ESB, chiffrement au repos dans chaque référentiel local
- **Audit** : Logs distribués agrégés dans SIEM (Splunk, ELK) pour conformité

### Déploiement et Scalabilité

**Architecture Distribuée**  
- Chaque référentiel local scale indépendamment selon besoins discipline
- ESB scale horizontalement (partitionnement topics Kafka par discipline)
- Data Virtualization scale via ajout nœuds workers (Dremio clusters)
- Metadata Store répliqué pour haute disponibilité

**Résilience**  
- **Tolérance aux pannes** : Si référentiel SW indisponible, SYS et HW continuent à fonctionner (dégradation gracieuse)
- **Circuit Breaker** : Data Virtualization détecte référentiels lents/défaillants et retourne données partielles avec avertissement
- **Retry Policies** : ESB réessaie livraison événements avec backoff exponentiel

**Performance**  
- **Latence** : Synchronisation asynchrone (secondes à minutes) acceptable pour cohérence éventuelle
- **Débit** : ESB Kafka gère millions d'événements/jour
- **Cache** : 80% requêtes portail servies depuis cache Redis (latence <10ms)

## Avantages du Scénario Fédéré

**Autonomie des Disciplines**  
Chaque équipe conserve son outil préféré et ses processus, réduisant résistance au changement et courbe d'apprentissage.

**Agilité et Itération Propre**  
Les équipes SW peuvent itérer rapidement (sprints agiles) sans attendre synchronisation complète avec SYS/HW. Cohérence assurée par réconciliation périodique.

**Résilience et Tolérance aux Pannes**  
Pas de point de défaillance unique : si un référentiel tombe, les autres continuent. Vue virtuelle peut retourner données partielles.

**Scalabilité Indépendante**  
Chaque discipline scale selon ses besoins (équipe SW peut avoir 500 ingénieurs, HW 50) sans impacter les autres.

**Flexibilité Technologique**  
Possibilité d'utiliser meilleurs outils de chaque catégorie (CATIA Magic pour SYS, Codebeamer pour SW, Altium pour HW) sans compromis.

**Coût Incrémental**  
Pas besoin de migrer toutes données vers nouveau système : réutilisation investissements existants (licences, formations).

## Inconvénients et Limitations

**Cohérence Éventuelle**  
La synchronisation asynchrone implique délais (secondes à minutes) pendant lesquels disciplines ont vues légèrement différentes. Peut causer conflits si changements simultanés.

**Complexité de Gouvernance**  
Multiples systèmes à administrer, règles de gouvernance à harmoniser, risque de divergence si non strictement contrôlé.

**Traçabilité Partielle**  
Si un référentiel local est indisponible, la traçabilité complète ne peut être reconstruite. Dépendance à disponibilité de tous systèmes pour vue globale.

**Coût de Maintenance Élevé**  
Multiples adaptateurs à maintenir, versions d'APIs à suivre, compatibilité à tester. Équipe DevOps dédiée nécessaire.

**Performance Requêtes Complexes**  
Les requêtes de traçabilité multi-niveaux (SYS → SW → HW → Tests) nécessitent appels distribués, latence cumulée peut être élevée (secondes).

**Risque de Fragmentation**  
Sans discipline stricte, les équipes peuvent diverger dans interprétation des standards, créant incohérences difficiles à réconcilier.

## Applicabilité au Contexte Produit

Pour le développement de véhicules connectés électriques/hybrides avec réutilisation de composants et délai de 18 mois, le scénario fédéré est **adapté sous conditions** :

**Avantages spécifiques** :
- **Équipes distribuées géographiquement** : Si SYS en France, SW en Inde, HW en Chine, chacun travaille dans son fuseau horaire avec son outil, synchronisation asynchrone acceptable.
- **Héritage d'outils existants** : Si organisation a déjà investi dans CATIA Magic, Codebeamer, et outils HW, fédération évite migration coûteuse.
- **Agilité SW** : Équipe SW peut itérer rapidement (CI/CD, sprints 2 semaines) sans attendre cycles plus longs SYS/HW.

**Risques spécifiques** :
- **Délai 18 mois serré** : Cohérence éventuelle peut causer retards si conflits fréquents nécessitent réconciliations manuelles.
- **Conformité réglementaire** : Traçabilité partielle (si référentiel indisponible) peut poser problème pour audits ISO 26262.
- **Complexité produit** : Véhicules connectés avec forte interdépendance SYS-SW-HW peuvent souffrir de latence synchronisation.

**Recommandation** : Scénario fédéré adapté si organisation mature avec forte culture DevOps, équipes distribuées, et tolérance à cohérence éventuelle. Sinon, privilégier scénario centralisé.
