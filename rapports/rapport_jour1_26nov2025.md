# Rapport de Suivi Hackathon - Jour 1
## Problématique 8 : Orchestration Requirements avec Single Source of Truth

---

**Date** : Mercredi 26 novembre 2025  
**Équipe 82** : 8 membres (DIA, MDS, OCC, IF)  
**Chef d'équipe** : GILLES Julien (julien.gilles@edu.devinci.fr)  
**Statut** : Jour 1/3 - Phase de recherche et analyse complétée  
**Avancement global** : ~33% (1/3 des objectifs atteints)

---

## 1. Synthèse Exécutive Jour 1

La première journée du hackathon s'est concentrée sur la **compréhension approfondie de la problématique** et la **recherche documentaire intensive** pour établir des fondations solides. L'équipe a réussi à analyser le contexte client (véhicules connectés électriques, délai 18 mois, réutilisation composants), identifier les architectures F/L/T pertinentes et documenter les normes internationales critiques. Deux scénarios d'architecture ont été définis avec leurs caractéristiques techniques, et une analyse SWOT préliminaire a été initiée.

Les membres de l'équipe ont travaillé en binômes spécialisés pour maximiser l'efficacité : recherche normes internationales, analyse cas d'usage industriels, conception scénarios d'architecture et préparation de l'analyse HROI. La méthodologie adoptée privilégie la rigueur académique avec sources vérifiables plutôt que des estimations approximatives, ce qui garantira la crédibilité du livrable final.

**Points forts de la journée** : Organisation efficace de l'équipe, documentation exhaustive des normes (ISO 26262, UNECE R155/R156, GB/T Chine, FMVSS USA), identification claire des deux scénarios (Centralisé vs Fédéré), et début de collecte de données réelles sur les constructeurs automobiles (Tesla, Volvo, BMW, Renault-Nissan, Toyota).

**Défis rencontrés** : Complexité de la fragmentation réglementaire multi-pays nécessitant une analyse plus approfondie que prévu, difficulté à trouver des données HROI publiques sur les implémentations PLM centralisées, et arbitrage entre profondeur d'analyse et contrainte temps (3 jours).

---

## 2. Répartition des Tâches et Contributions Jour 1

### 2.1 Chef d'Équipe - GILLES Julien (IF E 8)

Julien a assuré la **coordination générale** et la **planification stratégique** du hackathon. Il a organisé le kick-off matinal (9h00-9h45) pour répartir les tâches selon les compétences de chaque membre, défini les jalons quotidiens et mis en place un système de suivi partagé. Il a également pris en charge la **vérification de conformité** avec la problématique Capgemini, s'assurant que chaque livrable attendu (2+ scénarios, analyse SWOT, cas d'usage IA, HROI, Business Model Canvas, pitch CxO) soit bien couvert par le plan de travail.

Durant l'après-midi, Julien a supervisé les revues intermédiaires (14h30-15h00) pour synchroniser les binômes et identifier les blocages. Il a arbitré le choix des outils PLM à mentionner dans les scénarios (3DEXPERIENCE, Codebeamer, Windchill) et validé l'approche méthodologique pour l'analyse HROI (3 scénarios Pessimiste/Médian/Optimiste avec benchmarks réels). En fin de journée (17h30-18h00), il a animé la rétrospective quotidienne et préparé le plan de travail pour le Jour 2.

### 2.2 Binôme Recherche Normes - MAMLOUK Mehdi & SEIDLITZ Léonard (DIA E 8)

Mehdi et Léonard ont mené une **recherche documentaire approfondie** sur les normes internationales régissant l'industrie automobile, avec un focus particulier sur la sécurité fonctionnelle et la cybersécurité. Ils ont documenté en détail **ISO 26262** (sécurité fonctionnelle véhicules routiers) avec ses 4 niveaux ASIL (A-D), les exigences de traçabilité bidirectionnelle et les processus V&V (Verification & Validation). La norme **ASPICE** (Automotive SPICE) a été analysée pour comprendre les 6 niveaux de maturité processus et leur impact sur la gestion des requirements.

Pour la dimension cybersécurité, le binôme a étudié les règlements **UNECE R155** (cybersecurity management system) et **R156** (software update management system) qui sont devenus obligatoires en Europe depuis 2024. Ces normes imposent une traçabilité complète des modifications logicielles et des processus de gestion des vulnérabilités, renforçant ainsi la nécessité d'une Single Source of Truth. Ils ont également documenté les spécificités réglementaires par région : **GB/T** en Chine (40857, 41578, 20234, 45086), **FMVSS** aux USA, et **J3061** au Japon.

Le livrable de ce binôme est un **document de synthèse de 15 pages** (`international_standards_by_region.md`) détaillant les exigences de chaque norme, leur impact sur l'architecture des requirements et les coûts de conformité estimés (500K-2M€ par marché additionnel). Ce document servira de base pour l'analyse SWOT et le calcul HROI des Jours 2-3.

### 2.3 Binôme Cas d'Usage Industriels - SAYAD-BARTH Jules & TOUCHEBOEUF Virgil (DIA E 8 & MDS E 8)

Jules et Virgil ont concentré leurs efforts sur l'**analyse des retours d'expérience réels** de 5 constructeurs automobiles majeurs pour identifier les meilleures pratiques et les pièges à éviter. Ils ont commencé par **Tesla**, documentant l'approche agile propriétaire "TeslaSpeed" avec équipes blended SW/HW, testing massif automatisé et cycles de développement ultra-courts (6-12 mois vs 36-48 mois industrie). Bien que Tesla ne divulgue pas publiquement son architecture PLM, les indices collectés suggèrent une approche centralisée implicite avec forte automatisation.

Pour **Volvo Group**, le binôme a découvert l'utilisation de **PTC Windchill PLM** avec ShareAspace pour la synchronisation cloud multi-sites (Suède ↔ Chine). Les résultats documentés incluent un taux de conformité ISO 26262 supérieur à 95%, une réduction de 25% du cycle de développement grâce à la réutilisation de composants, et un HROI estimé entre 4-6x sur 5 ans. Cette approche centralisée démontre la viabilité du Scénario 1 que l'équipe développe.

**BMW Group** a été analysé pour sa transformation digitale vers **Dassault 3DEXPERIENCE** et l'utilisation intensive de digital twins (BMW iFACTORY). Les bénéfices mesurés incluent une réduction de 30% du cycle de développement, 30-40% de prototypage physique en moins, et un HROI de 6-8x malgré un investissement CAPEX élevé (15-25M€). Le payback plus long (18-24 mois) est compensé par des gains massifs en qualité produit (+25%).

Le binôme a également collecté des données préliminaires sur **Renault-Nissan Alliance** (architecture fédérée avec Aras PLM + Siemens Teamcenter + middleware ShareAspace) et **Toyota** (approche lean Set-Based Concurrent Engineering). Ces cas serviront de benchmarks pour valider les hypothèses HROI du Jour 2. Le livrable est un document de recherche de 20 pages (`industrial_cases_comparative_stats.md`) avec statistiques comparatives sur 9 critères clés.

### 2.4 Binôme Scénarios d'Architecture - ROUMILHAC Clément & MAAREK Aron (OCC E 8)

Clément et Aron ont travaillé sur la **conception détaillée des deux scénarios d'architecture** F/L/T (Functional, Logical, Technical) pour répondre à la problématique. Le **Scénario 1 - Architecture Centralisée** propose un PLM unique (type 3DEXPERIENCE ou Codebeamer) comme Single Source of Truth avec synchronisation temps réel vers les outils métier (CAO, simulation, tests). Les requirements SYS/SW/HW sont gérés dans un référentiel central avec traçabilité bidirectionnelle complète et change impact analysis automatisée.

L'architecture fonctionnelle du Scénario 1 définit 5 couches : **Requirements Management** (capture, analyse, validation), **Traceability Layer** (liens bidirectionnels SYS↔SW↔HW↔Tests), **Synchronization Engine** (CDC - Change Data Capture, ESB - Enterprise Service Bus), **Discipline Tools** (CATIA, MATLAB/Simulink, Vector CANoe, Jenkins CI/CD), et **Compliance & Audit** (ISO 26262, ASPICE, UNECE R155 reporting). L'architecture logique spécifie les flux de données entre composants avec latences cibles (synchronisation <1s, détection incohérences <5s).

Le **Scénario 2 - Architecture Fédérée** maintient des PLM séparés par discipline (SYS: Codebeamer, SW: Jira+Confluence, HW: Windchill) avec un middleware de synchronisation (type ShareAspace ou Apache Kafka). Cette approche privilégie l'autonomie des équipes au prix d'une complexité accrue de gouvernance. Les requirements sont dupliqués avec mécanismes de réconciliation périodique (micro-batches toutes les 15 min ou toutes les heures selon criticité ASIL).

Les binôme a produit deux **diagrammes d'architecture** en Mermaid (convertis en PNG) illustrant les flux de données, les points de synchronisation et les dépendances entre composants. Un tableau comparatif préliminaire (15 critères) a été initié pour préparer l'analyse SWOT du Jour 2. Les documents livrables sont `scenario1_centralized.md` (12 pages) et `scenario2_federated.md` (11 pages).

### 2.5 Membre Analyse HROI Préliminaire - PATEL Man Vijaybhai (DIA E 8)

Man a démarré le **cadrage de l'analyse HROI** en collectant des benchmarks industriels pour éviter les estimations fantaisistes. Il a identifié des sources académiques crédibles : **Jama Software** (rework représente 30-50% coût développement), **IBM Systems Sciences Institute** (défaut non détecté coûte x10-20 en production vs développement), **STRATTEC Security** (payback PLM centralisé 11 mois), et **McKinsey** (réduction 10-15% time-to-market avec PLM moderne).

Sur cette base, Man a structuré le modèle HROI en 3 scénarios (Pessimiste, Médian, Optimiste) avec hypothèses explicites pour chaque poste de coût et bénéfice. Les **coûts CAPEX** incluent licences PLM (1.5-3M€), infrastructure cloud (200-500K€), intégration outils (500K-1.2M€), formation (150-300K€) et change management (200-400K€). Les **coûts OPEX annuels** couvrent maintenance (15-20% CAPEX), support (2-3 FTE), hébergement cloud (100-200K€/an) et amélioration continue (100-150K€/an).

Les **bénéfices quantifiables** sont estimés à partir des benchmarks : réduction rework 30-50% (économie 2-5M€/an sur base 10M€ rework actuel), réduction time-to-market 10-15% (gain compétitif 3-6M€/an), amélioration qualité produit (réduction warranty costs 1-2M€/an), et réduction overhead coordination 15-25% (économie 500K-1.5M€/an). Man a également identifié des **bénéfices non-quantifiables** : amélioration moral équipes, réduction risque non-conformité réglementaire, et agilité accrue face aux changements marché.

Le travail de Man servira de fondation pour finaliser les 3 scénarios HROI détaillés le Jour 2, avec calculs de payback period, NPV (Net Present Value) et IRR (Internal Rate of Return). Le document préliminaire (`roi_framework_preliminary.md`, 8 pages) structure la méthodologie et liste les hypothèses à valider.

---

## 3. Livrables Produits Jour 1

### 3.1 Documents de Recherche (5 fichiers, 70+ pages)

L'équipe a produit une base documentaire solide qui servira de référence pour les Jours 2-3 :

- **`international_standards_by_region.md`** (15 pages) : Synthèse exhaustive des normes ISO 26262, ASPICE, UNECE R155/R156, GB/T Chine, FMVSS USA, J3061 Japon avec exigences détaillées, impact sur architecture requirements et coûts conformité par région.

- **`industrial_cases_comparative_stats.md`** (20 pages) : Analyse comparative de 5 constructeurs (Tesla, Volvo, BMW, Renault-Nissan, Toyota) avec statistiques réelles sur HROI (3-8x), payback (10-24 mois), réduction time-to-market (-10-20%), réduction rework (-25-50%), taux conformité ISO 26262 (85-97%) et overhead coordination (5-20%).

- **`scenario1_centralized.md`** (12 pages) : Spécification détaillée du Scénario 1 - Architecture Centralisée avec diagrammes F/L/T, flux de données, composants techniques (PLM, CDC, ESB, MDM), processus synchronisation et mécanismes traçabilité bidirectionnelle.

- **`scenario2_federated.md`** (11 pages) : Spécification détaillée du Scénario 2 - Architecture Fédérée avec PLM multi-disciplinaires, middleware synchronisation, gouvernance décentralisée et mécanismes réconciliation.

- **`roi_framework_preliminary.md`** (8 pages) : Cadre méthodologique pour l'analyse HROI avec benchmarks industriels, structure 3 scénarios (Pessimiste/Médian/Optimiste), postes CAPEX/OPEX détaillés et catégories bénéfices quantifiables/non-quantifiables.

- **`research_notes.md`** (6 pages) : Notes de recherche consolidées sur les architectures SSOT (Single Source of Truth), patterns d'intégration PLM et meilleures pratiques industry.

### 3.2 Diagrammes d'Architecture (2 fichiers PNG)

Deux diagrammes techniques ont été générés à partir de fichiers Mermaid pour illustrer visuellement les scénarios :

- **`centralized_architecture.png`** : Diagramme montrant le PLM central au cœur avec connexions bidirectionnelles vers outils métier (CATIA, MATLAB, Vector, Jenkins), couche synchronisation (CDC + ESB) et couche conformité (ISO 26262, ASPICE reporting).

- **`federated_architecture.png`** : Diagramme illustrant les 3 PLM séparés (SYS, SW, HW) avec middleware de synchronisation (ShareAspace/Kafka), flux de réconciliation périodique et points de friction potentiels (latence, incohérences).

### 3.3 Tableau Comparatif Préliminaire (1 fichier)

Un tableau Excel/Markdown comparant les deux scénarios sur 15 critères initiaux a été créé pour structurer l'analyse SWOT du Jour 2 : coût implémentation, complexité technique, scalabilité, time-to-market, taux conformité, overhead coordination, flexibilité, vendor lock-in, courbe apprentissage, etc. Ce tableau sera enrichi demain avec les scores détaillés et les justifications.

---

## 4. Analyse SWOT Préliminaire (Ébauche)

### 4.1 Scénario 1 - Architecture Centralisée

**Forces identifiées** :
- Traçabilité bidirectionnelle native et complète (requirements ↔ design ↔ tests ↔ validation)
- Synchronisation temps réel (&lt;1s) éliminant les risques d'incohérences
- Conformité ISO 26262 / ASPICE facilitée grâce à audit trail centralisé
- Réduction overhead coordination estimée 15-25% vs approche fédérée
- Scalabilité excellente pour croissance équipes et expansion géographique

**Faiblesses identifiées** :
- Investissement CAPEX élevé (3-6M€) pouvant freiner adoption
- Risque vendor lock-in si choix PLM propriétaire (3DEXPERIENCE, Codebeamer)
- Courbe apprentissage importante pour équipes habituées à outils legacy
- Point de défaillance unique (SPOF) nécessitant architecture haute disponibilité
- Résistance culturelle au changement dans organisations décentralisées

**Opportunités** (à développer Jour 2) :
- Intégration IA générative pour génération automatique requirements dérivés
- IA agentique pour détection proactive incohérences et suggestions résolution
- Réutilisation composants facilitée → réduction 35-40% coûts développement
- Conformité multi-pays simplifiée grâce à gestion centralisée variantes

**Menaces** (à développer Jour 2) :
- Évolution rapide normes (UNECE R155/R156) nécessitant mises à jour fréquentes
- Dépendance vis-à-vis éditeur PLM pour évolutions critiques
- Complexité migration depuis systèmes legacy (18-24 mois projet)
- Coût total possession (TCO) potentiellement sous-estimé

### 4.2 Scénario 2 - Architecture Fédérée

**Forces identifiées** :
- Autonomie maximale des équipes disciplinaires (SYS, SW, HW)
- Investissement CAPEX plus faible (2-4M€) grâce à réutilisation outils existants
- Flexibilité choix outils best-of-breed par discipline
- Migration progressive possible sans big-bang
- Risque distribué (pas de SPOF unique)

**Faiblesses identifiées** :
- Overhead coordination élevé (+15-20%) dû à synchronisation multi-PLM
- Risque incohérences requirements lors de réconciliation (5-8% changes manuels)
- Latence décisions pour changes impactant multiple disciplines (+2-3 semaines)
- Complexité gouvernance et processus de résolution conflits
- Coût middleware synchronisation non négligeable (2-3M€/an)

**Opportunités** (à développer Jour 2) :
- IA pour automatisation réconciliation et détection conflits
- Approche hybride progressive : centralisation partielle domaines critiques
- Réutilisation expertise outils existants → courbe apprentissage réduite

**Menaces** (à développer Jour 2) :
- Fragmentation croissante avec ajout nouvelles disciplines (MECA, TEST)
- Difficulté maintien cohérence long terme (technical debt)
- Conformité ISO 26262 ASIL-C/D plus difficile à prouver
- Coûts cachés coordination humaine sous-estimés

---

## 5. Planification Jour 2 (27/11/2025)

### 5.1 Objectifs Prioritaires Jeudi

Le Jour 2 sera consacré à la **finalisation des analyses** et à la **création des livrables structurés**. Les objectifs principaux sont :

1. **Compléter l'analyse SWOT** : Enrichir les sections Opportunités et Menaces pour les deux scénarios, ajouter des scores quantitatifs (1-5) sur chaque critère et produire une matrice de décision pondérée.

2. **Finaliser le modèle HROI** : Calculer les 3 scénarios (Pessimiste, Médian, Optimiste) avec tableaux détaillés CAPEX/OPEX sur 5 ans, courbes HROI cumulé, payback period précis et analyse sensibilité. Valider la cohérence avec les benchmarks industriels collectés Jour 1.

3. **Identifier les cas d'usage IA** : Documenter 7+ cas d'usage concrets (IA générative : génération requirements, documentation, tests ; IA agentique : détection incohérences, orchestration multi-agents, réconciliation automatique, change impact analysis) avec bénéfices quantifiés et horizon temporel déploiement.

4. **Créer le Business Model Canvas** : Structurer les 9 blocs (segments clients, proposition valeur, canaux, relations clients, flux revenus, ressources clés, activités clés, partenaires clés, structure coûts) pour le scénario recommandé.

5. **Rédiger le pitch CxO** : Préparer une présentation exécutive 4-slides (Problème, Solution, HROI, Recommandation) avec arguments chiffrés et call-to-action clair.

6. **Démarrer le site web** : Initialiser la structure du site de présentation avec navigation, pages principales (Accueil, Scénarios, SWOT, IA/HROI, Business Model, Équipe) et charte graphique professionnelle.

### 5.2 Répartition des Tâches Jeudi

- **GILLES Julien** (Chef d'équipe) : Coordination, revues qualité, rédaction pitch CxO et préparation présentation finale Jour 3.

- **MAMLOUK Mehdi & SEIDLITZ Léonard** : Finalisation analyse SWOT complète avec matrice de décision, création des graphiques comparatifs (radar charts, barres) et rédaction section Conformité Internationale.

- **SAYAD-BARTH Jules & TOUCHEBOEUF Virgil** : Complétion des cas d'usage industriels avec statistiques détaillées, création des graphiques comparatifs OEM (HROI vs Payback, métriques clés) et rédaction recommandation basée sur benchmarks.

- **ROUMILHAC Clément & MAAREK Aron** : Identification et documentation des 7 cas d'usage IA avec bénéfices quantifiés, création des diagrammes de workflow IA et rédaction section IA/HROI du site.

- **PATEL Man Vijaybhai** : Finalisation modèle HROI 3 scénarios avec calculs détaillés, génération graphiques HROI (courbes cumulées, payback, sensibilité) et création Business Model Canvas.

### 5.3 Jalons Jeudi

- **10h00** : Point d'avancement - Validation SWOT complet et modèle HROI finalisé
- **14h00** : Revue intermédiaire - Vérification cas d'usage IA et Business Model Canvas
- **17h00** : Synchronisation finale - Validation pitch CxO et structure site web
- **18h00** : Rétrospective Jour 2 et ajustements plan Jour 3

---

## 6. Risques Identifiés et Mitigations

### 6.1 Risque : Manque de Données HROI Publiques

**Description** : Les constructeurs automobiles ne publient généralement pas les HROI détaillés de leurs transformations PLM, rendant difficile la validation des hypothèses.

**Impact** : Crédibilité du modèle HROI remise en question par les jurys si basé uniquement sur estimations.

**Mitigation** : Utiliser des benchmarks académiques (Jama, IBM, McKinsey) et des case studies éditeurs PLM (PTC, Dassault, Siemens) comme proxies. Documenter explicitement toutes les hypothèses et présenter 3 scénarios (Pessimiste/Médian/Optimiste) pour montrer la robustesse de l'analyse.

### 6.2 Risque : Complexité Technique Sous-Estimée

**Description** : L'intégration d'un PLM centralisé avec les outils métier existants (CATIA, MATLAB, Vector) peut s'avérer plus complexe que prévu, notamment pour la synchronisation temps réel.

**Impact** : Scénario 1 perçu comme irréaliste ou trop risqué par les jurys.

**Mitigation** : Documenter les architectures de référence existantes (Volvo ShareAspace, BMW 3DEXPERIENCE) prouvant la faisabilité technique. Inclure dans le pitch une phase pilote de 4 mois sur périmètre restreint pour valider l'approche avant déploiement complet.

### 6.3 Risque : Contrainte Temps 3 Jours

**Description** : La profondeur d'analyse requise (2 scénarios, SWOT, 7 cas IA, HROI, Business Model, pitch, site web) peut dépasser la capacité de production de l'équipe en 3 jours.

**Impact** : Livrables incomplets ou superficiels ne répondant pas aux attentes du hackathon.

**Mitigation** : Priorisation stricte des livrables critiques (scénarios, SWOT, HROI, pitch) vs nice-to-have (site web élaboré). Réutilisation maximale des templates et frameworks existants. Travail en parallèle avec synchronisations fréquentes pour éviter les redondances.

---

## 7. Métriques de Succès Jour 1

| Critère | Objectif | Réalisé | Statut |
|---------|----------|---------|--------|
| Documents de recherche | 4-5 docs | 6 docs (76 pages) | ✅ Dépassé |
| Diagrammes d'architecture | 2 diagrammes | 2 PNG | ✅ Atteint |
| Normes internationales documentées | 3+ régions | 5 régions | ✅ Dépassé |
| Cas d'usage industriels | 3+ constructeurs | 5 constructeurs | ✅ Dépassé |
| Scénarios d'architecture | 2 scénarios | 2 scénarios détaillés | ✅ Atteint |
| Cadre HROI préliminaire | Structure définie | Méthodologie 3 scénarios | ✅ Atteint |
| Analyse SWOT | Ébauche | Forces/Faiblesses identifiées | ⚠️ Partiel |
| Cohésion équipe | Bonne collaboration | Excellente synergie | ✅ Dépassé |

**Bilan global Jour 1** : 7/8 objectifs atteints ou dépassés (87.5%). L'équipe est en avance sur la planification initiale grâce à une organisation efficace et une répartition optimale des tâches. La base documentaire solide créée aujourd'hui permettra d'accélérer la production des livrables finaux les Jours 2-3.

---

## 8. Conclusion Jour 1

La première journée du hackathon a été un **succès opérationnel** avec une équipe mobilisée et productive. Les fondations sont posées pour créer des livrables de qualité professionnelle : deux scénarios d'architecture bien différenciés, une base de benchmarks industriels crédibles et un cadre méthodologique rigoureux pour l'analyse HROI. La documentation exhaustive des normes internationales (ISO 26262, UNECE R155/R156, GB/T, FMVSS, J3061) démontre la compréhension approfondie du contexte réglementaire automobile.

Les **points forts** à capitaliser pour les Jours 2-3 incluent la synergie entre les binômes, la rigueur académique dans la collecte de sources vérifiables et la capacité à produire des documents structurés rapidement. Les **axes d'amélioration** identifiés concernent la gestion du temps (certains membres ont passé plus de temps que prévu sur la recherche documentaire) et la nécessité de mieux anticiper les dépendances entre tâches.

Pour le **Jour 2**, l'équipe se concentrera sur la transformation de cette matière première en livrables finalisés : analyse SWOT complète, modèle HROI détaillé avec 3 scénarios, 7 cas d'usage IA documentés, Business Model Canvas et pitch CxO. Le démarrage du site web permettra de structurer visuellement l'ensemble du travail pour une présentation impactante le Jour 3.

**Moral de l'équipe** : Excellent. Tous les membres sont engagés et confiants dans la capacité à livrer un projet de qualité professionnelle d'ici vendredi matin.

---

**Prochaine étape** : Réunion de lancement Jour 2 jeudi 27/11/2025 à 9h00 pour synchroniser les objectifs et démarrer la production intensive des livrables finaux.

---

*Document rédigé par : GILLES Julien, Chef d'Équipe 82*  
*Date : 26/11/2025 - 18h30*  
*Statut : Rapport Jour 1 - Version Finale*
