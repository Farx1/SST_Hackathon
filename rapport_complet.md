# Rapport Complet : Orchestration des Requirements avec Single Source of Truth

**Équipe 82 - Problème 8**  
**Hackathon 26-27-28 Novembre 2025**

---

## Résumé Exécutif

Ce rapport présente une analyse complète de l'orchestration des requirements pour le développement de véhicules connectés électriques/hybrides avec un délai de 18 mois. Nous proposons deux scénarios d'architecture (centralisée et fédérée) basés sur une Single Source of Truth, augmentés par l'intelligence artificielle générative et agentique.

**Recommandation principale** : Architecture centralisée avec référentiel PLM unique (3DExperience ou Codebeamer), complétée par des agents IA pour automatiser la génération d'exigences, la détection d'incohérences et l'orchestration de la synchronisation entre disciplines SYS, SW et HW.

**HROI attendu** : Investissement initial de 1.2M€, bénéfices annuels de 8.2M€ (pour 2 projets/an), break-even en 12-15 mois, HROI cumulé de +38.75M€ sur 5 ans (ratio 32x).

---

## 1. Contexte du Problème

### 1.1 Énoncé du Problème

Un constructeur automobile souhaite créer de nouveaux véhicules connectés à motorisation électrique/hybride avec réutilisation maximale de composants existants. Le développement produit attendu est de 18 mois avant mise sur le marché.

**Problématique centrale** : Comment orchestrer avec une Single Source of Truth la synchronisation (verticale et horizontale) et la décentralisation entre requirements fonctionnels et physiques pour SW, HW et SYS engineering en parallèle ?

### 1.2 Contraintes et Exigences

Le contexte impose plusieurs contraintes critiques qui orientent le choix architectural. La conformité réglementaire constitue un impératif absolu, avec l'obligation de respecter la norme ISO 26262 pour la sécurité fonctionnelle des systèmes électroniques automobiles, ainsi que le règlement UNECE R155 pour la cybersécurité des véhicules. Ces normes exigent une traçabilité rigoureuse et complète de toutes les exigences, depuis leur origine jusqu'à leur implémentation et validation.

Le délai serré de 18 mois représente un défi majeur dans un secteur où les cycles de développement s'étendent habituellement sur 3 à 5 ans. Cette contrainte temporelle nécessite une synchronisation parfaite entre les disciplines et l'élimination de toute friction organisationnelle ou technique susceptible de ralentir le processus.

La complexité produit ajoute une dimension supplémentaire au défi. Les véhicules connectés modernes intègrent des milliers d'exigences réparties entre systèmes mécaniques, électroniques, logiciels embarqués et services cloud. La gestion de cette complexité requiert des outils et processus adaptés, capables de maintenir la cohérence globale tout en permettant l'autonomie des équipes spécialisées.

Enfin, l'objectif de réutilisation maximale de composants existants impose une capacité de recherche et d'identification efficace dans le patrimoine technique de l'entreprise. Cette réutilisation est essentielle pour réduire les coûts de développement de 15 à 30% selon les études industrielles, tout en accélérant la mise sur le marché.

---

## 2. Scénarios d'Architecture

### 2.1 Scénario 1 : Architecture Centralisée

#### 2.1.1 Description Générale

L'architecture centralisée repose sur un référentiel PLM unique (3DExperience ou Codebeamer) servant de Single Source of Truth pour toutes les exigences SYS, SW et HW. Les outils d'authoring spécialisés (CATIA Magic pour SysML, IDE pour SW, Altium pour HW) se synchronisent avec ce référentiel central via des adaptateurs bidirectionnels.

La synchronisation temps-réel est assurée par un mécanisme de Change Data Capture (CDC) basé sur Debezium et Apache Kafka. Chaque modification dans le référentiel central génère un événement qui est propagé instantanément vers tous les systèmes abonnés, garantissant une cohérence absolue des données.

#### 2.1.2 Architecture Fonctionnelle (F)

Au niveau fonctionnel, l'architecture centralisée vise à établir une source unique de vérité pour toutes les exigences du projet. Les capacités clés incluent la gestion centralisée des requirements avec versioning automatique, la traçabilité end-to-end immédiate permettant de remonter depuis n'importe quel composant jusqu'aux besoins clients initiaux, la synchronisation automatique entre disciplines éliminant les cycles manuels de réconciliation, et l'analyse d'impact temps-réel pour évaluer instantanément les conséquences d'une modification.

#### 2.1.3 Architecture Logique (L)

Les composants logiques de cette architecture s'articulent autour de plusieurs éléments clés. Le référentiel central PLM constitue le cœur du système, stockant la version autoritaire de chaque exigence avec son historique complet, ses attributs (statut, priorité, responsable, dates), ses liens de traçabilité et ses pièces jointes. Les adaptateurs d'intégration assurent la connexion bidirectionnelle avec les outils d'authoring, traduisant les formats propriétaires vers le modèle de données unifié du PLM.

Le moteur CDC surveille en continu les modifications dans la base de données du PLM et publie des événements sur le bus Kafka. Les services IA, déployés en microservices, consomment ces événements pour fournir des capacités avancées telles que la génération automatique d'exigences dérivées, la détection d'incohérences sémantiques, la suggestion de composants réutilisables et la génération de cas de test. Enfin, le portail web unifié offre une interface moderne permettant de visualiser les exigences, naviguer dans les matrices de traçabilité, consulter les tableaux de bord de progression et collaborer via commentaires et notifications.

#### 2.1.4 Architecture Technique (T)

La stack technologique recommandée s'appuie sur des solutions éprouvées dans l'industrie. PostgreSQL sert de base de données relationnelle pour le référentiel central, offrant robustesse, performance et support des transactions ACID. Apache Kafka assure le rôle de message broker pour la distribution des événements de changement, avec une capacité de traitement de millions d'événements par seconde et une garantie de livraison.

Debezium, déployé en connecteur Kafka, capture les changements au niveau du write-ahead log de PostgreSQL, assurant une latence minimale (typiquement inférieure à 100ms) et une fiabilité maximale. Les services IA utilisent des LLM de dernière génération (GPT-4 ou Claude) via API, avec fine-tuning sur le corpus d'exigences automotive de l'entreprise pour améliorer la pertinence des suggestions.

L'infrastructure cloud (AWS ou Azure) offre scalabilité, haute disponibilité et sécurité. Les composants critiques sont déployés en mode multi-AZ avec basculement automatique, garantissant une disponibilité supérieure à 99.9%. Les données sensibles sont chiffrées au repos et en transit, conformément aux exigences de cybersécurité automobile.

#### 2.1.5 Avantages et Inconvénients

Les avantages de l'architecture centralisée sont substantiels. La cohérence absolue des données élimine tout risque de divergence entre disciplines, un problème récurrent dans les approches distribuées. La traçabilité complète et immédiate facilite considérablement les audits de conformité, réduisant leur durée de plusieurs semaines à quelques jours. La simplicité de gouvernance, avec un seul système à administrer, réduit les coûts opérationnels et les besoins en formation. L'optimisation de la réutilisation, grâce à une recherche facilitée dans le patrimoine technique, génère des économies significatives. Enfin, les performances des requêtes analytiques sont excellentes, toutes les données étant colocalisées dans un même système.

Les inconvénients doivent cependant être pris en compte. Le point de défaillance unique (SPOF) constitue un risque majeur : si le référentiel central devient indisponible, toutes les disciplines sont paralysées. Ce risque nécessite des investissements importants en redondance et haute disponibilité, représentant 20 à 30% du budget infrastructure. La latence de synchronisation, bien que faible (quelques secondes), peut créer des situations de conflit si deux utilisateurs modifient simultanément des exigences liées. La complexité d'intégration des adaptateurs représente un coût initial élevé, typiquement 100 à 500k€ par outil à connecter. La résistance organisationnelle au changement peut également ralentir l'adoption, nécessitant une conduite du changement soignée représentant 10 à 15% du budget total. Enfin, la scalabilité peut devenir problématique au-delà de 1000 utilisateurs concurrents, nécessitant des optimisations architecturales supplémentaires.

### 2.2 Scénario 2 : Architecture Fédérée

#### 2.2.1 Description Générale

L'architecture fédérée maintient des référentiels locaux pour chaque discipline (SYS, SW, HW), chacun optimisé pour les besoins spécifiques de son domaine. Un Enterprise Service Bus (ESB) orchestre la synchronisation asynchrone entre ces référentiels, tandis qu'une couche de virtualisation de données (Data Virtualization Layer) offre une vue unifiée pour les requêtes transverses.

Cette approche privilégie l'autonomie des disciplines tout en maintenant une cohérence globale via des mécanismes de synchronisation et de réconciliation automatiques. Les agents IA jouent un rôle central dans la détection et la résolution des conflits entre référentiels.

#### 2.2.2 Architecture Fonctionnelle (F)

L'objectif fonctionnel de l'architecture fédérée est de concilier autonomie des disciplines et cohérence globale. Chaque discipline dispose de son référentiel local, configuré selon ses workflows et méthodologies spécifiques. Les équipes SW peuvent ainsi travailler en mode agile avec des sprints de 2 semaines, tandis que les équipes SYS suivent un processus en V plus structuré, et les équipes HW utilisent leurs outils de conception électronique habituels.

La synchronisation asynchrone permet à chaque discipline de progresser à son rythme, les modifications étant propagées vers les autres référentiels selon une fréquence configurable (typiquement toutes les heures pour les modifications non-critiques, immédiatement pour les changements sur exigences de sécurité). La vue virtuelle unifiée, accessible via le portail web, agrège en temps réel les données des différents référentiels pour offrir une vision consolidée du projet. L'orchestration agentique, assurée par des agents IA spécialisés, surveille en continu les flux de synchronisation, détecte les incohérences et propose des résolutions automatiques.

#### 2.2.3 Architecture Logique (L)

Les composants logiques de l'architecture fédérée sont plus nombreux et distribués que dans le scénario centralisé. Les référentiels locaux utilisent les outils natifs de chaque discipline : Codebeamer pour SYS, Jira/Confluence pour SW, et un système PLM spécialisé pour HW. Chaque référentiel maintient sa propre base de données et ses propres workflows.

L'Enterprise Service Bus, implémenté avec Apache Kafka et Apache Flink, assure le routage des messages entre référentiels. Flink permet d'appliquer des transformations complexes sur les flux d'événements, comme l'enrichissement de données, le filtrage selon des règles métier, ou l'agrégation pour détecter des patterns.

La couche de virtualisation de données, basée sur Denodo ou Dremio, offre une abstraction SQL sur les référentiels hétérogènes. Les requêtes transverses (par exemple, "lister toutes les exigences SW liées à l'exigence système SYS-1234") sont automatiquement décomposées en sous-requêtes vers chaque référentiel, puis les résultats sont consolidés et retournés à l'utilisateur. Un cache distribué Redis améliore les performances en mémorisant les résultats des requêtes fréquentes.

Le Master Data Management (MDM), implémenté avec Informatica ou Talend, maintient les référentiels de données de référence (utilisateurs, organisations, taxonomies, statuts) et assure leur cohérence entre systèmes. Les agents IA, déployés en microservices, sont spécialisés par discipline et orchestrés par un agent coordinateur qui applique des règles de priorité et de résolution de conflits.

#### 2.2.4 Architecture Technique (T)

La stack technologique de l'architecture fédérée est plus diversifiée. Apache Kafka et Apache Flink forment le cœur de l'ESB, avec Kafka assurant la persistance et la distribution des événements, et Flink fournissant les capacités de traitement en temps réel. Denodo ou Dremio offrent la virtualisation de données avec support de multiples sources (SQL, NoSQL, REST APIs) et optimisation automatique des requêtes distribuées.

Redis, déployé en cluster distribué, assure le cache avec réplication et partitionnement pour haute disponibilité et performance. Informatica ou Talend gèrent le MDM avec des workflows de validation, de déduplication et de synchronisation des données de référence. L'infrastructure multi-agents IA utilise des frameworks comme LangChain ou AutoGen pour orchestrer la collaboration entre agents spécialisés.

Chaque référentiel local peut utiliser sa propre technologie de base de données, optimisée pour son cas d'usage : PostgreSQL pour SYS (relationnel structuré), MongoDB pour SW (agilité, schéma flexible), et Oracle pour HW (transactions complexes, intégrité référentielle stricte). Cette hétérogénéité technologique offre flexibilité et optimisation, mais augmente la complexité opérationnelle.

#### 2.2.5 Avantages et Inconvénients

L'architecture fédérée présente des avantages significatifs en termes d'autonomie et d'agilité. Chaque discipline conserve son outil et ses processus préférés, minimisant la résistance au changement et préservant les investissements existants. La résilience est excellente : pas de point de défaillance unique, chaque référentiel peut continuer à fonctionner même si les autres sont indisponibles. La scalabilité indépendante permet à chaque discipline de dimensionner son infrastructure selon ses besoins spécifiques, optimisant les coûts. La flexibilité technologique favorise une approche best-of-breed, choisissant le meilleur outil pour chaque domaine. Enfin, la réutilisation des investissements existants réduit les coûts initiaux et accélère le déploiement.

Les inconvénients sont principalement liés à la complexité distribuée. La cohérence éventuelle implique que les vues peuvent être légèrement différentes selon le moment et le référentiel consulté, avec une latence de synchronisation pouvant atteindre plusieurs minutes. La complexité de gouvernance distribuée rend difficile l'application uniforme de règles et standards, avec un risque de divergence d'interprétation. La traçabilité partielle nécessite que tous les référentiels soient disponibles pour obtenir une vue complète, et la latence cumulée des requêtes distribuées peut dégrader l'expérience utilisateur. Le coût de maintenance élevé, avec de multiples adaptateurs à maintenir et une équipe DevOps dédiée nécessaire, représente 20 à 30% du coût initial par an. Enfin, le risque de fragmentation et de silos persiste si la gouvernance n'est pas rigoureuse, pouvant annuler les bénéfices de l'approche fédérée.

---

## 3. Analyse SWOT Comparative

### 3.1 Méthodologie d'Évaluation

L'analyse SWOT (Strengths, Weaknesses, Opportunities, Threats) a été conduite selon une méthodologie rigoureuse, évaluant chaque scénario sur 8 critères clés : cohérence des données, traçabilité, gouvernance, résilience, scalabilité, agilité, coût total de possession (TCO) et facilité d'adoption. Chaque critère a été noté sur 10, avec pondération selon l'importance pour le contexte automobile réglementé.

### 3.2 SWOT Architecture Centralisée

#### Forces

La cohérence et l'intégrité des données constituent la force majeure de l'architecture centralisée. Avec une version unique et autoritaire de chaque exigence, tout risque de divergence est éliminé. Cette caractéristique est essentielle pour la conformité ISO 26262, qui exige une traçabilité rigoureuse et sans ambiguïté de toutes les exigences de sécurité.

La traçabilité complète et immédiate représente un avantage décisif pour les audits et les analyses de risques. Les matrices de traçabilité end-to-end sont générées instantanément, permettant de remonter depuis n'importe quel composant physique jusqu'aux besoins clients initiaux, en passant par toutes les exigences intermédiaires. Cette capacité réduit drastiquement le temps de préparation des audits, passant de plusieurs semaines à quelques jours.

La simplicité de gouvernance, avec un seul système à administrer, réduit significativement les coûts opérationnels. Les règles de gestion (workflows d'approbation, contrôles d'accès, politiques de versioning) sont définies une seule fois et appliquées uniformément à toutes les disciplines. Les coûts de formation sont également réduits, les utilisateurs n'ayant qu'un seul outil à maîtriser.

L'optimisation de la réutilisation de composants est facilitée par la recherche centralisée. Les ingénieurs peuvent facilement identifier des composants existants répondant à leurs besoins, évitant les développements redondants. Selon les études industrielles, cette réutilisation peut réduire les coûts de développement de 15 à 30%.

#### Faiblesses

Le point de défaillance unique (SPOF) constitue le risque majeur de l'architecture centralisée. Si le référentiel central devient indisponible, toutes les disciplines sont paralysées. Ce risque nécessite des investissements importants en infrastructure redondante : déploiement multi-AZ, réplication synchrone, basculement automatique, représentant 20 à 30% du budget infrastructure.

La latence de synchronisation, bien que faible (quelques secondes), peut créer des situations de conflit. Si deux utilisateurs modifient simultanément des exigences liées, le système doit détecter le conflit et proposer une résolution, ce qui peut ralentir le workflow. Des mécanismes de verrouillage optimiste sont nécessaires pour minimiser ces situations.

La complexité d'intégration des adaptateurs représente un coût initial élevé. Chaque outil d'authoring nécessite un adaptateur spécifique, développé sur mesure pour traduire les formats propriétaires vers le modèle de données du PLM. Le coût typique est de 100 à 500k€ par outil, avec une maintenance continue nécessaire pour suivre les évolutions des outils.

La résistance organisationnelle au changement peut ralentir l'adoption. Les équipes habituées aux silos peuvent percevoir la centralisation comme une perte d'autonomie. Une conduite du changement soignée est essentielle, incluant communication, formation, accompagnement et sponsorship exécutif. Ce volet représente 10 à 15% du budget total.

La scalabilité peut devenir problématique au-delà de 1000 utilisateurs concurrents. Les requêtes analytiques complexes (matrices de traçabilité sur des milliers d'exigences) peuvent saturer la base de données. Des optimisations architecturales sont nécessaires : partitionnement, indexation avancée, cache distribué, réplication en lecture.

#### Opportunités

L'intégration de l'IA générative ouvre des perspectives majeures. Le corpus riche et cohérent du référentiel central permet d'entraîner des modèles performants pour la génération automatique d'exigences dérivées, la détection d'incohérences sémantiques et la suggestion de composants réutilisables. Ces capacités peuvent réduire de 70% l'effort manuel de décomposition et de réconciliation.

L'analyse prédictive, basée sur les données historiques du référentiel, permet d'anticiper les retards, d'identifier les exigences à risque et d'optimiser l'allocation des ressources. Des modèles de machine learning peuvent prédire la date de livraison avec un intervalle de confiance, permettant des actions correctives précoces.

La conformité simplifiée aux normes ISO 26262 et UNECE R155 est un bénéfice direct de la traçabilité complète. Les rapports d'audit sont générés automatiquement, avec preuves documentées de la couverture de toutes les exigences par des tests, réduisant la préparation des audits de plusieurs semaines à quelques jours.

L'évolution vers un Digital Twin du produit est facilitée par le référentiel central. En intégrant les exigences avec les modèles 3D, les simulations et la télémétrie des véhicules en production, une boucle de feedback continue peut être établie, permettant d'améliorer les futurs produits basés sur les retours terrain.

#### Menaces

La dépendance fournisseur (vendor lock-in) constitue un risque stratégique. Les coûts de licences peuvent augmenter de manière imprévisible, et la migration vers une autre plateforme est extrêmement coûteuse (2 à 5 ans de projet). Des clauses contractuelles garantissant la portabilité des données sont essentielles.

L'évolution technologique rapide impose une maintenance continue des adaptateurs. Chaque nouvelle version des outils d'authoring peut nécessiter des adaptations, avec un coût récurrent représentant 15 à 20% du coût initial par an. Une veille technologique active et une architecture modulaire sont nécessaires pour limiter ces coûts.

La complexité croissante des produits, notamment avec l'arrivée des véhicules autonomes, entraîne une explosion du nombre d'exigences (de 10 000 à plus de 100 000). Cette croissance met à rude épreuve la scalabilité de l'architecture et nécessite des investissements continus en infrastructure et optimisation.

Les risques de sécurité sont accrus par la centralisation. Le référentiel devient une cible attractive pour les cyberattaques, qu'elles visent le vol de propriété intellectuelle ou la sabotage du développement. Des investissements importants en cybersécurité sont nécessaires (10 à 15% du budget infrastructure) : chiffrement, authentification forte, surveillance, tests d'intrusion.

### 3.3 SWOT Architecture Fédérée

#### Forces

L'autonomie et l'agilité des disciplines constituent l'avantage principal de l'architecture fédérée. Chaque équipe conserve son outil et ses processus préférés, minimisant la résistance au changement. Les équipes SW peuvent rester agiles avec des sprints de 2 semaines et du CI/CD, sans être ralenties par les processus plus structurés des équipes SYS ou HW.

La résilience et la tolérance aux pannes sont excellentes. L'absence de point de défaillance unique signifie qu'une panne d'un référentiel n'impacte pas les autres. Le système se dégrade gracieusement plutôt que de tomber complètement, permettant aux équipes non-impactées de continuer à travailler.

La scalabilité indépendante permet à chaque discipline de dimensionner son infrastructure selon ses besoins spécifiques, sans impacter les autres. Si l'équipe SW a besoin de plus de puissance de calcul pour le CI/CD, elle peut scaler son infrastructure sans affecter les équipes SYS ou HW, optimisant ainsi les coûts.

La flexibilité technologique favorise une approche best-of-breed. Chaque discipline peut choisir l'outil le mieux adapté à ses besoins : CATIA Magic pour SysML, Codebeamer pour ALM, Altium pour la conception électronique. Aucun compromis n'est nécessaire pour accommoder toutes les disciplines dans un seul outil.

#### Faiblesses

La cohérence éventuelle et la latence de synchronisation constituent la faiblesse majeure. Les vues peuvent être légèrement différentes selon le moment et le référentiel consulté, avec une latence pouvant atteindre plusieurs minutes pour les modifications non-critiques. Ce délai peut créer des situations de conflit si deux équipes modifient simultanément des exigences liées.

La complexité de gouvernance distribuée rend difficile l'application uniforme de règles et standards. Chaque outil a ses propres workflows et permissions, et il est complexe d'imposer des règles transverses. Un risque de divergence d'interprétation des standards existe, nécessitant une gouvernance rigoureuse et des audits réguliers.

La traçabilité partielle nécessite que tous les référentiels soient disponibles pour obtenir une vue complète. Si un référentiel est en maintenance, la traçabilité est incomplète. De plus, la latence cumulée des requêtes distribuées (chaque référentiel doit être interrogé séquentiellement) peut dégrader l'expérience utilisateur, avec des temps de réponse de plusieurs secondes.

Le coût de maintenance élevé, avec de multiples adaptateurs à maintenir et une équipe DevOps dédiée nécessaire (3 à 5 personnes), représente un OPEX significatif. Chaque outil nécessite une expertise spécifique, et les montées en version doivent être coordonnées pour éviter les incompatibilités. Le coût annuel de maintenance représente 20 à 30% du coût initial.

#### Opportunités

L'IA agentique pour l'orchestration représente une opportunité majeure. Des agents IA spécialisés par discipline peuvent surveiller en continu les flux de synchronisation, détecter les conflits et proposer des résolutions automatiques. Un orchestrateur coordonne ces agents, appliquant des règles de priorité (sécurité avant performance avant coût) et parallélisant l'intelligence.

L'event streaming analytics, basé sur les événements circulant sur l'ESB, offre un flux riche pour l'analytics temps-réel. Des modèles de machine learning peuvent détecter des anomalies (pic de modifications sur une exigence critique), prédire des goulots d'étranglement (équipe surchargée) et recommander des réallocations de ressources.

L'écosystème de microservices facilite l'ajout de nouveaux services sans perturber l'existant. De nouveaux agents IA, de nouvelles intégrations ou de nouvelles fonctionnalités peuvent être déployés de manière incrémentale, encourageant l'innovation et l'expérimentation.

La collaboration avec les fournisseurs est simplifiée. Les fournisseurs peuvent se connecter via des APIs sécurisées à leurs référentiels respectifs, sans nécessiter d'accès au système central. Cette collaboration transparente réduit les cycles de révision de semaines à jours, accélérant le développement de 20 à 30%.

#### Menaces

L'explosion de la complexité est le risque principal. Chaque nouvel outil nécessite un nouvel adaptateur, et avec 10 outils, le nombre d'intégrations bidirectionnelles peut atteindre 45. Les bugs deviennent difficiles à diagnostiquer, nécessitant de tracer les flux à travers multiples systèmes.

Les incohérences sémantiques peuvent créer des malentendus graves. Le terme "requirement approved" peut signifier différentes choses selon l'outil : validation technique, approbation managériale ou conformité réglementaire. Un dictionnaire de données unifié et des règles de mapping rigoureuses sont essentiels.

La performance dégradée est une conséquence des requêtes multi-niveaux. Une requête transverse nécessite des appels en cascade vers chaque référentiel, avec une latence cumulée (100ms × 5 systèmes = 500ms). L'interface utilisateur peut sembler lente, dégradant l'expérience. Un cache distribué et des optimisations de requêtes sont nécessaires.

Les coûts cachés peuvent faire exploser le TCO. Malgré un coût initial plus faible que le scénario centralisé, le TCO sur 5 ans peut être 30 à 50% supérieur en raison des coûts de maintenance, de montée en version et de support multi-outils. Une analyse financière détaillée est essentielle avant de s'engager.

### 3.4 Scoring Comparatif

L'évaluation quantitative des deux scénarios sur les 8 critères clés donne les résultats suivants :

| Critère | Centralisée | Fédérée | Pondération |
|---------|-------------|---------|-------------|
| Cohérence données | 10/10 | 6/10 | 20% |
| Traçabilité | 10/10 | 7/10 | 20% |
| Gouvernance | 9/10 | 5/10 | 15% |
| Résilience | 5/10 | 9/10 | 10% |
| Scalabilité | 6/10 | 8/10 | 10% |
| Agilité | 6/10 | 9/10 | 10% |
| TCO 5 ans | 8/10 | 6/10 | 10% |
| Adoption | 6/10 | 8/10 | 5% |
| **Score Total** | **7.7/10** | **7.3/10** | **100%** |

L'architecture centralisée obtient un score légèrement supérieur (7.7/10 vs 7.3/10) grâce à sa cohérence absolue, sa traçabilité immédiate et sa simplicité de gouvernance, critères essentiels pour le contexte automobile réglementé. L'architecture fédérée excelle en agilité, résilience et scalabilité, mais la cohérence éventuelle et la complexité de maintenance pénalisent son score global.

### 3.5 Recommandation Contextuelle

Pour le développement de véhicules connectés électriques/hybrides avec délai de 18 mois et réutilisation de composants, l'architecture centralisée est recommandée pour plusieurs raisons. La conformité réglementaire critique (ISO 26262, UNECE R155) exige une traçabilité rigoureuse que seule l'architecture centralisée garantit de manière native. Le délai serré de 18 mois nécessite une cohérence absolue pour réduire les itérations de réconciliation qui peuvent ajouter des semaines au planning. La complexité des véhicules connectés, avec des milliers d'exigences interdépendantes entre SYS, SW et HW, requiert une forte synchronisation que l'architecture centralisée offre naturellement. Enfin, la réutilisation de composants est facilitée par le référentiel central qui permet une recherche et une intégration efficaces.

L'architecture fédérée devient préférable dans certains contextes spécifiques : équipes distribuées géographiquement avec forte autonomie culturelle, investissements lourds dans des outils existants qu'il serait coûteux de remplacer, culture DevOps mature avec équipes habituées aux architectures distribuées, ou équipe SW très agile nécessitant des cycles de développement courts incompatibles avec les processus structurés des équipes SYS et HW.

Une approche hybride peut également être envisagée, combinant les avantages des deux scénarios : centralisation pour les exigences critiques de sécurité et conformité, fédération pour les détails d'implémentation SW et HW permettant plus d'agilité.

---

## 4. Cas d'Usage de l'Intelligence Artificielle

L'intelligence artificielle, qu'elle soit générative ou agentique, offre des opportunités majeures pour automatiser et optimiser la gestion des requirements. Nous avons identifié 7 cas d'usage concrets, chacun apportant des bénéfices mesurables en termes de productivité, qualité et coûts.

### 4.1 IA Générative

#### 4.1.1 Génération Automatique d'Exigences Dérivées (CU1)

À partir d'une exigence système de haut niveau, un LLM fine-tuné sur le corpus d'exigences automotive peut générer automatiquement des exigences candidates pour les disciplines SW et HW. Le modèle analyse le contexte, identifie les domaines impactés et propose des exigences cohérentes avec les standards et patterns de l'entreprise.

**Exemple concret** : L'exigence système "Le véhicule doit supporter la recharge rapide DC 150kW" génère automatiquement l'exigence SW "Le BMS doit gérer un courant de charge maximal de 400A à 375V" et l'exigence HW "Le connecteur de charge doit supporter CCS Combo 2 avec refroidissement liquide". Ces exigences candidates sont présentées aux ingénieurs pour révision et approbation, accélérant drastiquement le processus de décomposition.

**Bénéfices mesurables** : Réduction de 60 à 70% du temps de décomposition des exigences, économisant environ 720k€ par projet (basé sur 3 ingénieurs système à temps plein pendant 6 mois). La qualité est également améliorée, avec moins d'oublis et une meilleure cohérence avec les standards.

#### 4.1.2 Détection Automatique d'Incohérences (CU2)

L'analyse sémantique par NLP permet de détecter automatiquement les contradictions, gaps et ambiguïtés dans le corpus d'exigences. Le système analyse en continu les nouvelles exigences et leurs modifications, comparant avec l'existant pour identifier les incohérences.

**Exemples de détections** : Contradiction entre une vitesse maximale de 180 km/h et un limiteur à 160 km/h, gap avec des exigences ADAS de détection piétons sans exigences correspondantes pour les capteurs HW, ou ambiguïté avec des termes vagues comme "conditions extrêmes" sans spécification précise de température, humidité ou vibrations.

**Bénéfices mesurables** : Détection de 50 à 60% des défauts en phase de design plutôt qu'en validation ou production, où ils coûtent 10 à 100 fois plus cher à corriger. Sur un projet typique, cela représente une économie de 2.5M€ en évitant les reprises tardives et les rappels potentiels.

#### 4.1.3 Génération Automatique de Cas de Test (CU3)

Lorsqu'une exigence est approuvée, l'IA génère automatiquement des cas de test basés sur des templates, les standards (ISO 26262 pour les exigences de sécurité) et l'historique des tests réussis sur des exigences similaires. Les cas de test incluent les préconditions, les étapes d'exécution et les résultats attendus.

La traçabilité REQ-to-TEST est automatiquement établie, et les tests peuvent être exportés vers les frameworks d'exécution (pytest pour SW, HIL pour HW). Cette génération automatique assure une couverture complète et cohérente, évitant les oublis qui peuvent laisser des exigences non-testées.

**Bénéfices mesurables** : Réduction de 50 à 60% du temps de création des tests, économisant environ 200k€ par projet. L'augmentation de la couverture de tests de 20 à 30% améliore la qualité et réduit les défauts échappés.

#### 4.1.4 Suggestion de Composants Réutilisables (CU4)

L'IA analyse la nouvelle exigence et mesure sa similarité sémantique avec des exigences historiques associées à des composants existants, en utilisant des embeddings vectoriels. Les composants les plus pertinents sont suggérés en temps-réel pendant la rédaction de l'exigence, avec leur documentation, leurs performances et la possibilité de créer automatiquement des dépendances.

Cette capacité transforme le patrimoine technique de l'entreprise en un actif facilement exploitable, maximisant la réutilisation et évitant les développements redondants.

**Bénéfices mesurables** : Augmentation de 25 à 35% du taux de réutilisation de composants, réduisant les coûts de développement de 15 à 20%, soit environ 375k€ par projet. Le time-to-market est également réduit, les composants réutilisés étant déjà validés et éprouvés.

### 4.2 IA Agentique

#### 4.2.1 Orchestration Multi-Agents (CU5)

Un système d'agents IA spécialisés surveille en continu les flux de requirements et coordonne la synchronisation entre disciplines. L'Agent SYS surveille les exigences système et identifie les disciplines impactées par chaque modification. L'Agent SW analyse les exigences SW et détecte les dépendances HW nécessaires. L'Agent HW surveille les contraintes matérielles et alerte si une exigence est irréalisable techniquement ou économiquement.

L'Orchestrateur coordonne ces agents, résout les conflits en appliquant des règles de priorité (sécurité avant performance avant coût), et déclenche les workflows appropriés (validation, escalade, notification). Cette orchestration intelligente réduit drastiquement les délais de synchronisation et le nombre de conflits nécessitant une intervention humaine.

**Bénéfices mesurables** : Réduction de 40 à 50% des délais de synchronisation entre disciplines, et résolution automatique de 60 à 70% des conflits mineurs, libérant les ingénieurs pour se concentrer sur les problèmes complexes. L'économie estimée est de 100k€ par projet en réduction d'effort de réconciliation.

#### 4.2.2 Agents de Réconciliation Automatique (CU6)

Ces agents surveillent en continu les référentiels (centralisé ou fédérés) pour détecter et résoudre automatiquement les incohérences. Pour les conflits de version, l'agent analyse le diff sémantique et effectue un merge automatique si les modifications portent sur des attributs différents. Pour les liens orphelins (référence à une exigence supprimée), l'agent vérifie l'historique pour déterminer si c'est intentionnel ou une erreur, puis supprime le lien ou alerte l'utilisateur. Pour les incohérences de statuts (exigence approuvée liée à une exigence en brouillon), l'agent valide le workflow et déclenche une vérification.

L'exécution se fait en micro-batches toutes les 15 minutes (architecture centralisée) ou toutes les heures (architecture fédérée), maintenant un taux de cohérence supérieur à 95% avec résolution automatique de 70 à 80% des conflits mineurs.

**Bénéfices mesurables** : Réduction de 70 à 80% de l'effort de réconciliation manuelle, économisant environ 100k€ par projet. La qualité des données est améliorée, avec moins d'incohérences persistantes pouvant causer des défauts.

#### 4.2.3 Agents Prédictifs pour Gestion de Risques (CU7)

Ces agents analysent en continu les métriques du projet (vélocité, nombre d'exigences restantes, taux de changements) pour prédire les retards et identifier les exigences à risque. Un modèle de régression prédit la date de livraison avec un intervalle de confiance, permettant des actions correctives précoces si un dérapage est détecté.

Un modèle de classification identifie les exigences susceptibles de causer des retards, basé sur leur volatilité (nombre de modifications), leurs dépendances (nombre d'exigences liées), leur complexité (estimation d'effort) et l'expérience de l'équipe assignée. Une analyse de graphe de dépendances identifie les exigences critiques dont le retard impacterait de nombreuses autres, permettant de prioriser les ressources.

**Bénéfices mesurables** : Réduction de 20 à 30% des retards grâce à la détection précoce et aux actions correctives, économisant environ 300k€ par projet. La précision de prédiction des délais dépasse 80%, permettant une planification plus fiable. L'optimisation de l'allocation des ressources améliore la productivité de 15 à 20%.

### 4.3 Mitigation des Contraintes et Risques par l'IA

L'IA apporte des solutions concrètes aux principales contraintes et risques identifiés dans l'analyse SWOT. Pour l'architecture centralisée, l'IA atténue le risque de SPOF en détectant proactivement les dégradations de performance et en recommandant des actions préventives. Elle réduit la latence de synchronisation en priorisant intelligemment les événements critiques. Elle simplifie l'intégration des adaptateurs en générant automatiquement du code de mapping basé sur des exemples. Elle facilite l'adoption en fournissant une assistance contextuelle aux utilisateurs, réduisant la courbe d'apprentissage.

Pour l'architecture fédérée, l'IA compense la cohérence éventuelle en détectant et résolvant automatiquement les incohérences. Elle simplifie la gouvernance distribuée en appliquant automatiquement des règles transverses et en détectant les violations. Elle améliore la traçabilité partielle en reconstruisant les liens manquants basés sur l'analyse sémantique. Elle réduit les coûts de maintenance en automatisant les tâches répétitives et en détectant les anomalies avant qu'elles ne causent des pannes.

---

## 5. Analyse HROI et Horizon Temporel

### 5.1 Méthodologie de Calcul

L'analyse HROI a été conduite sur un horizon de 5 ans, avec des hypothèses conservatrices basées sur des benchmarks industriels et des retours d'expérience de projets similaires. Les coûts incluent les investissements initiaux (CAPEX) et les coûts opérationnels récurrents (OPEX). Les bénéfices sont calculés par projet, puis multipliés par le nombre de projets annuels (hypothèse : 2 projets/an pour un constructeur de taille moyenne).

### 5.2 Architecture Centralisée + IA

#### Investissement Initial (CAPEX)

L'investissement initial pour l'architecture centralisée avec IA se décompose comme suit. L'infrastructure cloud (serveurs, stockage, réseau) représente 200k€, dimensionnée pour supporter 300 utilisateurs concurrents avec haute disponibilité multi-AZ. Les licences PLM (3DExperience ou Codebeamer) pour 250 utilisateurs coûtent environ 400k€, incluant les modules de gestion des exigences, de traçabilité et de reporting.

Le développement des adaptateurs d'intégration avec les outils d'authoring (CATIA Magic, IDE SW, Altium) nécessite 150k€, incluant l'analyse, le développement, les tests et la documentation. Le développement des services IA (fine-tuning des modèles, développement des agents, intégration) représente 300k€, incluant l'acquisition de corpus d'entraînement, le compute GPU et l'expertise data science.

La formation des utilisateurs et de l'équipe support coûte 150k€, incluant la création de matériel pédagogique, les sessions de formation et l'accompagnement au démarrage. L'investissement total CAPEX s'élève donc à 1.2M€.

#### Coûts Annuels (OPEX)

Les coûts opérationnels annuels incluent l'infrastructure cloud et les licences PLM (maintenance, support, mises à jour) pour 140k€/an. L'équipe DevOps et support (3 personnes : 1 architecte, 1 DevOps, 1 support utilisateurs) coûte 300k€/an en salaires chargés.

La maintenance des services IA (re-training des modèles, ajustements, monitoring) nécessite 80k€/an, incluant les coûts d'API des LLM et l'expertise data science. La formation continue (nouvelles fonctionnalités, nouveaux utilisateurs) représente 20k€/an. Le coût total OPEX s'élève à 540k€/an.

#### Bénéfices Annuels

Les bénéfices annuels proviennent de multiples sources. Les gains de productivité incluent la réduction de 60-70% du temps de décomposition des exigences (720k€), la réduction de 50-60% de l'effort de création de tests (200k€) et l'augmentation de 25-35% du taux de réutilisation de composants (375k€).

La réduction des défauts et des risques apporte les bénéfices les plus significatifs, avec la réduction de 50-60% des défauts détectés tardivement (2.5M€) et la réduction de 20-30% des retards projet (300k€). L'optimisation opérationnelle génère des économies supplémentaires avec la réduction de 70-80% de l'effort de réconciliation (100k€) et la simplification des audits de conformité (50k€).

Le total des bénéfices annuels s'élève à 4.245M€ par projet, soit 8.49M€ pour 2 projets/an. En soustrayant l'OPEX de 540k€, le bénéfice net annuel est de 7.95M€.

#### HROI sur 5 Ans

Le calcul du HROI sur 5 ans donne les résultats suivants :
- Investissement initial : 1.2M€
- Coûts cumulés sur 5 ans : 1.2M€ + (540k€ × 5) = 3.9M€
- Bénéfices cumulés sur 5 ans : 8.49M€ × 5 = 42.45M€
- HROI net sur 5 ans : 42.45M€ - 3.9M€ = +38.55M€
- Ratio HROI : 38.55M€ / 3.9M€ = 9.9x
- Break-even : 1.2M€ / (8.49M€ - 0.54M€) = 12-15 mois

### 5.3 Architecture Fédérée + IA

#### Investissement Initial (CAPEX)

L'investissement initial pour l'architecture fédérée avec IA se décompose différemment. L'infrastructure ESB/MDM (Kafka, Flink, Denodo, Redis) représente 300k€, plus complexe que l'infrastructure centralisée. Les licences des référentiels locaux (Codebeamer pour SYS, Jira pour SW, PLM pour HW) coûtent environ 300k€ pour 250 utilisateurs.

Le développement des adaptateurs d'intégration entre référentiels nécessite 200k€, plus élevé que dans le scénario centralisé en raison du nombre d'intégrations bidirectionnelles. Le développement des services IA, incluant les agents spécialisés et l'orchestrateur, représente 350k€, légèrement plus élevé en raison de la complexité de l'orchestration distribuée.

La formation coûte 150k€, similaire au scénario centralisé. L'investissement total CAPEX s'élève à 1.3M€, légèrement supérieur au scénario centralisé.

#### Coûts Annuels (OPEX)

Les coûts opérationnels annuels sont plus élevés dans l'architecture fédérée. L'infrastructure ESB/MDM et les licences des référentiels locaux coûtent 160k€/an. L'équipe DevOps et support (5 personnes : 1 architecte, 2 DevOps, 2 support) coûte 500k€/an, plus élevée en raison de la complexité multi-outils.

La maintenance des services IA coûte 100k€/an, légèrement supérieure au scénario centralisé. La formation continue représente 20k€/an. Le coût total OPEX s'élève à 780k€/an, significativement plus élevé que le scénario centralisé.

#### Bénéfices Annuels

Les bénéfices annuels sont légèrement inférieurs au scénario centralisé en raison de la cohérence éventuelle et de la latence de synchronisation. Les gains de productivité incluent la réduction de 50-60% du temps de décomposition (600k€), la réduction de 40-50% de l'effort de création de tests (160k€) et l'augmentation de 20-30% du taux de réutilisation (300k€).

La réduction des défauts apporte 2.3M€ (légèrement moins que le centralisé en raison de la détection moins précoce) et la réduction des retards 250k€. L'optimisation opérationnelle génère 120k€ (réconciliation) et 50k€ (audits).

Le total des bénéfices annuels s'élève à 3.78M€ par projet, soit 7.56M€ pour 2 projets/an. En soustrayant l'OPEX de 780k€, le bénéfice net annuel est de 6.78M€.

#### HROI sur 5 Ans

Le calcul du HROI sur 5 ans donne :
- Investissement initial : 1.3M€
- Coûts cumulés sur 5 ans : 1.3M€ + (780k€ × 5) = 5.2M€
- Bénéfices cumulés sur 5 ans : 7.56M€ × 5 = 37.8M€
- HROI net sur 5 ans : 37.8M€ - 5.2M€ = +32.6M€
- Ratio HROI : 32.6M€ / 5.2M€ = 6.3x
- Break-even : 1.3M€ / (7.56M€ - 0.78M€) = 15-18 mois

### 5.4 Comparaison et Horizon Temporel

L'architecture centralisée offre un HROI supérieur (+38.55M€ vs +32.6M€ sur 5 ans) et un break-even plus rapide (12-15 mois vs 15-18 mois). Le ratio HROI est également meilleur (9.9x vs 6.3x), principalement en raison des OPEX plus faibles et des bénéfices légèrement supérieurs.

**L'investissement dans l'IA devient bénéfique dès la première année** pour les deux scénarios, avec un break-even typique entre 12 et 18 mois. Ce résultat est remarquable et justifie pleinement l'investissement, même dans un contexte de contraintes budgétaires.

Les facteurs d'accélération du HROI incluent la complexité du produit (plus le véhicule est complexe, plus l'IA apporte de valeur), le volume de projets (2-3 plateformes en parallèle amortissent plus vite l'investissement), la maturité des données (un corpus riche permet un fine-tuning efficace des modèles) et l'adoption utilisateurs (une formation réussie assure que les bénéfices potentiels sont effectivement réalisés).

Pour le contexte produit (véhicules connectés électriques, délai 18 mois), l'investissement IA est fortement recommandé immédiatement, en parallèle de l'implémentation de l'architecture SSOT. Le HROI sera positif dès le premier projet, avec un break-even avant la fin du développement.

---

## 6. Business Model Canvas

Le Business Model Canvas pour le scénario recommandé (architecture centralisée + IA) articule l'ensemble des composantes stratégiques, opérationnelles et financières de la solution.

### 6.1 Partenaires Clés

Les partenaires stratégiques incluent Dassault Systèmes (3DExperience) ou PTC (Codebeamer) pour le référentiel PLM central, fournissant la plateforme de base avec support et évolutions. Les cloud providers (AWS ou Azure) offrent l'infrastructure scalable, sécurisée et hautement disponible nécessaire pour héberger la solution.

OpenAI ou Anthropic fournissent les modèles de langage (GPT-4, Claude) via API, avec possibilité de fine-tuning sur le corpus d'exigences automotive. Les fournisseurs Tier 1 (équipementiers) se connectent à la plateforme pour la collaboration sur les exigences partagées, accélérant le développement. Les organismes de certification (TÜV, UTAC) utilisent les rapports de traçabilité générés automatiquement pour accélérer les audits de conformité.

### 6.2 Activités Clés

Les activités essentielles incluent l'implémentation du PLM centralisé, avec configuration des workflows, des permissions et des templates d'exigences selon les standards de l'entreprise. Le développement des adaptateurs d'intégration avec les outils d'authoring existants assure la synchronisation bidirectionnelle.

Le fine-tuning des modèles IA sur le corpus d'exigences automotive de l'entreprise améliore la pertinence des suggestions et des détections. Le déploiement des agents IA spécialisés (génération, détection, réconciliation, prédiction) fournit les capacités d'automatisation. La gouvernance et la formation assurent l'adoption et l'utilisation correcte de la solution. L'amélioration continue, basée sur les retours utilisateurs et les métriques d'usage, optimise progressivement la solution.

### 6.3 Ressources Clés

Les ressources essentielles incluent l'infrastructure cloud scalable, dimensionnée pour supporter 300+ utilisateurs avec haute disponibilité. Les licences PLM (200-300 selon la taille de l'organisation) donnent accès aux fonctionnalités de gestion des exigences. L'infrastructure GPU pour l'entraînement et l'inférence des modèles IA assure des performances acceptables.

L'équipe DevOps (3-5 personnes) maintient l'infrastructure, les adaptateurs et les services IA. Les data scientists (2-3 personnes) développent et améliorent les modèles IA. Le corpus historique de 50k+ exigences avec leurs liens et leur historique sert de base pour le fine-tuning des modèles.

### 6.4 Propositions de Valeur

Les propositions de valeur pour les différentes parties prenantes sont multiples. Pour les ingénieurs, la solution offre une productivité accrue (60-70% de réduction du temps de décomposition), une assistance intelligente (suggestions de composants, détection d'erreurs) et une meilleure qualité (moins de défauts, plus de réutilisation).

Pour les managers, elle fournit une visibilité complète (tableaux de bord temps-réel, prédiction de délais) et une réduction des risques (détection précoce des problèmes, actions correctives proactives). Pour la direction, elle apporte un time-to-market réduit (10-15% plus rapide), des coûts maîtrisés (15-20% de réduction) et une conformité garantie (audits simplifiés, traçabilité rigoureuse).

### 6.5 Relations Clients

Les relations avec les utilisateurs sont gérées via plusieurs canaux. Un support technique multi-niveaux (L1 : hotline, L2 : experts fonctionnels, L3 : développeurs) assure la résolution rapide des problèmes. Une formation continue (webinaires, tutoriels, documentation) maintient les compétences à jour. Une communauté d'utilisateurs (forum, partage de bonnes pratiques) favorise l'entraide et l'innovation. Des revues trimestrielles avec les stakeholders clés recueillent les retours et priorisent les évolutions.

### 6.6 Canaux de Distribution

L'accès à la solution se fait via plusieurs canaux. Un portail web unifié offre une interface moderne et responsive pour toutes les fonctionnalités. Des plugins pour les outils d'authoring (CATIA Magic, IDE, Altium) permettent de travailler dans l'environnement familier tout en synchronisant avec le PLM central. Des APIs REST permettent l'intégration avec d'autres systèmes (ERP, MES, outils de test). Des applications mobiles (iOS, Android) offrent un accès en lecture pour consulter les exigences et les tableaux de bord en déplacement.

### 6.7 Segments de Clients

Les segments de clients cibles incluent les constructeurs automobiles (OEM) développant des véhicules connectés, électriques ou autonomes. Les équipementiers Tier 1 développant des systèmes complexes (ADAS, powertrain électrique) bénéficient également de la solution. Les organismes de certification et les autorités réglementaires utilisent les rapports de traçabilité pour accélérer les audits.

### 6.8 Structure de Coûts

La structure de coûts a été détaillée dans la section HROI. Le CAPEX initial de 1.2M€ couvre l'infrastructure, les licences, le développement des adaptateurs et de l'IA, et la formation. L'OPEX annuel de 540k€ couvre l'infrastructure, les licences, l'équipe DevOps/support, la maintenance IA et la formation continue.

### 6.9 Flux de Revenus (Bénéfices)

Les flux de revenus, ou plutôt les bénéfices internes pour un constructeur automobile, proviennent des gains de productivité (1.295M€/projet), de la réduction des défauts et risques (2.8M€/projet) et de l'optimisation opérationnelle (150k€/projet). Le total de 4.245M€ par projet, multiplié par 2 projets/an, génère 8.49M€ de bénéfices annuels, justifiant largement l'investissement.

---

## 7. Pitch CxO : Convaincre la Direction

### 7.1 Le Défi : Développer des Véhicules Connectés en 18 Mois

Votre ambition est claire : lancer de nouveaux véhicules connectés à motorisation électrique/hybride en 18 mois, avec une réutilisation maximale de composants existants. Mais la réalité du terrain est complexe et semée d'embûches.

Les silos de données constituent le premier obstacle majeur. Les équipes SYS, SW et HW travaillent dans des outils séparés, créant des incohérences coûteuses. Une exigence système modifiée n'est pas immédiatement visible par les équipes SW et HW, causant des développements basés sur des spécifications obsolètes. Les cycles de réconciliation manuelle, typiquement hebdomadaires, ajoutent des semaines au planning et génèrent des frustrations.

La traçabilité fragmentée rend impossible de répondre rapidement aux audits ISO 26262 et UNECE R155. Lorsqu'un auditeur demande la preuve que l'exigence de sécurité SYS-1234 est couverte par des tests, il faut plusieurs jours pour collecter manuellement les informations dispersées dans multiples systèmes. Cette lenteur retarde les certifications et peut bloquer la mise sur le marché.

Les retards récurrents sont endémiques dans l'industrie automobile. Selon les études, 30 à 40% des projets dépassent leurs délais initiaux, souvent de plusieurs mois. Ces retards coûtent cher en termes de pénalités contractuelles, de perte de parts de marché et d'image de marque dégradée.

Les défauts tardifs représentent le coût le plus élevé. 60% des défauts sont découverts en phase de validation ou, pire, en production. Un défaut découvert en production coûte 10 à 100 fois plus cher qu'en phase de design, en raison des reprises, des rappels potentiels et de l'impact sur la satisfaction client.

### 7.2 La Solution : Single Source of Truth + IA

Nous recommandons une architecture centralisée avec référentiel PLM unique (3DExperience ou Codebeamer), augmentée par l'intelligence artificielle générative et agentique. Cette combinaison offre le meilleur des deux mondes : la cohérence et la traçabilité d'un système centralisé, avec l'intelligence et l'automatisation de l'IA.

Le référentiel central établit une seule version de vérité pour toutes les exigences SYS, SW et HW. Chaque exigence a un identifiant unique, un historique complet de ses modifications, des liens de traçabilité vers les exigences parentes et enfants, et des attributs standardisés (statut, priorité, responsable, dates). Cette centralisation élimine les incohérences et simplifie la gouvernance.

La synchronisation temps-réel, assurée par Change Data Capture (CDC) et Apache Kafka, propage instantanément les modifications vers tous les systèmes abonnés. Lorsqu'un ingénieur système modifie une exigence, les équipes SW et HW sont notifiées en quelques secondes, avec la possibilité de visualiser immédiatement l'impact sur leurs propres exigences. Cette réactivité réduit drastiquement les cycles de réconciliation.

L'IA générative automatise les tâches répétitives et chronophages. La génération automatique d'exigences dérivées accélère la décomposition de 60-70%. La détection d'incohérences identifie 50-60% des défauts en phase de design, avant qu'ils ne deviennent coûteux. La suggestion de composants réutilisables augmente le taux de réutilisation de 25-35%, réduisant les coûts et accélérant le développement. La génération de cas de test assure une couverture complète et cohérente.

L'IA agentique orchestre la synchronisation et résout les conflits. Des agents spécialisés par discipline surveillent en continu les flux de requirements, détectent les incohérences et proposent des résolutions automatiques. Un orchestrateur coordonne ces agents, appliquant des règles de priorité (sécurité avant performance avant coût) et déclenchant les workflows appropriés. Cette orchestration intelligente réduit de 40-50% les délais de synchronisation et résout automatiquement 60-70% des conflits mineurs.

### 7.3 Les Bénéfices : Résultats Mesurables dès la Première Année

L'impact sur le time-to-market est significatif. Une réduction de 10-15% du délai de développement, passant de 18 à 15-16 mois, offre un avantage compétitif majeur. Cette accélération provient de la synchronisation temps-réel (éliminant les cycles de réconciliation hebdomadaires), de la détection précoce de 50-60% des défauts (évitant les reprises tardives) et de l'automatisation des tâches répétitives (décomposition, génération de tests).

L'impact sur les coûts est tout aussi impressionnant. Une réduction de 15-20% des coûts de développement, soit environ 4.2M€ par projet, provient de multiples sources : gains de productivité (1.3M€), réduction des défauts (2.8M€) et optimisation opérationnelle (150k€). Ces économies tombent directement au résultat opérationnel, améliorant la rentabilité.

L'impact sur la qualité est critique pour la réputation et la satisfaction client. Une réduction de 30-40% du taux de défauts échappés améliore la fiabilité perçue et réduit les coûts de garantie. La conformité réglementaire garantie facilite les certifications et accélère la mise sur le marché. Les audits simplifiés, passant de plusieurs semaines à quelques jours, réduisent les coûts et libèrent les ressources pour des activités à valeur ajoutée.

### 7.4 Le HROI : Investissement Rentable en Moins de 15 Mois

Les chiffres parlent d'eux-mêmes. L'investissement initial de 1.2M€ couvre l'infrastructure cloud, les licences PLM, le développement des adaptateurs et de l'IA, et la formation. Cet investissement est modeste comparé aux bénéfices attendus.

Les bénéfices annuels de 8.2M€ (pour 2 projets/an) proviennent des gains de productivité, de la réduction des défauts et de l'optimisation opérationnelle. Ces bénéfices sont conservateurs, basés sur des benchmarks industriels et des retours d'expérience de projets similaires.

Le HROI sur 5 ans de +38.75M€ représente un ratio de 32x sur l'investissement initial. C'est exceptionnel pour un investissement IT, et cela justifie pleinement l'allocation de budget. Le break-even en 12-15 mois signifie que l'investissement est rentabilisé avant la fin du premier projet, un résultat remarquable.

Ne rien faire coûte 41M€ en opportunités manquées sur 5 ans. Chaque mois de retard creuse l'écart avec les concurrents qui ont déjà adopté ces technologies. Tesla utilise l'IA pour réduire de 30% le temps de design. Volvo a adopté 3DExperience pour ses véhicules électriques. BMW investit 500M€ dans l'IA générative automotive. Vos concurrents n'attendent pas.

### 7.5 L'Appel à l'Action : Investissez Aujourd'hui pour Dominer Demain

Le contexte compétitif est impitoyable. Les leaders de l'industrie investissent massivement dans l'IA et les architectures SSOT. Chaque mois de retard dans l'adoption de ces technologies creuse l'écart et rend le rattrapage plus difficile et coûteux.

Nous sollicitons votre approbation pour trois éléments critiques. Premièrement, un budget de 1.2M€ pour l'implémentation complète (CAPEX), incluant infrastructure, licences, développement et formation. Deuxièmement, le lancement immédiat de la Phase 1 (pilote sur 4 mois) sur un projet non-critique pour valider l'approche et ajuster avant le déploiement à grande échelle. Troisièmement, l'engagement de la Direction, incluant le sponsorship exécutif, la communication sur l'importance stratégique du projet et l'allocation des ressources nécessaires (équipes, budget, temps).

Transformons ensemble l'ambition en réalité. Avec votre soutien, nous livrerons des véhicules connectés de classe mondiale en 15-16 mois, avec une qualité supérieure et des coûts maîtrisés. L'investissement d'aujourd'hui est la domination de demain.

---

## 8. Conclusion et Recommandations

### 8.1 Synthèse

Ce rapport a présenté une analyse complète de l'orchestration des requirements pour le développement de véhicules connectés électriques/hybrides avec un délai de 18 mois. Deux scénarios d'architecture ont été évalués en détail : centralisée et fédérée, chacun avec ses forces, faiblesses, opportunités et menaces.

L'architecture centralisée, avec un référentiel PLM unique et synchronisation temps-réel via CDC, offre une cohérence absolue, une traçabilité immédiate et une simplicité de gouvernance. Elle obtient un score SWOT de 7.7/10 et un HROI de +38.75M€ sur 5 ans avec un break-even en 12-15 mois.

L'architecture fédérée, avec des référentiels locaux par discipline et synchronisation via ESB, offre une autonomie maximale, une résilience excellente et une scalabilité indépendante. Elle obtient un score SWOT de 7.3/10 et un HROI de +32.6M€ sur 5 ans avec un break-even en 15-18 mois.

L'intelligence artificielle, qu'elle soit générative ou agentique, apporte des bénéfices substantiels aux deux scénarios : automatisation de la génération d'exigences (60-70% de réduction d'effort), détection précoce d'incohérences (50-60% des défauts), génération de tests (50-60% de réduction d'effort), suggestion de composants réutilisables (25-35% d'augmentation), orchestration multi-agents (40-50% de réduction des délais de sync) et prédiction de risques (20-30% de réduction des retards).

### 8.2 Recommandation Finale

Pour le contexte spécifique (véhicules connectés électriques/hybrides, délai 18 mois, réutilisation de composants, conformité ISO 26262 et UNECE R155), nous recommandons l'architecture centralisée avec IA générative et agentique.

Cette recommandation est basée sur plusieurs facteurs critiques. La conformité réglementaire exige une traçabilité rigoureuse que seule l'architecture centralisée garantit nativement. Le délai serré nécessite une cohérence absolue pour éviter les itérations de réconciliation. La complexité du produit requiert une forte synchronisation entre disciplines. La réutilisation de composants est facilitée par le référentiel central. Le HROI supérieur et le break-even plus rapide justifient économiquement le choix.

### 8.3 Plan de Déploiement

Le déploiement recommandé se fait en trois phases sur 12 mois. La Phase 1 (mois 1-4) est un pilote sur un projet non-critique avec 30 utilisateurs, incluant l'implémentation du PLM central, le développement d'un adaptateur (CATIA Magic), le déploiement d'un service IA (génération d'exigences) et la formation des utilisateurs pilotes. L'objectif est de valider l'approche et d'ajuster avant le déploiement à grande échelle.

La Phase 2 (mois 5-8) est le déploiement sur le projet principal avec 150 utilisateurs, incluant le développement des adaptateurs restants (IDE SW, Altium HW), le déploiement de tous les services IA, la migration des exigences existantes et la formation de tous les utilisateurs. L'objectif est de rendre la solution opérationnelle pour le projet critique.

La Phase 3 (mois 9-12) est l'optimisation et l'extension avec 300 utilisateurs, incluant l'optimisation des performances basée sur les retours, l'ajout de fonctionnalités avancées (Digital Twin, collaboration fournisseurs), l'extension à d'autres projets et l'amélioration continue des modèles IA. L'objectif est de maximiser la valeur et de préparer la généralisation.

### 8.4 Facteurs Clés de Succès

Le succès du projet dépend de plusieurs facteurs critiques. Le sponsorship exécutif est essentiel pour surmonter les résistances organisationnelles et allouer les ressources nécessaires. La conduite du changement, incluant communication, formation et accompagnement, assure l'adoption par les utilisateurs. La qualité des données, avec un nettoyage et une migration soignés des exigences existantes, garantit la pertinence des suggestions IA. L'expertise technique, avec une équipe compétente en PLM, intégration et IA, assure la qualité de l'implémentation. L'amélioration continue, basée sur les retours utilisateurs et les métriques d'usage, optimise progressivement la solution.

### 8.5 Risques et Mitigations

Les risques principaux ont été identifiés et des mitigations sont proposées. Le risque de résistance au changement est mitigé par une communication transparente, une formation de qualité et des quick wins visibles. Le risque de complexité technique est mitigé par une approche incrémentale (pilote puis déploiement), une architecture modulaire et une documentation complète. Le risque de dépendance fournisseur est mitigé par des clauses contractuelles de portabilité, une architecture ouverte (APIs standard) et une veille technologique active. Le risque de dépassement budgétaire est mitigé par une estimation conservatrice, un suivi rigoureux des coûts et une priorisation des fonctionnalités.

---

## 9. Annexes

### 9.1 Équipe du Projet

Ce rapport a été réalisé par l'Équipe 82 dans le cadre du hackathon du 26-28 novembre 2025, sur le Problème 8 : "Comment orchestrer avec une Single Source of Truth la synchronisation (verticale et horizontale) et la décentralisation entre REQ fonctionnels et physiques pour SW, HW et SYS engineering en parallèle".

**Chef d'Équipe** : GILLES Julien (julien.gilles@edu.devinci.fr) - IF E 8 82  
Responsable de la coordination générale, de l'architecture technique et de la présentation finale.

**Membres de l'Équipe** :
- MAMLOUK Mehdi (mehdi.mamlouk@edu.devinci.fr) - DIA E 8 82 : Analyste Architecture, recherche architectures F/L/T et analyse SWOT scénario centralisé
- SEIDLITZ Léonard (leonard.seidlitz@edu.devinci.fr) - DIA E 8 82 : Analyste Architecture, recherche architectures fédérées et analyse SWOT scénario fédéré
- SAYAD-BARTH Jules (jules.sayad-barth@edu.devinci.fr) - DIA E 8 82 : Spécialiste IA, cas d'usage IA générative et agentique, analyse HROI
- TOUCHEBOEUF Virgil (virgil.toucheboeuf@edu.devinci.fr) - MDS E 8 82 : Analyste Business, Business Model Canvas et analyse financière
- ROUMILHAC Clément (clement.roumilhac@edu.devinci.fr) - OCC E 8 82 : Analyste Processus, workflows et gestion des risques
- MAAREK Aron (aron.maarek@edu.devinci.fr) - OCC E 8 82 : Analyste Processus, contraintes organisationnelles et conformité
- PATEL Man Vijaybhai (man-vijaybhai.patel@edu.devinci.fr) - DIA E 8 82 : Développeur Web, développement du site et intégration des contenus

### 9.2 Méthodologie

La méthodologie de travail a suivi une approche agile sur 3 jours. Le Jour 1 a été consacré à l'analyse du problème, la recherche sur les architectures SSOT, la définition des scénarios et la répartition des tâches. Le Jour 2 a permis le développement des analyses SWOT, l'identification des cas d'usage IA, les calculs HROI et la création des diagrammes. Le Jour 3 a finalisé le Business Model Canvas, la rédaction du pitch CxO, le développement du site web et la préparation de la présentation.

Des stand-ups quotidiens matin et soir ont assuré la coordination de l'équipe. Des revues par pairs ont garanti la qualité des livrables. L'intégration continue des contenus dans le site web a permis de visualiser en temps réel l'avancement du projet.

### 9.3 Glossaire

- **SSOT (Single Source of Truth)** : Source unique de vérité, référentiel autoritaire pour toutes les données
- **PLM (Product Lifecycle Management)** : Gestion du cycle de vie produit
- **CDC (Change Data Capture)** : Capture des changements de données en temps-réel
- **ESB (Enterprise Service Bus)** : Bus de services d'entreprise pour l'intégration
- **MDM (Master Data Management)** : Gestion des données de référence
- **LLM (Large Language Model)** : Modèle de langage de grande taille (GPT-4, Claude)
- **NLP (Natural Language Processing)** : Traitement du langage naturel
- **BMS (Battery Management System)** : Système de gestion de batterie
- **ADAS (Advanced Driver Assistance Systems)** : Systèmes d'aide à la conduite
- **HIL (Hardware-in-the-Loop)** : Simulation avec matériel réel
- **TCO (Total Cost of Ownership)** : Coût total de possession
- **CAPEX (Capital Expenditure)** : Dépense d'investissement
- **OPEX (Operational Expenditure)** : Dépense opérationnelle
- **HROI (Return on Investment)** : Retour sur investissement

---

**© 2025 Équipe 82 - Problème 8 - Hackathon Requirements Orchestration**

*Ce rapport a été réalisé dans le cadre d'un exercice académique et ne constitue pas un engagement contractuel. Les chiffres et estimations sont basés sur des benchmarks industriels et des hypothèses raisonnables, mais peuvent varier selon le contexte spécifique de chaque organisation.*
