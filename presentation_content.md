# Présentation Hackathon - Problématique 8
## Orchestration Requirements avec Single Source of Truth

---

### Slide 1 : Page de Titre
**Titre** : Orchestration des Requirements avec Single Source of Truth
**Sous-titre** : Architecture d'Entreprise pour Véhicules Connectés Électriques
**Équipe 82** : GILLES Julien (Chef d'équipe), MAMLOUK Mehdi, SEIDLITZ Léonard, SAYAD-BARTH Jules, TOUCHEBOEUF Virgil, ROUMILHAC Clément, MAAREK Aron, PATEL Man Vijaybhai
**Date** : Hackathon 26-28 Novembre 2025
**Contexte** : Capgemini - Enterprise Architecture for Smart Products Development

---

### Slide 2 : Le Défi - Time-to-Market et Conformité
**Titre** : Un Défi Industriel Majeur pour l'Automobile Connectée

**Contexte Produit** :
Développer des véhicules connectés électriques/hybrides en 18 mois avec réutilisation maximale de composants existants, dans un contexte où les cycles traditionnels s'étendent sur 30 mois (EU) ou 20 mois (Chine).

**Trois Contraintes Critiques** :
- **Conformité Réglementaire** : ISO 26262 pour sécurité fonctionnelle, UNECE R155 pour cybersécurité. 25% du temps ingénieur consacré à la conformité selon Renault et Stellantis.
- **Complexité Croissante** : 100 millions de lignes de code dans les véhicules modernes. 20% des coûts de développement dus à des requirements mal définis selon le Software Engineering Institute.
- **Synchronisation SYS-SW-HW** : Les silos de données causent des incohérences coûteuses. Exemple : rappel Ford en octobre 2025 pour problème logiciel de caméra.

**Question Centrale** : Comment orchestrer avec une Single Source of Truth la synchronisation verticale et horizontale entre requirements fonctionnels et physiques pour SYS, SW et HW engineering en parallèle ?

---

### Slide 3 : Notre Approche - Méthodologie sur 3 Jours
**Titre** : Une Méthodologie Structurée en 3 Phases

**Jour 1 (26 novembre) - Analyse et Cadrage** :
- Analyse approfondie de la problématique et du contexte automobile
- Recherche sur les architectures F/L/T (Functional, Logical, Technical) pour Single Source of Truth
- Identification des contraintes réglementaires (ISO 26262, UNECE R155) et techniques
- Définition de 2 scénarios d'architecture : Centralisée vs Fédérée
- Répartition des tâches entre les 8 membres de l'équipe

**Jour 2 (27 novembre) - Développement des Scénarios** :
- Détail des architectures Fonctionnelle, Logique et Technique pour chaque scénario
- Analyse SWOT comparative sur 8 critères pondérés (cohérence, traçabilité, gouvernance, résilience, scalabilité, agilité, TCO, adoption)
- Identification de 7 cas d'usage IA (générative et agentique) pour automatisation et optimisation
- Calcul du HROI sur 5 ans avec analyse de break-even
- Création de tous les diagrammes et visuels (architectures, SWOT, HROI)

**Jour 3 (28 novembre) - Synthèse et Livrables** :
- Développement du Business Model Canvas pour le scénario optimal
- Rédaction du pitch CxO structuré en 4 parties
- Création du site web interactif avec compteurs animés
- Génération du rapport PDF complet de 60+ pages
- Préparation de la présentation finale

---

### Slide 4 : Scénario 1 - Architecture Centralisée
**Titre** : Single Source of Truth avec Référentiel PLM Unique

**Architecture Fonctionnelle** :
Établir une source unique de vérité pour toutes les exigences SYS, SW et HW, avec traçabilité end-to-end immédiate et synchronisation automatique entre disciplines.

**Architecture Logique** :
- **Référentiel Central PLM** : 3DExperience ou Codebeamer stockant la version autoritaire de chaque exigence avec historique complet, attributs (statut, priorité, responsable, dates), liens de traçabilité et pièces jointes.
- **Adaptateurs d'Intégration** : Connexion bidirectionnelle avec les outils d'authoring (CATIA Magic pour SysML, IDE pour SW, Altium pour HW), traduisant les formats propriétaires vers le modèle de données unifié du PLM.
- **Moteur CDC (Change Data Capture)** : Surveillance continue des modifications dans la base de données du PLM, publication d'événements sur le bus Kafka pour propagation instantanée.
- **Services IA** : Microservices consommant les événements pour génération automatique d'exigences dérivées, détection d'incohérences sémantiques, suggestion de composants réutilisables et génération de cas de test.
- **Portail Web Unifié** : Interface moderne pour visualiser les exigences, naviguer dans les matrices de traçabilité, consulter les tableaux de bord de progression et collaborer via commentaires et notifications.

**Architecture Technique** :
PostgreSQL (base de données relationnelle), Apache Kafka (message broker), Debezium (CDC), LLM GPT-4 ou Claude (IA générative), infrastructure cloud AWS ou Azure (scalabilité et haute disponibilité).

**Forces Clés** :
- Cohérence absolue des données (10/10) éliminant tout risque de divergence entre disciplines
- Traçabilité complète et immédiate (10/10) réduisant les audits de semaines à jours
- Simplicité de gouvernance (9/10) avec un seul système à administrer
- Optimisation de la réutilisation de composants (15-30% de réduction des coûts de développement)

---

### Slide 5 : Scénario 2 - Architecture Fédérée
**Titre** : Autonomie des Disciplines avec Synchronisation Orchestrée

**Architecture Fonctionnelle** :
Concilier autonomie des disciplines et cohérence globale, permettant à chaque équipe de travailler à son rythme tout en maintenant une vue unifiée pour les requêtes transverses.

**Architecture Logique** :
- **Référentiels Locaux** : Codebeamer pour SYS, Jira/Confluence pour SW, PLM spécialisé pour HW. Chaque référentiel maintient sa propre base de données et ses propres workflows.
- **Enterprise Service Bus (ESB)** : Apache Kafka et Apache Flink assurant le routage des messages entre référentiels, avec transformations complexes (enrichissement, filtrage, agrégation).
- **Couche de Virtualisation de Données** : Denodo ou Dremio offrant une abstraction SQL sur les référentiels hétérogènes, décomposant automatiquement les requêtes transverses en sous-requêtes.
- **Master Data Management (MDM)** : Informatica ou Talend maintenant les référentiels de données de référence (utilisateurs, organisations, taxonomies, statuts) et assurant leur cohérence entre systèmes.
- **Agents IA Spécialisés** : Agent SYS surveillant les exigences système, Agent SW analysant les dépendances HW, Agent HW détectant les contraintes irréalisables, Orchestrateur coordonnant et résolvant les conflits.

**Architecture Technique** :
Apache Kafka et Flink (ESB), Denodo ou Dremio (virtualisation de données), Redis (cache distribué), Informatica ou Talend (MDM), LangChain ou AutoGen (orchestration multi-agents), bases de données hétérogènes (PostgreSQL pour SYS, MongoDB pour SW, Oracle pour HW).

**Forces Clés** :
- Autonomie et agilité maximales (9/10) préservant les outils et processus préférés de chaque discipline
- Résilience excellente (9/10) sans point de défaillance unique
- Scalabilité indépendante (8/10) permettant à chaque discipline de dimensionner son infrastructure selon ses besoins
- Flexibilité technologique favorisant une approche best-of-breed

---

### Slide 6 : Analyse SWOT Comparative
**Titre** : Évaluation Rigoureuse sur 8 Critères Pondérés

**Méthodologie** :
Scoring sur 10 pour chaque critère, avec pondération selon l'importance pour le contexte automobile réglementé (cohérence données 20%, traçabilité 20%, gouvernance 15%, résilience 10%, scalabilité 10%, agilité 10%, TCO 5 ans 10%, adoption 5%).

**Résultats Quantitatifs** :
- **Architecture Centralisée** : 7.7/10 (excellente en cohérence 10/10, traçabilité 10/10, gouvernance 9/10)
- **Architecture Fédérée** : 7.3/10 (excellente en agilité 9/10, résilience 9/10, scalabilité 8/10)

**Forces Centralisée** :
Cohérence absolue éliminant tout risque de divergence, traçabilité immédiate facilitant les audits ISO 26262 et UNECE R155, simplicité de gouvernance réduisant les coûts opérationnels, optimisation de la réutilisation de composants (15-30% d'économies).

**Faiblesses Centralisée** :
Point de défaillance unique (SPOF) nécessitant des investissements importants en haute disponibilité (20-30% du budget infrastructure), latence de synchronisation pouvant créer des conflits, complexité d'intégration des adaptateurs (100-500k€ par outil), résistance organisationnelle au changement nécessitant une conduite du changement soignée (10-15% du budget total).

**Forces Fédérée** :
Autonomie et agilité préservant les investissements existants, résilience sans SPOF permettant la continuité en cas de panne partielle, scalabilité indépendante optimisant les coûts, flexibilité technologique favorisant le best-of-breed.

**Faiblesses Fédérée** :
Cohérence éventuelle avec latence de synchronisation pouvant atteindre plusieurs minutes, complexité de gouvernance distribuée rendant difficile l'application uniforme de règles, traçabilité partielle nécessitant que tous les référentiels soient disponibles, coût de maintenance élevé (20-30% du coût initial par an) avec équipe DevOps dédiée de 3-5 personnes.

---

### Slide 7 : Intelligence Artificielle - 7 Cas d'Usage Concrets
**Titre** : IA Générative et Agentique pour Automatisation et Optimisation

**IA Générative (4 cas d'usage)** :
1. **Génération Automatique d'Exigences Dérivées (CU1)** : LLM fine-tuné générant automatiquement des exigences SW et HW à partir d'exigences système. Exemple : "Le véhicule doit supporter la recharge rapide DC 150kW" génère "Le BMS doit gérer un courant de charge maximal de 400A à 375V" (SW) et "Le connecteur de charge doit supporter CCS Combo 2 avec refroidissement liquide" (HW). Bénéfice : 60-70% de réduction du temps de décomposition, économisant 720k€ par projet.

2. **Détection Automatique d'Incohérences (CU2)** : Analyse sémantique par NLP détectant contradictions, gaps et ambiguïtés. Exemples : vitesse maximale 180 km/h vs limiteur 160 km/h (contradiction), exigences ADAS sans capteurs HW (gap), "conditions extrêmes" sans spécification précise (ambiguïté). Bénéfice : 50-60% des défauts détectés en phase de design plutôt qu'en validation ou production, économisant 2.5M€ par projet.

3. **Génération Automatique de Cas de Test (CU3)** : Génération basée sur templates, standards ISO 26262 et historique des tests réussis. Traçabilité REQ-to-TEST automatique, export vers frameworks d'exécution (pytest pour SW, HIL pour HW). Bénéfice : 50-60% de réduction du temps de création des tests, économisant 200k€ par projet, augmentation de la couverture de 20-30%.

4. **Suggestion de Composants Réutilisables (CU4)** : Mesure de similarité sémantique avec exigences historiques associées à des composants existants, utilisant des embeddings vectoriels. Suggestions en temps-réel pendant la rédaction avec documentation, performances et création automatique de dépendances. Bénéfice : 25-35% d'augmentation du taux de réutilisation, réduisant les coûts de 15-20%, soit 375k€ par projet.

**IA Agentique (3 cas d'usage)** :
5. **Orchestration Multi-Agents (CU5)** : Agent SYS surveillant les exigences système et identifiant les disciplines impactées, Agent SW analysant les dépendances HW, Agent HW détectant les contraintes irréalisables, Orchestrateur coordonnant et résolvant les conflits selon des règles de priorité (sécurité avant performance avant coût). Bénéfice : 40-50% de réduction des délais de synchronisation, résolution automatique de 60-70% des conflits mineurs, économisant 100k€ par projet.

6. **Agents de Réconciliation Automatique (CU6)** : Surveillance continue des référentiels pour détecter et résoudre automatiquement les incohérences. Gestion des conflits de version (merge automatique si modifications sur attributs différents), liens orphelins (vérification historique et suppression ou alerte), incohérences de statuts (validation workflow et déclenchement vérification). Exécution en micro-batches toutes les 15 minutes (centralisé) ou toutes les heures (fédéré), maintenant un taux de cohérence >95%. Bénéfice : 70-80% de réduction de l'effort de réconciliation manuelle, économisant 100k€ par projet.

7. **Agents Prédictifs pour Gestion de Risques (CU7)** : Analyse continue des métriques projet (vélocité, nombre d'exigences restantes, taux de changements) pour prédire les retards et identifier les exigences à risque. Modèle de régression prédisant la date de livraison avec intervalle de confiance, modèle de classification identifiant les exigences susceptibles de causer des retards (basé sur volatilité, dépendances, complexité, expérience équipe), analyse de graphe identifiant les exigences critiques. Bénéfice : 20-30% de réduction des retards grâce à la détection précoce, économisant 300k€ par projet, précision de prédiction >80%.

---

### Slide 8 : HROI et Horizon Temporel
**Titre** : Investissement Rentabilisé en 12-15 Mois avec HROI de 32x sur 5 Ans

**Architecture Centralisée + IA** :
- **Investissement Initial (CAPEX)** : 1.2M€ (infrastructure cloud 200k€, licences PLM 400k€, adaptateurs 150k€, services IA 300k€, formation 150k€)
- **Coûts Annuels (OPEX)** : 540k€/an (infrastructure et licences 140k€, équipe DevOps/support 300k€, maintenance IA 80k€, formation continue 20k€)
- **Bénéfices Annuels** : 8.49M€ pour 2 projets/an (gains de productivité 1.295M€/projet, réduction défauts et risques 2.8M€/projet, optimisation opérationnelle 150k€/projet)
- **HROI sur 5 Ans** : +38.55M€ (ratio 9.9x), break-even en 12-15 mois

**Architecture Fédérée + IA** :
- **Investissement Initial (CAPEX)** : 1.3M€ (infrastructure ESB/MDM 300k€, licences référentiels locaux 300k€, adaptateurs 200k€, services IA 350k€, formation 150k€)
- **Coûts Annuels (OPEX)** : 780k€/an (infrastructure et licences 160k€, équipe DevOps/support 500k€, maintenance IA 100k€, formation continue 20k€)
- **Bénéfices Annuels** : 7.56M€ pour 2 projets/an (gains de productivité 1.06M€/projet, réduction défauts et risques 2.55M€/projet, optimisation opérationnelle 170k€/projet)
- **HROI sur 5 Ans** : +32.6M€ (ratio 6.3x), break-even en 15-18 mois

**Comparaison et Recommandation** :
L'architecture centralisée offre un HROI supérieur (+38.55M€ vs +32.6M€) et un break-even plus rapide (12-15 mois vs 15-18 mois) grâce à des OPEX plus faibles et des bénéfices légèrement supérieurs. L'investissement dans l'IA devient bénéfique dès la première année pour les deux scénarios, avec un HROI positif dès le premier projet.

---

### Slide 9 : Business Model Canvas
**Titre** : Modèle d'Affaires pour Architecture Centralisée + IA

**Partenaires Clés** :
Dassault Systèmes (3DExperience) ou PTC (Codebeamer) pour le PLM central, AWS ou Azure pour l'infrastructure cloud, OpenAI ou Anthropic pour les modèles de langage, fournisseurs Tier 1 pour la collaboration sur exigences partagées, organismes de certification (TÜV, UTAC) pour les audits accélérés.

**Activités Clés** :
Implémentation du PLM centralisé avec configuration des workflows et templates, développement des adaptateurs d'intégration avec outils d'authoring, fine-tuning des modèles IA sur le corpus d'exigences automotive, déploiement des agents IA spécialisés, gouvernance et formation pour assurer l'adoption, amélioration continue basée sur les retours utilisateurs et métriques d'usage.

**Ressources Clés** :
Infrastructure cloud scalable pour 300+ utilisateurs avec haute disponibilité, licences PLM (200-300 selon la taille), infrastructure GPU pour entraînement et inférence des modèles IA, équipe DevOps (3-5 personnes), data scientists (2-3 personnes), corpus historique de 50k+ exigences pour fine-tuning.

**Propositions de Valeur** :
Pour les ingénieurs : productivité accrue (60-70% de réduction du temps de décomposition), assistance intelligente (suggestions de composants, détection d'erreurs), meilleure qualité (moins de défauts, plus de réutilisation). Pour les managers : visibilité complète (tableaux de bord temps-réel, prédiction de délais), réduction des risques (détection précoce des problèmes, actions correctives proactives). Pour la direction : time-to-market réduit (10-15% plus rapide), coûts maîtrisés (15-20% de réduction), conformité garantie (audits simplifiés, traçabilité rigoureuse).

**Relations Clients** :
Support technique multi-niveaux (L1 hotline, L2 experts fonctionnels, L3 développeurs), formation continue (webinaires, tutoriels, documentation), communauté d'utilisateurs (forum, partage de bonnes pratiques), revues trimestrielles avec stakeholders clés.

**Canaux de Distribution** :
Portail web unifié (interface moderne et responsive), plugins pour outils d'authoring (CATIA Magic, IDE, Altium), APIs REST pour intégration avec autres systèmes (ERP, MES, outils de test), applications mobiles (iOS, Android) pour accès en lecture en déplacement.

**Segments de Clients** :
Constructeurs automobiles (OEM) développant des véhicules connectés, électriques ou autonomes, équipementiers Tier 1 développant des systèmes complexes (ADAS, powertrain électrique), organismes de certification et autorités réglementaires utilisant les rapports de traçabilité.

**Structure de Coûts** :
CAPEX initial de 1.2M€ (infrastructure, licences, développement adaptateurs et IA, formation), OPEX annuel de 540k€ (infrastructure, licences, équipe DevOps/support, maintenance IA, formation continue).

**Flux de Revenus (Bénéfices)** :
Gains de productivité (1.295M€/projet), réduction des défauts et risques (2.8M€/projet), optimisation opérationnelle (150k€/projet), total de 4.245M€ par projet, multiplié par 2 projets/an générant 8.49M€ de bénéfices annuels.

---

### Slide 10 : Pitch CxO - Convaincre la Direction
**Titre** : Investissez Aujourd'hui pour Dominer Demain

**Le Défi** :
Développer des véhicules connectés électriques/hybrides en 18 mois avec réutilisation maximale de composants. Les silos de données créent des incohérences coûteuses, la traçabilité fragmentée ralentit les audits ISO 26262 et UNECE R155, les retards sont endémiques (30-40% des projets dépassent leurs délais), les défauts tardifs coûtent 10 à 100 fois plus cher qu'en phase de design.

**La Solution** :
Architecture centralisée avec référentiel PLM unique (3DExperience ou Codebeamer), augmentée par l'IA générative et agentique. Référentiel central établissant une seule version de vérité, synchronisation temps-réel via CDC et Kafka propageant les modifications en quelques secondes, IA générative automatisant la génération d'exigences (60-70% plus rapide), la détection d'incohérences (50-60% des défauts en design), la suggestion de composants réutilisables (25-35% d'augmentation) et la génération de tests (50-60% plus rapide). IA agentique orchestrant la synchronisation et résolvant automatiquement 60-70% des conflits mineurs.

**Les Bénéfices** :
Time-to-market réduit de 10-15% (18 mois → 15-16 mois) grâce à la synchronisation temps-réel et l'automatisation. Coûts réduits de 15-20%, soit 4.2M€ par projet (gains de productivité 1.3M€, réduction défauts 2.8M€, optimisation opérationnelle 150k€). Qualité améliorée avec 30-40% de réduction du taux de défauts échappés, conformité réglementaire garantie, audits simplifiés (semaines → jours).

**Le HROI** :
Investissement initial de 1.2M€, bénéfices annuels de 8.2M€ (pour 2 projets/an), HROI sur 5 ans de +38.75M€ (ratio 32x), break-even en 12-15 mois. Ne rien faire coûte 41M€ en opportunités manquées sur 5 ans. Tesla utilise l'IA pour réduire de 30% le temps de design, Volvo a adopté 3DExperience pour ses véhicules électriques, BMW investit 500M€ dans l'IA générative automotive.

**L'Appel à l'Action** :
Nous sollicitons votre approbation pour un budget de 1.2M€ pour l'implémentation complète (CAPEX), le lancement immédiat de la Phase 1 (pilote sur 4 mois) sur un projet non-critique, et l'engagement de la Direction (sponsorship exécutif, communication, allocation des ressources). Transformons ensemble l'ambition en réalité : des véhicules connectés de classe mondiale en 15-16 mois, avec une qualité supérieure et des coûts maîtrisés.

---

### Slide 11 : Recommandation Finale
**Titre** : Architecture Centralisée + IA pour Sécuriser Time-to-Market et Conformité

**Recommandation** :
Nous recommandons l'architecture centralisée avec IA générative et agentique pour le développement de véhicules connectés électriques/hybrides en 18 mois.

**Justification** :
- **Conformité Réglementaire Critique** : ISO 26262 et UNECE R155 exigent une traçabilité rigoureuse que seule l'architecture centralisée garantit nativement. Les audits sont simplifiés, passant de plusieurs semaines à quelques jours.
- **Délai Serré de 18 Mois** : La cohérence absolue réduit les itérations de réconciliation qui peuvent ajouter des semaines au planning. La synchronisation temps-réel élimine les cycles de réconciliation hebdomadaires.
- **Complexité des Véhicules Connectés** : Avec des milliers d'exigences interdépendantes entre SYS, SW et HW, une forte synchronisation est nécessaire. Le référentiel central garantit cette cohérence.
- **Réutilisation de Composants** : La recherche centralisée facilite l'identification de composants existants, évitant les développements redondants et réduisant les coûts de 15-30%.
- **HROI Supérieur** : +38.75M€ sur 5 ans avec break-even en 12-15 mois, contre +32.6M€ et 15-18 mois pour l'architecture fédérée.

**Plan de Déploiement en 3 Phases (12 mois)** :
- **Phase 1 (mois 1-4)** : Pilote sur projet non-critique avec 30 utilisateurs. Implémentation du PLM central, développement d'un adaptateur (CATIA Magic), déploiement d'un service IA (génération d'exigences), formation des utilisateurs pilotes. Objectif : valider l'approche et ajuster.
- **Phase 2 (mois 5-8)** : Déploiement sur projet principal avec 150 utilisateurs. Développement des adaptateurs restants (IDE SW, Altium HW), déploiement de tous les services IA, migration des exigences existantes, formation de tous les utilisateurs. Objectif : rendre la solution opérationnelle.
- **Phase 3 (mois 9-12)** : Optimisation et extension avec 300 utilisateurs. Optimisation des performances, ajout de fonctionnalités avancées (Digital Twin, collaboration fournisseurs), extension à d'autres projets, amélioration continue des modèles IA. Objectif : maximiser la valeur et préparer la généralisation.

**Facteurs Clés de Succès** :
Sponsorship exécutif pour surmonter les résistances, conduite du changement soignée (communication, formation, accompagnement), qualité des données avec nettoyage et migration soignés, expertise technique (équipe compétente en PLM, intégration et IA), amélioration continue basée sur les retours et métriques.

---

### Slide 12 : Organisation de l'Équipe sur 3 Jours
**Titre** : Méthodologie Agile et Répartition des Tâches

**Composition de l'Équipe (8 membres)** :
- **GILLES Julien** (Chef d'équipe, IF E 8 82) : Coordination générale, architecture technique, présentation finale
- **MAMLOUK Mehdi** (DIA E 8 82) : Analyste Architecture, recherche architectures F/L/T, analyse SWOT scénario centralisé
- **SEIDLITZ Léonard** (DIA E 8 82) : Analyste Architecture, recherche architectures fédérées, analyse SWOT scénario fédéré
- **SAYAD-BARTH Jules** (DIA E 8 82) : Spécialiste IA, cas d'usage IA générative et agentique, analyse HROI
- **TOUCHEBOEUF Virgil** (MDS E 8 82) : Analyste Business, Business Model Canvas, analyse financière
- **ROUMILHAC Clément** (OCC E 8 82) : Analyste Processus, workflows, gestion des risques
- **MAAREK Aron** (OCC E 8 82) : Analyste Processus, contraintes organisationnelles, conformité
- **PATEL Man Vijaybhai** (DIA E 8 82) : Développeur Web, développement du site, intégration des contenus

**Jour 1 (26 novembre) - Analyse et Cadrage** :
Stand-up matin : répartition des tâches et définition des objectifs. Mehdi et Léonard : recherche sur les architectures SSOT et définition des scénarios. Jules : identification des cas d'usage IA et technologies disponibles. Virgil : cadrage du modèle d'affaires. Clément et Aron : analyse des contraintes réglementaires et organisationnelles. Man : initialisation du site web et structure de navigation. Julien : coordination et validation des orientations. Stand-up soir : revue des avancées et ajustements.

**Jour 2 (27 novembre) - Développement des Scénarios** :
Stand-up matin : synchronisation et priorisation. Mehdi : détail de l'architecture centralisée (F/L/T) et SWOT. Léonard : détail de l'architecture fédérée (F/L/T) et SWOT. Jules : développement des 7 cas d'usage IA et calcul HROI. Virgil : création du Business Model Canvas. Clément et Aron : analyse des risques et plan de déploiement. Man : développement des pages du site (scénarios, SWOT, IA, business model). Julien : création des diagrammes (architectures, SWOT, HROI) et coordination. Stand-up soir : intégration des contenus et vérification de la cohérence.

**Jour 3 (28 novembre) - Synthèse et Livrables** :
Stand-up matin : finalisation des livrables. Julien : rédaction du pitch CxO et de la recommandation finale. Mehdi et Léonard : révision et enrichissement des analyses SWOT. Jules : finalisation de l'analyse HROI et des cas d'usage IA. Virgil : finalisation du Business Model Canvas et du pitch. Clément et Aron : rédaction de la synthèse exécutive et des facteurs clés de succès. Man : finalisation du site web, ajout des compteurs animés et du téléchargement PDF. Équipe complète : génération du rapport PDF complet de 60+ pages. Stand-up après-midi : préparation de la présentation finale et répétition. Présentation finale au jury.

**Méthodologie de Travail** :
Approche agile avec stand-ups quotidiens matin et soir, revues par pairs pour garantir la qualité, intégration continue des contenus dans le site web, communication fluide via messagerie instantanée, documentation partagée sur Google Drive, utilisation d'outils collaboratifs (Miro pour les diagrammes, Notion pour les notes).

---

### Slide 13 : Livrables Finaux
**Titre** : Un Package Complet pour la Décision

**Site Web Interactif** :
- Page d'accueil avec présentation du projet et compteurs animés des métriques clés (70% réduction effort, +38.75M€ HROI, 12 mois break-even)
- Page Scénarios d'Architecture détaillant les architectures centralisée et fédérée (F/L/T)
- Page Analyse SWOT avec comparaison détaillée sur 8 critères pondérés
- Page Cas d'Usage IA présentant les 7 cas d'usage avec bénéfices mesurables
- Page Business Model & Pitch avec le Business Model Canvas et le pitch CxO structuré
- Page Équipe présentant les 8 membres et la répartition des tâches
- Section de téléchargement PDF proéminente sur la page d'accueil

**Rapport PDF Complet (60+ pages)** :
- Résumé exécutif avec recommandation claire
- Contexte du problème et contraintes identifiées
- 2 scénarios d'architecture détaillés (F/L/T) avec diagrammes
- Analyse SWOT comparative avec scoring quantitatif
- 7 cas d'usage IA (générative et agentique) avec bénéfices mesurables
- Analyse HROI sur 5 ans avec break-even et comparaison des scénarios
- Business Model Canvas complet
- Pitch CxO structuré en 4 parties
- Plan de déploiement en 3 phases sur 12 mois
- Facteurs clés de succès et gestion des risques
- Annexes (équipe, méthodologie, glossaire)

**Diagrammes et Visuels** :
- Diagramme d'architecture centralisée (Mermaid)
- Diagramme d'architecture fédérée (Mermaid)
- Graphique de comparaison SWOT (Python/Matplotlib)
- Graphique HROI sur 5 ans (Python/Matplotlib)
- Diagramme de workflow de synchronisation (Mermaid)
- Business Model Canvas (image générée par IA)

**Présentation PowerPoint** :
- 13 slides structurées couvrant tous les aspects du projet
- Visuels professionnels et données quantitatives
- Narration claire du défi à la solution et au HROI
- Prête pour présentation au COO et à la direction

---

### Slide 14 : Conclusion et Prochaines Étapes
**Titre** : Prêts à Transformer l'Ambition en Réalité

**Synthèse** :
Nous avons présenté une analyse complète de l'orchestration des requirements pour le développement de véhicules connectés électriques/hybrides en 18 mois. Deux scénarios d'architecture ont été évalués en détail (centralisée et fédérée), avec une recommandation claire pour l'architecture centralisée augmentée par l'IA générative et agentique.

**Bénéfices Clés** :
- **Time-to-Market** : Réduction de 10-15% (18 mois → 15-16 mois)
- **Coûts** : Réduction de 15-20%, soit 4.2M€ par projet
- **Qualité** : Réduction de 30-40% du taux de défauts échappés
- **Conformité** : Traçabilité rigoureuse facilitant les audits ISO 26262 et UNECE R155
- **HROI** : +38.75M€ sur 5 ans avec break-even en 12-15 mois

**Prochaines Étapes** :
1. **Validation de la Direction** : Approbation du budget de 1.2M€ et engagement exécutif
2. **Lancement Phase 1 (Pilote)** : Sélection du projet non-critique, constitution de l'équipe projet, kick-off dans les 2 semaines
3. **Sélection des Partenaires** : Choix du PLM (3DExperience ou Codebeamer), sélection du cloud provider (AWS ou Azure), sélection du fournisseur IA (OpenAI ou Anthropic)
4. **Constitution de l'Équipe** : Recrutement ou allocation de l'équipe DevOps (3 personnes), recrutement ou allocation des data scientists (2 personnes), identification des champions utilisateurs pour le pilote
5. **Préparation des Données** : Nettoyage et migration des exigences existantes, constitution du corpus d'entraînement pour les modèles IA, définition des taxonomies et standards

**Contact** :
Équipe 82 - Problème 8 - Hackathon Requirements Orchestration
Chef d'équipe : Julien GILLES (julien.gilles@edu.devinci.fr)

**Merci pour votre attention. Nous sommes prêts à répondre à vos questions.**
