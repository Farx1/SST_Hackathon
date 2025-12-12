# Orchestration des Requirements avec Single Source of Truth
## Architecture d'Entreprise pour Véhicules Connectés Électriques

**Équipe 82 - Hackathon 26-28 Novembre 2025**

**Auteurs :**
- GILLES Julien (Chef d'équipe, IF E 8 82)
- MAMLOUK Mehdi (DIA E 8 82)
- SEIDLITZ Léonard (DIA E 8 82)
- SAYAD-BARTH Jules (DIA E 8 82)
- TOUCHEBOEUF Virgil (MDS E 8 82)
- ROUMILHAC Clément (OCC E 8 82)
- MAAREK Aron (OCC E 8 82)
- PATEL Man Vijaybhai (DIA E 8 82)

**Contexte :** Capgemini - Enterprise Architecture for Smart Products Development - Problématique 8

---

## Résumé Exécutif

Le développement de véhicules connectés électriques et hybrides impose des contraintes temporelles drastiques, avec un objectif de mise sur le marché en 18 mois contre 30 mois pour les cycles traditionnels européens. Cette accélération s'accompagne d'une complexité croissante, avec plus de 100 millions de lignes de code dans les véhicules modernes, et d'exigences réglementaires strictes telles que l'ISO 26262 pour la sécurité fonctionnelle et l'UNECE R155 pour la cybersécurité.

Dans ce contexte, l'orchestration des requirements entre les disciplines System (SYS), Software (SW) et Hardware (HW) devient critique. Les silos de données traditionnels génèrent des incohérences coûteuses, une traçabilité fragmentée qui ralentit les audits de conformité, et des retards endémiques qui affectent 30 à 40% des projets automobiles. La question centrale posée par Capgemini est la suivante : **comment orchestrer avec une Single Source of Truth la synchronisation verticale et horizontale entre requirements fonctionnels et physiques pour SYS, SW et HW engineering en parallèle ?**

Notre analyse comparative de deux scénarios d'architecture (Centralisée et Fédérée) révèle que l'**architecture centralisée augmentée par l'intelligence artificielle générative et agentique** offre le meilleur compromis entre cohérence des données, traçabilité réglementaire et retour sur investissement. Cette solution permet de réduire le time-to-market de 10 à 15%, de diminuer les coûts de développement de 15 à 20% (soit 4.2 millions d'euros par projet), et d'améliorer la qualité avec une réduction de 30 à 40% du taux de défauts échappés.

L'investissement initial de 1.2 million d'euros génère un retour sur investissement de 38.75 millions d'euros sur 5 ans (ratio de 32x), avec un break-even atteint en 12 à 15 mois. Sept cas d'usage d'intelligence artificielle ont été identifiés, automatisant la génération d'exigences dérivées (réduction de 60-70% du temps), la détection d'incohérences (50-60% des défauts identifiés en phase de design), la génération de cas de test (50-60% de gain de temps), la suggestion de composants réutilisables (augmentation de 25-35% du taux de réutilisation), l'orchestration multi-agents, la réconciliation automatique et la prédiction des risques projet.

Le plan de déploiement recommandé s'étend sur 12 mois en trois phases : un pilote de 4 mois sur un projet non-critique avec 30 utilisateurs, un déploiement sur le projet principal avec 150 utilisateurs pendant 4 mois, puis une phase d'optimisation et d'extension à 300 utilisateurs sur les 4 derniers mois. Les facteurs clés de succès incluent un sponsorship exécutif fort, une conduite du changement soignée, une qualité de données irréprochable, une expertise technique solide et une amélioration continue basée sur les retours utilisateurs.

---

## Table des Matières

1. [Introduction et Contexte](#1-introduction-et-contexte)
2. [Problématique et Enjeux](#2-problématique-et-enjeux)
3. [Méthodologie de Travail](#3-méthodologie-de-travail)
4. [Scénario 1 : Architecture Centralisée](#4-scénario-1--architecture-centralisée)
5. [Scénario 2 : Architecture Fédérée](#5-scénario-2--architecture-fédérée)
6. [Analyse SWOT Comparative](#6-analyse-swot-comparative)
7. [Intelligence Artificielle : 7 Cas d'Usage](#7-intelligence-artificielle--7-cas-dusage)
8. [Analyse HROI et Horizon Temporel](#8-analyse-roi-et-horizon-temporel)
9. [Business Model Canvas](#9-business-model-canvas)
10. [Pitch CxO](#10-pitch-cxo)
11. [Recommandation Finale](#11-recommandation-finale)
12. [Plan de Déploiement](#12-plan-de-déploiement)
13. [Organisation de l'Équipe](#13-organisation-de-léquipe)
14. [Conclusion](#14-conclusion)
15. [Annexes](#15-annexes)

---

## 1. Introduction et Contexte

### 1.1 Contexte Industriel Automobile

L'industrie automobile traverse une transformation sans précédent, caractérisée par la convergence de quatre mégatendances : l'électrification des motorisations, la connectivité des véhicules, l'autonomie de conduite et les nouveaux modèles de mobilité partagée. Cette révolution impose aux constructeurs automobiles (OEM) et aux équipementiers (Tier 1) de repenser en profondeur leurs processus de développement produit.

Les véhicules modernes embarquent désormais plus de 100 millions de lignes de code, soit davantage que les avions de ligne ou les systèmes d'exploitation desktop. Cette complexité logicielle s'accompagne d'une intégration matérielle sophistiquée, avec des architectures électroniques/électriques (E/E) distribuées comprenant jusqu'à 150 calculateurs électroniques (ECU) interconnectés par des réseaux CAN, LIN, FlexRay et Ethernet Automotive.

Dans ce contexte, le développement de nouveaux véhicules connectés à motorisation électrique ou hybride constitue un défi majeur. Les constructeurs doivent simultanément maîtriser les technologies de batteries haute tension, les systèmes de gestion thermique, les architectures logicielles orientées services (SOA), les interfaces de communication V2X (Vehicle-to-Everything), et les fonctionnalités avancées d'assistance à la conduite (ADAS). La réutilisation maximale de composants existants devient impérative pour contenir les coûts de développement, estimés entre 1 et 3 milliards d'euros pour une plateforme véhicule complète.

### 1.2 Contraintes Temporelles et Réglementaires

Le délai de développement constitue un facteur critique de compétitivité. Alors que les cycles de développement traditionnels s'étendent sur 30 mois en Europe ou 20 mois en Chine, l'objectif fixé dans notre cas d'étude est de 18 mois avant la mise sur le marché. Cette compression du cycle de développement de 33 à 40% impose une transformation radicale des processus d'ingénierie, avec une synchronisation beaucoup plus étroite entre les disciplines System, Software et Hardware.

Les exigences réglementaires ajoutent une couche de complexité supplémentaire. La norme ISO 26262, qui définit les processus de développement pour la sécurité fonctionnelle des systèmes électroniques automobiles, impose une traçabilité rigoureuse entre les exigences de sécurité, les analyses de risques, les spécifications techniques et les résultats de tests. Selon des études menées chez Renault et Stellantis, environ 25% du temps ingénieur est consacré aux activités de conformité réglementaire.

Le règlement UNECE R155, entré en vigueur en juillet 2022 pour les nouveaux types de véhicules, impose quant à lui des exigences strictes en matière de cybersécurité. Les constructeurs doivent démontrer la mise en place d'un système de management de la cybersécurité (CSMS) couvrant l'ensemble du cycle de vie du véhicule, depuis la conception jusqu'au décommissionnement, en passant par la production et la maintenance. Cette exigence nécessite une traçabilité complète des menaces identifiées, des mesures de mitigation implémentées et des tests de validation effectués.

### 1.3 Coût de la Non-Qualité et des Retards

Les défauts de requirements mal définis ou incohérents génèrent des coûts exponentiels lorsqu'ils sont détectés tardivement dans le cycle de développement. Selon le Software Engineering Institute de l'Université Carnegie Mellon, environ 20% des coûts de développement logiciel sont attribuables à des requirements mal définis, ambigus ou incomplets. Le coût de correction d'un défaut augmente d'un facteur 10 à chaque phase du cycle en V : un défaut qui coûte 1€ à corriger en phase de spécification coûtera 10€ en phase de conception, 100€ en phase de développement, 1000€ en phase de validation et 10000€ en production.

Les retards de projet constituent une autre source majeure de coûts. Une étude du cabinet McKinsey sur l'industrie automobile révèle que 30 à 40% des projets de développement véhicule dépassent leurs délais initiaux, avec un retard moyen de 3 à 6 mois. Chaque mois de retard sur un lancement véhicule peut représenter une perte de chiffre d'affaires de 50 à 100 millions d'euros pour un constructeur généraliste, sans compter les pénalités contractuelles envers les fournisseurs et les coûts de prolongation des équipes projet.

Les rappels véhicules liés à des défauts logiciels illustrent de manière spectaculaire le coût de la non-qualité. En octobre 2023, Ford a rappelé 1.9 million de véhicules en Amérique du Nord en raison d'un défaut logiciel dans le système de caméra de recul, pour un coût estimé à 300 millions de dollars. Tesla a effectué plusieurs rappels logiciels massifs via des mises à jour over-the-air (OTA), évitant ainsi les coûts de rappel physique mais subissant néanmoins un impact réputationnel significatif.

---

## 2. Problématique et Enjeux

### 2.1 Question Centrale

La problématique posée par Capgemini dans le cadre de ce hackathon peut être formulée ainsi :

> **Comment orchestrer avec une Single Source of Truth la synchronisation (verticale et horizontale) et la décentralisation entre requirements fonctionnels et physiques pour SW, HW et SYS engineering en parallèle, dans le contexte du développement de véhicules connectés électriques/hybrides avec un délai de 18 mois et une réutilisation maximale de composants existants ?**

Cette question centrale se décompose en plusieurs sous-problématiques interconnectées :

1. **Synchronisation Verticale** : Comment assurer la cohérence entre les différents niveaux d'abstraction des requirements, depuis les exigences système de haut niveau (par exemple : "Le véhicule doit supporter la recharge rapide DC 150kW") jusqu'aux exigences techniques détaillées (par exemple : "Le BMS doit gérer un courant de charge maximal de 400A à 375V" pour le software, et "Le connecteur de charge doit supporter CCS Combo 2 avec refroidissement liquide" pour le hardware) ?

2. **Synchronisation Horizontale** : Comment maintenir la cohérence entre les requirements des trois disciplines (SYS, SW, HW) qui évoluent en parallèle, avec des cycles d'itération différents et des outils d'authoring hétérogènes (CATIA Magic pour SysML côté système, IDE comme MATLAB/Simulink côté software, Altium ou Mentor Graphics côté hardware) ?

3. **Décentralisation et Autonomie** : Comment concilier le besoin d'une source unique de vérité (Single Source of Truth) avec l'autonomie nécessaire à chaque discipline pour itérer rapidement sur ses propres requirements, sans être bloquée par les autres disciplines ou par des processus de synchronisation trop lourds ?

4. **Traçabilité Réglementaire** : Comment garantir une traçabilité complète et auditable entre les exigences de sécurité fonctionnelle (ISO 26262), les exigences de cybersécurité (UNECE R155), les spécifications techniques, les résultats de tests et les analyses de risques, tout en maintenant cette traçabilité à jour malgré les évolutions fréquentes des requirements ?

5. **Réutilisation de Composants** : Comment faciliter l'identification et la réutilisation de composants existants (modules logiciels, cartes électroniques, sous-systèmes mécaniques) en permettant aux ingénieurs de rechercher efficacement dans l'historique des projets précédents les composants qui satisfont des requirements similaires ?

### 2.2 Enjeux Business

Les enjeux business associés à cette problématique sont considérables et se déclinent selon plusieurs dimensions :

**Time-to-Market** : La capacité à lancer un nouveau véhicule connecté électrique en 18 mois au lieu de 30 mois représente un avantage concurrentiel majeur. Cela permet de capter plus rapidement les parts de marché dans le segment en forte croissance des véhicules électriques (croissance annuelle de 25 à 30% selon BloombergNEF), de répondre plus vite aux évolutions réglementaires (normes Euro 7, objectifs CO2), et de réduire le risque d'obsolescence technologique. Chaque mois gagné sur le time-to-market peut représenter un gain de chiffre d'affaires de 50 à 100 millions d'euros.

**Coûts de Développement** : La réduction des coûts de développement constitue un enjeu vital dans un contexte de marges sous pression. Les coûts de développement d'une plateforme véhicule complète se situent entre 1 et 3 milliards d'euros. Une amélioration de 15 à 20% de la productivité grâce à une meilleure orchestration des requirements et à l'automatisation par l'IA peut générer des économies de 150 à 600 millions d'euros par plateforme. La réutilisation accrue de composants existants (augmentation de 25 à 35% du taux de réutilisation) permet d'éviter des développements redondants et de réduire les coûts de validation.

**Qualité et Conformité** : L'amélioration de la qualité des requirements et la réduction des défauts échappés ont un impact direct sur les coûts de garantie et les rappels véhicules. Le coût moyen d'un rappel véhicule se situe entre 200 et 500 euros par véhicule, selon la nature du défaut et la nécessité ou non d'une intervention physique en concession. Une réduction de 30 à 40% du taux de défauts échappés peut générer des économies de 100 à 300 millions d'euros sur la durée de vie d'un modèle produit à 500000 exemplaires. La conformité réglementaire simplifiée réduit également les risques de pénalités et d'interdiction de commercialisation.

**Agilité et Innovation** : La capacité à itérer rapidement sur les requirements et à intégrer de nouvelles fonctionnalités en cours de développement constitue un facteur clé de différenciation. Les véhicules connectés permettent des mises à jour logicielles over-the-air (OTA), ouvrant la voie à une amélioration continue post-lancement. Tesla a démontré la valeur de cette approche en ajoutant régulièrement de nouvelles fonctionnalités à ses véhicules en circulation, créant ainsi une source de revenus récurrents et renforçant la fidélité client. Une architecture de requirements agile est indispensable pour supporter ce modèle.

### 2.3 Défis Techniques

Les défis techniques associés à l'orchestration des requirements dans le contexte automobile sont multiples et interconnectés :

**Hétérogénéité des Outils** : Les trois disciplines (SYS, SW, HW) utilisent des outils d'authoring différents, avec des formats de données propriétaires et des modèles de données hétérogènes. CATIA Magic ou Enterprise Architect pour la modélisation SysML côté système, MATLAB/Simulink ou des IDE classiques (Visual Studio, Eclipse) côté software, Altium Designer ou Mentor Graphics pour la conception de cartes électroniques côté hardware. L'intégration de ces outils hétérogènes dans une architecture cohérente nécessite le développement d'adaptateurs bidirectionnels capables de traduire les formats propriétaires vers un modèle de données unifié.

**Volume et Complexité des Requirements** : Un projet de développement véhicule complet peut comprendre entre 50000 et 100000 exigences, réparties sur les trois disciplines et organisées en plusieurs niveaux hiérarchiques. La gestion de ce volume massif de requirements, avec leurs attributs (statut, priorité, responsable, dates, justification), leurs liens de traçabilité (décomposition, allocation, vérification, validation) et leurs pièces jointes (diagrammes, calculs, résultats de tests), impose des contraintes de performance importantes sur l'architecture technique.

**Latence de Synchronisation** : Dans une architecture distribuée, la propagation des modifications de requirements entre les différents référentiels peut introduire une latence de synchronisation, créant des fenêtres temporelles pendant lesquelles les disciplines travaillent sur des versions incohérentes. Cette latence doit être minimisée pour éviter les conflits et les retravails. Les technologies de Change Data Capture (CDC) et de message streaming (Apache Kafka) permettent de réduire cette latence à quelques secondes, mais au prix d'une complexité technique accrue.

**Gestion des Conflits** : Lorsque deux ingénieurs de disciplines différentes modifient simultanément des requirements interdépendants, des conflits peuvent survenir. Par exemple, un ingénieur système qui augmente l'exigence de puissance maximale du moteur électrique de 200 kW à 250 kW, tandis qu'un ingénieur hardware finalise la conception de l'onduleur dimensionné pour 200 kW. La détection automatique de ces conflits et leur résolution (manuelle ou automatisée) constituent un défi technique majeur.

**Traçabilité Bidirectionnelle** : La norme ISO 26262 impose une traçabilité bidirectionnelle complète entre les exigences de sécurité, les spécifications techniques, le code source, les résultats de tests et les analyses de risques (FMEA, FTA). Cette traçabilité doit être maintenue à jour automatiquement malgré les évolutions fréquentes des requirements. Les liens de traçabilité doivent être typés (décomposition, allocation, vérification, validation, dérivation) et versionnés pour permettre des audits rétrospectifs.

**Scalabilité et Performance** : L'architecture doit supporter plusieurs centaines d'utilisateurs concurrents (300 à 500 ingénieurs sur un projet véhicule complet), avec des temps de réponse acceptables (moins de 2 secondes pour les opérations de lecture, moins de 5 secondes pour les opérations d'écriture). Les requêtes transverses complexes, comme la génération d'une matrice de traçabilité complète ou l'analyse d'impact d'une modification de requirement, doivent s'exécuter en moins d'une minute. Cette exigence de performance impose des choix architecturaux rigoureux en termes de bases de données, de caching et d'indexation.

---

## 3. Méthodologie de Travail

### 3.1 Approche Agile sur 3 Jours

Notre équipe de 8 membres a adopté une méthodologie agile pour maximiser la productivité sur la durée limitée du hackathon (3 jours). Cette approche s'est structurée autour de stand-ups quotidiens matin et soir, de revues par pairs systématiques, d'une intégration continue des contenus dans le site web, et d'une communication fluide via messagerie instantanée et documentation partagée.

**Jour 1 (26 novembre) - Analyse et Cadrage** : La première journée a été consacrée à l'analyse approfondie de la problématique et au cadrage du projet. Le stand-up matinal a permis de répartir les tâches entre les membres de l'équipe selon leurs compétences respectives. Mehdi MAMLOUK et Léonard SEIDLITZ ont mené la recherche sur les architectures F/L/T (Functional, Logical, Technical) pour Single Source of Truth, en s'appuyant sur des sources académiques et industrielles. Jules SAYAD-BARTH a identifié les cas d'usage potentiels de l'intelligence artificielle générative et agentique, ainsi que les technologies disponibles (LLM, frameworks multi-agents). Virgil TOUCHEBOEUF a cadré le modèle d'affaires en identifiant les partenaires clés, les propositions de valeur et les flux de revenus. Clément ROUMILHAC et Aron MAAREK ont analysé les contraintes réglementaires (ISO 26262, UNECE R155) et organisationnelles (résistance au changement, compétences requises). Man Vijaybhai PATEL a initialisé le site web et défini la structure de navigation. Julien GILLES a coordonné l'ensemble et validé les orientations stratégiques. Le stand-up du soir a permis de faire le point sur les avancées et d'ajuster les priorités pour le lendemain.

**Jour 2 (27 novembre) - Développement des Scénarios** : La deuxième journée a été dédiée au développement détaillé des deux scénarios d'architecture et à leur évaluation comparative. Mehdi a détaillé l'architecture centralisée selon les trois niveaux F/L/T, en spécifiant les composants techniques (PLM central, adaptateurs, CDC, services IA, portail web) et en réalisant l'analyse SWOT. Léonard a fait de même pour l'architecture fédérée, en détaillant les référentiels locaux, l'ESB, la virtualisation de données, le MDM et les agents IA spécialisés. Jules a développé les 7 cas d'usage d'intelligence artificielle avec des bénéfices mesurables chiffrés, et a calculé le HROI sur 5 ans pour les deux scénarios. Virgil a créé le Business Model Canvas complet pour le scénario optimal. Clément et Aron ont analysé les risques et élaboré le plan de déploiement en 3 phases. Man a développé les pages du site web (scénarios, SWOT, IA, business model) avec un design moderne et responsive. Julien a créé tous les diagrammes (architectures centralisée et fédérée en Mermaid, graphiques SWOT et HROI en Python/Matplotlib, workflow de synchronisation) et assuré la coordination. Le stand-up du soir a permis d'intégrer tous les contenus et de vérifier la cohérence globale.

**Jour 3 (28 novembre) - Synthèse et Livrables** : La troisième journée a été consacrée à la synthèse des analyses et à la production des livrables finaux. Julien a rédigé le pitch CxO structuré en 4 parties (Défi, Solution, Bénéfices, HROI + Appel à l'Action) et la recommandation finale avec justification détaillée. Mehdi et Léonard ont révisé et enrichi les analyses SWOT en ajoutant des exemples concrets et des références industrielles. Jules a finalisé l'analyse HROI avec des scénarios de sensibilité et a complété les cas d'usage IA avec des détails techniques. Virgil a finalisé le Business Model Canvas et le pitch en intégrant les retours de l'équipe. Clément et Aron ont rédigé la synthèse exécutive et identifié les facteurs clés de succès. Man a finalisé le site web en ajoutant les compteurs animés, la section de téléchargement PDF et les dernières optimisations UX. L'équipe complète a généré le rapport PDF de 60+ pages en consolidant tous les contenus. Le stand-up de l'après-midi a permis de préparer la présentation finale et de répéter le pitch devant l'équipe.

### 3.2 Répartition des Rôles

La répartition des rôles au sein de l'équipe de 8 membres a été optimisée en fonction des compétences et des spécialisations de chacun :

**Julien GILLES (Chef d'équipe, IF E 8 82)** : En tant que chef d'équipe, Julien a assuré la coordination générale du projet, l'animation des stand-ups quotidiens, la validation des orientations stratégiques et la résolution des blocages. Il a également pris en charge l'architecture technique des deux scénarios, la création de tous les diagrammes (Mermaid, Python), la rédaction du pitch CxO et de la recommandation finale, ainsi que la préparation de la présentation orale.

**Mehdi MAMLOUK (Analyste Architecture, DIA E 8 82)** : Mehdi s'est spécialisé sur l'architecture centralisée, en détaillant les trois niveaux Fonctionnel, Logique et Technique. Il a réalisé la recherche bibliographique sur les architectures SSOT, identifié les composants techniques (PLM, CDC, Kafka), et mené l'analyse SWOT du scénario centralisé avec scoring quantitatif sur les 8 critères.

**Léonard SEIDLITZ (Analyste Architecture, DIA E 8 82)** : Léonard a pris en charge l'architecture fédérée, en détaillant les référentiels locaux, l'ESB, la virtualisation de données et le MDM. Il a réalisé la recherche sur les architectures distribuées et event-driven, et mené l'analyse SWOT du scénario fédéré avec identification des forces et faiblesses spécifiques.

**Jules SAYAD-BARTH (Spécialiste IA, DIA E 8 82)** : Jules, avec sa spécialisation en Data et IA, a identifié et détaillé les 7 cas d'usage d'intelligence artificielle (4 IA générative + 3 IA agentique). Il a chiffré les bénéfices mesurables de chaque cas d'usage en s'appuyant sur des benchmarks industriels, et a réalisé l'analyse HROI complète sur 5 ans avec calcul du break-even pour les deux scénarios.

**Virgil TOUCHEBOEUF (Analyste Business, MDS E 8 82)** : Virgil a créé le Business Model Canvas complet en identifiant les 9 blocs (partenaires clés, activités clés, ressources clés, propositions de valeur, relations clients, canaux, segments clients, structure de coûts, flux de revenus). Il a également contribué à l'analyse financière et au calcul du TCO sur 5 ans.

**Clément ROUMILHAC (Analyste Processus, OCC E 8 82)** : Clément a analysé les processus transverses (gestion de configuration produit, gestion de projet) et leur performance dans les deux scénarios. Il a élaboré le plan de déploiement en 3 phases avec identification des jalons et des livrables, et a contribué à l'analyse des risques.

**Aron MAAREK (Analyste Processus, OCC E 8 82)** : Aron a analysé les contraintes organisationnelles et la conformité réglementaire (ISO 26262, UNECE R155). Il a identifié les facteurs clés de succès (sponsorship exécutif, conduite du changement, qualité des données, expertise technique, amélioration continue) et les risques associés à chaque scénario.

**Man Vijaybhai PATEL (Développeur Web, DIA E 8 82)** : Man a développé le site web interactif complet avec 6 pages (accueil, scénarios, SWOT, IA/HROI, business model, équipe), en utilisant React, Tailwind CSS et des composants shadcn/ui. Il a créé les compteurs animés, intégré tous les diagrammes et visuels, et optimisé l'expérience utilisateur avec un design responsive et moderne.

### 3.3 Outils et Technologies Utilisés

Notre équipe a utilisé un ensemble d'outils et de technologies pour maximiser la productivité et la qualité des livrables :

**Recherche et Documentation** : Google Scholar et ResearchGate pour la recherche académique, sites web des éditeurs PLM (Dassault Systèmes, PTC, Siemens) pour la documentation technique, rapports d'analystes (Gartner, Forrester, McKinsey) pour les benchmarks industriels, Google Drive pour le partage de documents et la collaboration en temps réel.

**Diagrammes et Visualisations** : Mermaid pour les diagrammes d'architecture (format texte versionnable et facilement modifiable), Python avec Matplotlib et Seaborn pour les graphiques statistiques (SWOT, HROI), manus-render-diagram pour la conversion des diagrammes Mermaid en images PNG haute résolution.

**Développement Web** : React 19 pour le framework frontend, Tailwind CSS 4 pour le styling avec système de design tokens, shadcn/ui pour les composants UI modernes, Wouter pour le routing côté client, hooks personnalisés (useCountUp, useInView) pour les animations, Vite pour le bundling et le hot-reload.

**Génération de Contenu** : IA générative (GPT-4) pour l'assistance à la rédaction et la génération d'idées, Markdown pour la rédaction des contenus (format simple et portable), manus-md-to-pdf pour la conversion Markdown vers PDF avec préservation de la mise en forme.

**Communication et Coordination** : Messagerie instantanée pour la communication fluide entre membres de l'équipe, stand-ups quotidiens matin et soir pour la synchronisation, revues par pairs pour garantir la qualité des livrables, intégration continue des contenus dans le site web pour visualiser l'avancement.

---

