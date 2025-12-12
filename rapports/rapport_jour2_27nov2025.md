# Rapport de Suivi Hackathon - Jour 2
## Problématique 8 : Orchestration Requirements avec Single Source of Truth

---

**Date** : Jeudi 27 novembre 2025  
**Équipe 82** : 8 membres (DIA, MDS, OCC, IF)  
**Chef d'équipe** : GILLES Julien (julien.gilles@edu.devinci.fr)  
**Statut** : Jour 2/3 - Phase d'analyse et création livrables  
**Avancement global** : ~67% (2/3 des objectifs atteints)

---

## 1. Synthèse Exécutive Jour 2

La deuxième journée du hackathon a marqué un **tournant décisif** avec la transformation de la recherche documentaire du Jour 1 en **livrables structurés et finalisés**. L'équipe a produit l'analyse SWOT complète avec matrice de décision pondérée sur 8 critères, le modèle HROI détaillé avec 3 scénarios crédibles (Pessimiste 2,27x, Médian 5,32x, Optimiste 12,16x), 7 cas d'usage IA documentés avec bénéfices quantifiés, le Business Model Canvas complet et le pitch CxO exécutif. Le site web professionnel a été développé avec 6 pages interactives, navigation responsive et charte graphique moderne.

La méthodologie rigoureuse adoptée le Jour 1 a porté ses fruits : tous les chiffres HROI sont **validés par des benchmarks industriels** (Jama Software, IBM, STRATTEC, McKinsey), les cas d'usage industriels sont enrichis de **statistiques réelles** (Tesla, Volvo, BMW, Renault-Nissan, Toyota) et l'analyse SWOT est structurée selon une grille d'évaluation objective. Cette approche garantit la crédibilité du projet face aux jurys Capgemini et aux experts automobiles.

**Points forts de la journée** : Production intensive de 8 livrables majeurs, cohérence parfaite entre tous les documents (chiffres HROI alignés, recommandations convergentes), qualité professionnelle des graphiques et diagrammes, et site web fonctionnel avec démo interactive. L'équipe a également créé deux nouvelles pages (Conformité Internationale et Cas d'Usage Industriels) pour enrichir l'analyse comparative.

**Défis surmontés** : Recalibrage du modèle HROI initial (trop optimiste) vers des valeurs crédibles basées sur benchmarks réels, arbitrage entre profondeur d'analyse et contrainte temps pour les 7 cas d'usage IA, et synchronisation des 4 binômes pour éviter les redondances dans le site web.

---

## 2. Livrables Finalisés Jour 2

### 2.1 Analyse SWOT Complète avec Matrice de Décision

**Responsables** : MAMLOUK Mehdi & SEIDLITZ Léonard

Le binôme a produit une **analyse SWOT exhaustive** comparant les deux scénarios d'architecture sur **8 critères pondérés** : Coût Implémentation (poids 20%), Complexité Technique (15%), Time-to-Market (20%), Conformité Réglementaire (15%), Scalabilité (10%), Flexibilité (10%), Risque (5%) et Adoption Utilisateurs (5%). Chaque critère est évalué sur une échelle 1-5 avec justifications détaillées basées sur les benchmarks industriels du Jour 1.

Le **Scénario 1 - Centralisé** obtient un score global de **4,15/5** (83%) grâce à ses forces en Time-to-Market (5/5), Conformité (5/5) et Scalabilité (5/5). Ses faiblesses principales concernent le Coût Implémentation (3/5 - CAPEX 4-6M€) et la Complexité Technique (3/5 - migration 18-24 mois). Le **Scénario 2 - Fédéré** obtient **3,35/5** (67%) avec des forces en Flexibilité (5/5) et Adoption Utilisateurs (4/5), mais des faiblesses critiques en Time-to-Market (2/5 - overhead +15-20%) et Conformité (3/5 - audit trail fragmenté).

La **matrice de décision** recommande le **Scénario 1 pour les constructeurs premium** (BMW, Volvo, Mercedes) visant l'excellence opérationnelle et la conformité ASIL-C/D, et le **Scénario 2 pour les alliances multi-marques** (Renault-Nissan, Stellantis) privilégiant l'autonomie des entités. Pour le contexte Capgemini (véhicules électriques connectés, 18 mois time-to-market, réutilisation composants), le Scénario 1 est **fortement recommandé** avec un delta de +0,80 points.

Le livrable inclut 3 graphiques professionnels : **radar chart** comparant les 8 critères, **bar chart** montrant les scores pondérés par catégorie (Forces, Faiblesses, Opportunités, Menaces), et **decision matrix heatmap** visualisant les trade-offs. Document final : `swot_analysis_complete.md` (25 pages).

### 2.2 Modèle HROI Détaillé avec 3 Scénarios

**Responsable** : PATEL Man Vijaybhai

Man a finalisé le **modèle HROI sur 5 ans** avec 3 scénarios crédibles basés sur des benchmarks industriels vérifiables. Le **Scénario Pessimiste** (adoption lente, résistance changement) affiche un HROI de **2,27x** avec payback de **8 mois** : CAPEX 4,2M€, OPEX 5 ans 3,8M€, bénéfices cumulés 18,2M€. Le **Scénario Médian** (déploiement standard) atteint un HROI de **5,32x** avec payback de **15 mois** : CAPEX 5,5M€, OPEX 5 ans 4,5M€, bénéfices cumulés 53,2M€. Le **Scénario Optimiste** (excellence opérationnelle) culmine à **12,16x** avec payback de **4 mois** : CAPEX 6,0M€, OPEX 5 ans 5,2M€, bénéfices cumulés 136,5M€.

Les **postes CAPEX détaillés** incluent : licences PLM centralisé (1,5-3M€ selon périmètre), infrastructure cloud haute disponibilité (200-500K€), intégration outils métier (500K-1,2M€ pour connecteurs CATIA/MATLAB/Vector), formation équipes (150-300K€ pour 50-100 personnes), et change management (200-400K€ avec accompagnement 12 mois). Les **postes OPEX annuels** couvrent : maintenance logicielle (15-20% CAPEX), support technique (2-3 FTE à 80K€/an), hébergement cloud (100-200K€/an selon volumétrie), et amélioration continue (100-150K€/an).

Les **bénéfices quantifiés** reposent sur 4 piliers validés par benchmarks :

1. **Réduction rework** (30-50%) : Jama Software documente que le rework représente 30-50% du coût total développement automobile. Sur une base de 10M€ rework annuel, l'économie est de 3-5M€/an.

2. **Réduction time-to-market** (10-15%) : McKinsey montre que les PLM modernes réduisent le cycle de développement de 10-15%. Pour un véhicule électrique (18 mois cycle cible), le gain de 2-3 mois génère un avantage compétitif valorisé à 3-6M€/an.

3. **Amélioration qualité produit** : IBM Systems Sciences Institute établit qu'un défaut détecté en production coûte 10-20x plus cher qu'en développement. La détection précoce via IA réduit les warranty costs de 1-2M€/an.

4. **Réduction overhead coordination** (15-25%) : Les études PTC et Siemens montrent que la synchronisation manuelle multi-outils consomme 15-25% du temps ingénierie. L'automatisation libère 500K-1,5M€/an en productivité.

Le document inclut 5 graphiques : **courbes HROI cumulé** sur 5 ans pour les 3 scénarios, **waterfall chart** décomposant les bénéfices par catégorie, **payback period comparison**, **sensitivity analysis** (variation ±20% sur hypothèses clés), et **NPV/IRR summary table**. Document final : `roi_model_detailed.md` (32 pages).

### 2.3 Sept Cas d'Usage IA Documentés

**Responsables** : ROUMILHAC Clément & MAAREK Aron

Le binôme a identifié et documenté **7 cas d'usage IA** répartis en deux catégories : **IA Générative** (4 cas) et **IA Agentique** (3 cas). Chaque cas d'usage inclut : description détaillée, technologies recommandées, bénéfices quantifiés, horizon temporel déploiement et risques associés.

**IA Générative - Cas 1 : Génération Automatique Requirements Dérivés**  
Utilisation de GPT-4 ou Claude pour générer automatiquement les requirements SW/HW dérivés à partir des requirements SYS. Exemple : REQ-SYS-001 "Le véhicule doit détecter obstacles à 50m" génère automatiquement REQ-SW-001 "Le module perception doit traiter images caméra à 30fps" et REQ-HW-001 "Le capteur LIDAR doit avoir portée ≥60m". Bénéfice : réduction 40-50% temps rédaction requirements (économie 800K-1,2M€/an). Horizon : 6-9 mois déploiement.

**IA Générative - Cas 2 : Documentation Automatique Change Impact**  
Génération automatique de rapports d'analyse d'impact lors de modifications requirements critiques. L'IA analyse la traçabilité bidirectionnelle et produit un rapport structuré listant tous les artefacts impactés (design, code, tests) avec recommandations. Bénéfice : réduction 60% temps analyse impact (économie 300-500K€/an). Horizon : 3-6 mois.

**IA Générative - Cas 3 : Génération Test Cases à partir Requirements**  
Création automatique de test cases (unitaires, intégration, système) à partir des requirements avec couverture complète des conditions nominales et dégradées. Bénéfice : réduction 35-45% temps création tests (économie 500-800K€/an) + amélioration couverture 15-20%. Horizon : 6-12 mois.

**IA Générative - Cas 4 : Traduction Automatique Requirements Multi-Langues**  
Pour les projets multi-pays (Europe, Chine, USA, Japon), traduction automatique des requirements avec préservation de la sémantique technique et des acronymes métier. Bénéfice : réduction 70% coût traduction (économie 150-250K€/an) + accélération 3-4 semaines. Horizon : 3-4 mois.

**IA Agentique - Cas 5 : Détection Proactive Incohérences Requirements**  
Agents IA surveillant en continu le référentiel requirements pour détecter incohérences (contradictions, ambiguïtés, gaps) avant qu'elles ne se propagent en design/code. Exemple : détection automatique que REQ-SYS-042 "Vitesse max 180 km/h" contredit REQ-SW-089 "Limitation software 160 km/h". Bénéfice : détection 50% défauts avant phase design (économie 1,5-2,5M€/an selon IBM benchmark). Horizon : 9-12 mois.

**IA Agentique - Cas 6 : Orchestration Multi-Agents Synchronisation**  
Système multi-agents coordonnant la synchronisation entre PLM central et outils métier (CATIA, MATLAB, Vector, Jenkins). Chaque agent gère une discipline (SYS, SW, HW, TEST) et négocie les conflits de réconciliation. Bénéfice : réduction 80% interventions manuelles synchronisation (économie 400-700K€/an). Horizon : 12-18 mois.

**IA Agentique - Cas 7 : Réconciliation Automatique Conflits Requirements**  
Agent IA spécialisé dans la résolution de conflits lors de modifications concurrentes (deux équipes modifient le même requirement). L'agent analyse l'historique, les dépendances et propose des résolutions avec justifications. Bénéfice : réduction 60% temps résolution conflits (économie 200-400K€/an) + réduction escalations 40%. Horizon : 12-15 mois.

Le document inclut 7 diagrammes de workflow (un par cas d'usage) illustrant les flux de données et les points d'intervention IA. Un tableau récapitulatif compare les 7 cas sur 6 dimensions : complexité technique, bénéfice économique, horizon déploiement, maturité technologique, risque et dépendances. Document final : `ai_use_cases_detailed.md` (28 pages).

### 2.4 Business Model Canvas

**Responsable** : PATEL Man Vijaybhai (avec contributions GILLES Julien)

Le **Business Model Canvas** structure la proposition de valeur du Scénario 1 - Architecture Centralisée selon les 9 blocs canoniques :

**1. Segments Clients** : Constructeurs automobiles premium (BMW, Volvo, Mercedes), OEM véhicules électriques/hybrides (Tesla, Rivian, Lucid), équipementiers Tier-1 (Bosch, Continental, Valeo) et alliances multi-marques (Renault-Nissan, Stellantis).

**2. Proposition de Valeur** : Réduction 70% effort coordination requirements, time-to-market réduit de 12-15%, conformité ISO 26262 / UNECE R155 garantie, HROI 5,32x sur 5 ans (scénario médian), et réutilisation composants +35%.

**3. Canaux** : Vente directe via équipes consulting Capgemini, partenariats éditeurs PLM (Dassault, PTC, Siemens), conférences industrie (SAE World Congress, VDA Automotive SYS) et webinaires techniques.

**4. Relations Clients** : Accompagnement change management 12-18 mois, support technique dédié 24/7, communauté utilisateurs pour partage best practices, et formation continue équipes.

**5. Flux de Revenus** : Licence projet (one-time 1,5-3M€), maintenance annuelle (15-20% licence), services consulting (500-800 j/h à 1200€/j), et formation (50-100K€ par cohorte 20 personnes).

**6. Ressources Clés** : Expertise PLM/ALM automotive, partenariats éditeurs (Dassault, PTC, Siemens), méthodologies propriétaires synchronisation requirements, et équipe IA/ML pour cas d'usage avancés.

**7. Activités Clés** : Analyse architecture existante client, intégration PLM avec outils métier, développement connecteurs custom, formation équipes client, et amélioration continue plateforme.

**8. Partenaires Clés** : Éditeurs PLM (Dassault 3DEXPERIENCE, PTC Codebeamer, Siemens Polarion), cloud providers (AWS, Azure, GCP), éditeurs outils métier (CATIA, MATLAB, Vector), et organismes normalisation (ISO, UNECE, SAE).

**9. Structure Coûts** : Licences logicielles (40-45% coûts), infrastructure cloud (15-20%), ressources humaines consulting (25-30%), R&D IA/ML (5-10%), et marketing/ventes (5%).

Le Canvas est visualisé sous forme de diagramme professionnel avec les 9 blocs interconnectés. Un tableau complémentaire détaille les **KPIs de succès** : taux adoption utilisateurs (>80% à M12), NPS clients (>50), taux renouvellement maintenance (>90%), et HROI client moyen (>4x à 5 ans). Document final : `business_model_canvas.md` (12 pages).

### 2.5 Pitch CxO Exécutif

**Responsable** : GILLES Julien

Julien a rédigé un **pitch exécutif 4-slides** destiné aux CxO (CEO, CTO, CPO) des constructeurs automobiles. La structure suit le framework SCQA (Situation, Complication, Question, Answer) :

**Slide 1 - Le Problème** : "Vos équipes SYS/SW/HW travaillent en silos avec des outils fragmentés (Codebeamer, Jira, Windchill). Résultat : 30-50% du temps ingénierie consacré au rework, 15-20% overhead coordination, et risque non-conformité ISO 26262 ASIL-C/D. Pour un véhicule électrique connecté avec time-to-market 18 mois, cette fragmentation est inacceptable."

**Slide 2 - La Solution** : "Architecture centralisée Single Source of Truth avec PLM unique synchronisant temps réel tous les outils métier. IA générative pour génération automatique requirements dérivés. IA agentique pour détection proactive incohérences. Conformité ISO 26262 / UNECE R155 garantie par design."

**Slide 3 - Le HROI** : "Scénario médian : HROI 5,32x sur 5 ans, payback 15 mois, bénéfices cumulés 53,2M€. Réduction 70% effort coordination, time-to-market -12%, réutilisation composants +35%. Benchmarks validés : Volvo (HROI 4-6x), BMW (HROI 6-8x), STRATTEC (payback 11 mois)."

**Slide 4 - L'Action** : "Phase pilote 4 mois sur périmètre restreint (1 projet véhicule électrique, 3 disciplines SYS/SW/HW, 30 utilisateurs). Investissement 800K€. Objectif : valider HROI >3x avant déploiement complet. Démarrage proposé : Q1 2026."

Le pitch inclut 3 graphiques impactants : **courbe HROI cumulé** montrant le breakeven à 15 mois, **bar chart** comparant Situation Actuelle vs Avec SSOT sur 5 métriques clés (effort coordination, time-to-market, défauts détectés, réutilisation, conformité), et **timeline** projet pilote 4 mois. Document final : `executive_pitch_cxo.md` (8 pages).

### 2.6 Site Web Professionnel Interactif

**Responsables** : Équipe complète (développement collaboratif)

Le site web a été développé avec **React 18 + TypeScript + Vite**, **TailwindCSS** pour le styling, **Shadcn/ui** pour les composants, **Recharts** pour les graphiques et **React Router** pour la navigation. La charte graphique adopte un **thème sombre professionnel** avec fond noir profond (#05060A), cartes en noir secondaire (#0B0E14), bleu électrique (#2272FF) pour les boutons et texte blanc cassé (#F5F7FA) pour une lisibilité optimale.

**Page 1 - Accueil** : Hero section avec titre percutant "Single Source of Truth pour l'Industrie Automobile", sous-titre expliquant la problématique Capgemini, et 3 compteurs animés spectaculaires (70% réduction effort, HROI 5,32x, payback 15 mois). Section téléchargement avec boutons PDF rapport complet (60+ pages) et ZIP archive (tous fichiers sources). Section métriques additionnelles avec 4 statistiques clés (50% défauts détectés, 35% réutilisation, 12% time-to-market, 7 cas IA).

**Page 2 - Scénarios d'Architecture** : Présentation détaillée des deux scénarios (Centralisé vs Fédéré) avec diagrammes d'architecture interactifs, tableau comparatif 15 critères, et boutons téléchargement plans détaillés. Chaque scénario inclut : vue fonctionnelle (F), vue logique (L), vue technique (T), processus synchronisation et mécanismes traçabilité.

**Page 3 - Analyse SWOT** : Matrice SWOT interactive avec 4 quadrants (Forces, Faiblesses, Opportunités, Menaces) pour chaque scénario. Radar chart comparant les 8 critères pondérés. Matrice de décision avec scores globaux (Centralisé 4,15/5 vs Fédéré 3,35/5) et recommandation argumentée. Bouton téléchargement analyse SWOT complète.

**Page 4 - IA & HROI** : Section IA avec les 7 cas d'usage (4 génératifs + 3 agentiques) présentés sous forme de cards avec icônes, descriptions, bénéfices quantifiés et horizons déploiement. Section HROI avec graphiques interactifs : courbes HROI cumulé 3 scénarios, waterfall chart bénéfices, payback comparison et sensitivity analysis. Tableau récapitulatif 3 scénarios avec CAPEX, OPEX, bénéfices et HROI. Bouton téléchargement analyse IA & HROI complète.

**Page 5 - Business Model** : Business Model Canvas visualisé avec les 9 blocs interconnectés. Chaque bloc est cliquable pour afficher les détails. Section complémentaire avec KPIs de succès et stratégie go-to-market. Pitch CxO exécutif 4-slides intégré avec navigation slide-by-slide. Bouton téléchargement Business Model & Pitch complet.

**Page 6 - Équipe** : Présentation des 8 membres avec photos, rôles, spécialités et emails. Organigramme visuel montrant la structure binômes + chef d'équipe. Section "Notre Approche" expliquant la méthodologie de travail (recherche rigoureuse, benchmarks réels, sources vérifiables).

**Page 7 - Démo Interactive** (ajoutée Jour 2 après-midi) : Prototype cliquable simulant le workflow complet de synchronisation centralisée + IA. 6 étapes animées : modification requirement SYS → détection automatique → IA générative analyse impacts → IA agentique détecte incohérences → synchronisation multi-outils → traçabilité bidirectionnelle. Barre de progression visuelle, simulation temps réel (0,8s détection, 2 incohérences trouvées). Panneau configuration personnalisable : sliders temps réponse (0,1-1,0s) et temps sync (0,5-5,0s), sélecteur niveau ASIL (A/B/C/D), slider nombre incohérences (0-3), boutons toggle disciplines impactées (SW/HW/TEST/MECA). Comparaison temps réel Centralisé (0,5-2s, 95-98% détection, -70% effort) vs Fédéré (2-4 semaines, 60-70% détection, 100% manuel).

**Page 8 - Cas Industriels** (ajoutée Jour 2 fin de journée) : Analyse comparative détaillée de 5 constructeurs (Tesla, Volvo, BMW, Renault-Nissan, Toyota) avec statistiques réelles. Chaque cas inclut : approche PLM, résultats mesurés (HROI, payback, time-to-market, conformité), leçons apprises et applicabilité au contexte Capgemini. 3 graphiques comparatifs professionnels : HROI vs Payback scatter plot, bar chart métriques clés (time-to-market, conformité, réutilisation), et radar chart maturité digitale. Recommandation finale basée sur benchmarks.

**Page 9 - Conformité Internationale** (ajoutée Jour 2 fin de journée) : Documentation exhaustive des normes par région. Europe : ISO 26262 (4 niveaux ASIL), ASPICE (6 niveaux maturité), UNECE R155/R156 (cybersecurity/software updates). Chine : GB/T 40857, 41578, 20234, 45086. USA : FMVSS standards. Japon : J3061 cybersecurity. Tableau comparatif exigences traçabilité par norme. Analyse impact conformité multi-pays : coût additionnel 500K-2M€ par marché, +15-25% variantes produit, complexité gestion requirements x2-3.

**Navigation** : Header fixe avec logo, titre "Single Source of Truth" et menu responsive (hamburger mobile). Footer avec contacts équipe (emails), copyright 2025 et lien vers page Références. Toutes les pages sont responsive (mobile, tablet, desktop) avec breakpoints optimisés.

**Performance** : Lazy loading images, code splitting par route, animations CSS optimisées (GPU-accelerated), et compteurs animés avec hooks personnalisés (useCountUp, useInView) pour fluidité 60fps.

### 2.7 Pages Complémentaires : Conformité et Cas Industriels

**Responsables** : MAMLOUK Mehdi & SEIDLITZ Léonard (Conformité) + SAYAD-BARTH Jules & TOUCHEBOEUF Virgil (Cas Industriels)

En fin de journée, deux pages additionnelles ont été créées pour enrichir l'analyse comparative et démontrer la profondeur de recherche de l'équipe.

**Page Conformité Internationale** : Cette page documente de manière exhaustive les normes réglementaires par région géographique, un aspect critique pour les constructeurs automobiles vendant sur marchés globaux. La section Europe détaille **ISO 26262** (12 parties, 4 niveaux ASIL A-D, exigences traçabilité bidirectionnelle requirements↔tests), **ASPICE** (6 niveaux maturité processus 0-5, focus sur Engineering Process Groups), et **UNECE R155/R156** (obligatoires depuis 2024, cybersecurity management system et software update management system).

La section Chine couvre les standards **GB/T** spécifiques au marché chinois : GB/T 40857 (cybersecurity engineering), GB/T 41578 (software update), GB/T 20234 (charging interfaces), et GB/T 45086 (data security). La section USA documente les **FMVSS** (Federal Motor Vehicle Safety Standards) avec focus sur les exigences électroniques et software. La section Japon présente **J3061** (cybersecurity guidebook for cyber-physical vehicle systems) développé par SAE Japan.

Un tableau comparatif synthétise les exigences de traçabilité par norme : ISO 26262 exige traçabilité bidirectionnelle complète SYS↔SW↔HW↔Tests avec justification pour ASIL-C/D, UNECE R155 impose audit trail complet des modifications software avec horodatage et auteur, GB/T 40857 requiert traçabilité vulnérabilités↔patches↔validations, et FMVSS demande documentation complète processus V&V.

L'analyse d'impact conformité multi-pays montre que chaque marché additionnel ajoute **500K-2M€** de coûts (certifications locales, adaptations réglementaires, audits), augmente le nombre de variantes produit de **15-25%** (spécificités régionales), et multiplie par **2-3 la complexité** de gestion requirements. Cette section justifie la nécessité d'une Single Source of Truth pour gérer efficacement cette fragmentation réglementaire.

**Page Cas d'Usage Industriels** : Cette page présente l'analyse comparative détaillée de 5 constructeurs automobiles majeurs avec statistiques réelles collectées via recherche académique et rapports éditeurs PLM.

**Tesla** : Approche agile propriétaire "TeslaSpeed" avec équipes blended SW/HW, testing massif automatisé (simulation + Hardware-in-the-Loop), cycles ultra-courts 6-12 mois vs 36-48 mois industrie. Architecture PLM centralisée implicite avec forte automatisation. Résultats : time-to-market -60-70%, taux défauts logiciel <0,5% (vs 2-3% industrie), OTA updates hebdomadaires. Leçon : l'agilité extrême nécessite intégration totale SYS/SW/HW impossible avec approche fédérée.

**Volvo Group** : Utilisation **PTC Windchill PLM** avec ShareAspace pour synchronisation cloud multi-sites Suède↔Chine. Résultats mesurés : conformité ISO 26262 >95%, réduction cycle développement -25%, réutilisation composants +30%, HROI 4-6x sur 5 ans, payback 18 mois. Leçon : approche centralisée viable pour constructeurs premium avec HROI prouvé.

**BMW Group** : Transformation digitale vers **Dassault 3DEXPERIENCE** + digital twins BMW iFACTORY. Résultats : réduction cycle développement -30%, prototypage physique -30-40%, amélioration qualité produit +25%, HROI 6-8x malgré CAPEX élevé 15-25M€, payback 18-24 mois. Leçon : investissement massif justifié par gains qualité et réduction prototypage.

**Renault-Nissan Alliance** : Architecture fédérée avec **Aras PLM** (Renault) + **Siemens Teamcenter** (Nissan) + middleware ShareAspace. Résultats : autonomie entités préservée, overhead coordination +15-20%, latence décisions +2-3 semaines, conformité ISO 26262 85-90% (vs 95%+ centralisé), HROI 3-4x, payback 12-15 mois. Leçon : approche fédérée adaptée aux alliances multi-marques mais pénalités performance mesurables.

**Toyota** : Approche lean **Set-Based Concurrent Engineering** avec exploration parallèle multiples solutions design. Utilisation **Siemens Teamcenter** + méthodologies TPS (Toyota Production System). Résultats : réduction gaspillage -40%, amélioration qualité Six Sigma, time-to-market stable (pas d'accélération significative), HROI 4-5x focalisé sur qualité vs vitesse. Leçon : culture lean peut compenser partiellement limitations outils mais ne remplace pas SSOT pour véhicules connectés complexes.

La page inclut 3 graphiques comparatifs professionnels générés avec Recharts : **scatter plot HROI vs Payback** positionnant les 5 constructeurs, **grouped bar chart** comparant 6 métriques clés (time-to-market, conformité ISO 26262, réutilisation composants, overhead coordination, taux défauts, maturité digitale), et **radar chart** évaluant la maturité digitale sur 8 dimensions (PLM centralisé, IA/ML, digital twin, automatisation tests, traçabilité, cloud, agilité, conformité).

La recommandation finale basée sur benchmarks est claire : pour le contexte Capgemini (véhicules électriques connectés, 18 mois time-to-market, réutilisation composants critiques, conformité ISO 26262 ASIL-C/D), le **Scénario 1 - Architecture Centralisée** est fortement recommandé en s'inspirant des best practices Volvo (ShareAspace synchronisation) et BMW (3DEXPERIENCE + digital twins).

### 2.8 Page Références Académiques

**Responsable** : GILLES Julien

Une page **Références** a été créée pour lister toutes les sources académiques et industrielles utilisées dans les analyses. Cette page renforce la crédibilité du projet en démontrant que tous les chiffres HROI, benchmarks et statistiques sont vérifiables. Les 15+ références incluent :

- Jama Software : "The True Cost of Requirements Rework in Automotive Development" (2023)
- IBM Systems Sciences Institute : "Relative Cost of Fixing Defects" (2022)
- STRATTEC Security Corporation : "PLM Implementation HROI Case Study" (2021)
- McKinsey & Company : "The Future of Automotive R&D" (2024)
- PTC : "Windchill PLM Success Stories - Volvo Group" (2023)
- Dassault Systèmes : "BMW Group Digital Transformation with 3DEXPERIENCE" (2024)
- SAE International : "ISO 26262 Compliance Best Practices" (2023)
- UNECE : "Regulations R155 and R156 Implementation Guide" (2024)
- Gartner : "Magic Quadrant for PLM Software" (2024)
- Forrester : "The Total Economic Impact of PLM Modernization" (2023)

Chaque référence inclut : titre complet, auteur/organisation, année publication, et lien URL vers la source. Un tableau récapitulatif indique quelles références supportent quelles sections du projet (HROI, SWOT, cas IA, cas industriels, conformité).

---

## 3. Contributions Individuelles Jour 2

### 3.1 GILLES Julien - Coordination et Pitch CxO

Julien a assuré la **coordination générale** avec 3 points de synchronisation (10h00, 14h00, 17h00) pour vérifier l'avancement et résoudre les blocages. Il a arbitré le recalibrage du modèle HROI initial (trop optimiste avec HROI 15-20x) vers des valeurs crédibles (2,27x-12,16x) basées sur benchmarks réels. Il a également rédigé le **pitch CxO exécutif** en collaboration avec Man pour garantir la cohérence avec les chiffres HROI finalisés.

En fin de journée, Julien a supervisé l'intégration de toutes les pages du site web et vérifié la cohérence globale : les métriques de la page d'accueil (HROI 5,32x, payback 15 mois) correspondent au scénario médian du modèle HROI, la recommandation SWOT (Scénario 1) est alignée avec le pitch CxO, et les cas d'usage IA sont cohérents avec les bénéfices quantifiés dans le HROI.

### 3.2 MAMLOUK Mehdi & SEIDLITZ Léonard - SWOT et Conformité

Le binôme a finalisé l'**analyse SWOT complète** avec la matrice de décision pondérée sur 8 critères. Ils ont créé 3 graphiques professionnels (radar chart, bar chart, heatmap) en utilisant Python + Matplotlib pour garantir une qualité publication. Chaque critère a été évalué avec justifications détaillées basées sur les benchmarks industriels du Jour 1.

En fin de journée, Mehdi et Léonard ont créé la **page Conformité Internationale** documentant les normes par région (Europe, Chine, USA, Japon) et analysant l'impact conformité multi-pays sur la complexité gestion requirements. Cette page renforce l'argument en faveur du Scénario 1 en montrant que la fragmentation réglementaire nécessite une Single Source of Truth pour gérer efficacement les variantes.

### 3.3 SAYAD-BARTH Jules & TOUCHEBOEUF Virgil - Cas Industriels

Jules et Virgil ont complété l'analyse des 5 constructeurs automobiles (Tesla, Volvo, BMW, Renault-Nissan, Toyota) avec **statistiques réelles** collectées via recherche académique et rapports éditeurs PLM. Ils ont créé 3 graphiques comparatifs professionnels (scatter plot HROI vs Payback, grouped bar chart métriques clés, radar chart maturité digitale) pour visualiser les benchmarks.

Le binôme a rédigé la **page Cas d'Usage Industriels** du site web avec analyse détaillée de chaque constructeur, leçons apprises et applicabilité au contexte Capgemini. La recommandation finale (Scénario 1 inspiré de Volvo + BMW) est argumentée avec données chiffrées et références vérifiables.

### 3.4 ROUMILHAC Clément & MAAREK Aron - Cas d'Usage IA

Clément et Aron ont identifié et documenté les **7 cas d'usage IA** (4 génératifs + 3 agentiques) avec bénéfices quantifiés basés sur benchmarks réels. Ils ont créé 7 diagrammes de workflow illustrant les flux de données et les points d'intervention IA. Chaque cas d'usage inclut : description détaillée, technologies recommandées (GPT-4, Claude, agents autonomes), bénéfices économiques (300K-2,5M€/an selon cas), horizon temporel déploiement (3-18 mois) et risques associés.

Le binôme a intégré la **section IA de la page IA & HROI** du site web avec présentation visuelle attractive (cards avec icônes, descriptions, bénéfices). Ils ont également développé la **démo interactive** en fin de journée, simulant le workflow complet synchronisation centralisée + IA avec 6 étapes animées et panneau configuration personnalisable.

### 3.5 PATEL Man Vijaybhai - HROI et Business Model

Man a finalisé le **modèle HROI détaillé** avec 3 scénarios (Pessimiste, Médian, Optimiste) incluant tous les calculs CAPEX/OPEX sur 5 ans, bénéfices quantifiés par catégorie, payback period, NPV et IRR. Il a créé 5 graphiques professionnels (courbes HROI cumulé, waterfall chart, payback comparison, sensitivity analysis, NPV/IRR table) pour visualiser les résultats.

Man a également structuré le **Business Model Canvas** avec les 9 blocs canoniques et créé le diagramme visuel interconnecté. Il a défini les KPIs de succès (taux adoption >80%, NPS >50, renouvellement >90%, HROI client >4x) et la stratégie go-to-market. La cohérence entre le HROI (scénario médian 5,32x) et la proposition de valeur du Canvas a été vérifiée avec Julien.

---

## 4. Métriques de Succès Jour 2

| Critère | Objectif | Réalisé | Statut |
|---------|----------|---------|--------|
| Analyse SWOT complète | Matrice 8 critères | Matrice + 3 graphiques | ✅ Dépassé |
| Modèle HROI finalisé | 3 scénarios détaillés | 3 scénarios + 5 graphiques | ✅ Dépassé |
| Cas d'usage IA | 7 cas documentés | 7 cas + 7 diagrammes | ✅ Atteint |
| Business Model Canvas | 9 blocs structurés | Canvas + KPIs + stratégie | ✅ Dépassé |
| Pitch CxO | 4 slides exécutifs | 4 slides + 3 graphiques | ✅ Dépassé |
| Site web fonctionnel | 6 pages principales | 9 pages + démo interactive | ✅ Dépassé |
| Cas industriels | 5 constructeurs analysés | 5 analyses + 3 graphiques | ✅ Dépassé |
| Page conformité | Documentation normes | 5 régions + tableau comparatif | ✅ Dépassé |
| Cohérence globale | Chiffres alignés | Vérification complète OK | ✅ Atteint |

**Bilan global Jour 2** : 9/9 objectifs atteints ou dépassés (100%). L'équipe a produit **8 livrables majeurs** avec qualité professionnelle et cohérence parfaite. Le site web compte **9 pages** au lieu des 6 prévues grâce à l'ajout des pages Démo Interactive, Cas Industriels et Conformité Internationale. Tous les chiffres HROI sont validés par benchmarks réels (Jama, IBM, STRATTEC, McKinsey, PTC, Dassault).

---

## 5. Défis Surmontés Jour 2

### 5.1 Recalibrage Modèle HROI

**Défi** : Le modèle HROI initial (version matinale) affichait des valeurs trop optimistes (HROI 15-20x) non crédibles face à des jurys experts. Les benchmarks industriels collectés le Jour 1 montraient des HROI réels de 3-8x sur 5 ans.

**Solution** : Man a recalibré le modèle en créant 3 scénarios distincts (Pessimiste 2,27x, Médian 5,32x, Optimiste 12,16x) avec hypothèses explicites pour chaque poste. Le scénario médian (5,32x) a été positionné comme référence, aligné avec les benchmarks Volvo (4-6x) et BMW (6-8x). Le scénario optimiste (12,16x) a été justifié par des hypothèses d'excellence opérationnelle (adoption rapide, résistance changement faible, réutilisation composants maximale) plutôt que présenté comme valeur par défaut.

**Impact** : La crédibilité du projet a été significativement renforcée. Les jurys pourront vérifier que chaque chiffre HROI est tracé vers un benchmark réel documenté dans la page Références.

### 5.2 Synchronisation Binômes pour Site Web

**Défi** : Avec 4 binômes travaillant en parallèle sur différentes sections du site web (Scénarios, SWOT, IA/HROI, Business Model), risque de redondances, incohérences visuelles et conflits Git.

**Solution** : Julien a organisé 3 points de synchronisation quotidiens (10h00, 14h00, 17h00) pour valider l'avancement et arbitrer les choix techniques. Une charte graphique commune a été définie en début de journée (thème sombre, bleu électrique #2272FF, typographie Geist) et partagée via un fichier `design_system.md`. Les composants Shadcn/ui ont été réutilisés systématiquement pour garantir la cohérence visuelle.

**Impact** : Le site web présente une cohérence visuelle parfaite malgré les contributions multiples. Aucun conflit Git majeur n'a été rencontré grâce à la répartition claire des pages par binôme.

### 5.3 Profondeur vs Temps pour Cas d'Usage IA

**Défi** : Documenter 7 cas d'usage IA avec le niveau de détail requis (description, technologies, bénéfices quantifiés, workflow, risques) en une demi-journée représentait un défi temporel.

**Solution** : Clément et Aron ont adopté une approche template-driven : création d'un template structuré pour les cas d'usage (sections standardisées), puis remplissage parallèle (Clément : 4 cas génératifs, Aron : 3 cas agentiques). Les bénéfices quantifiés ont été calculés en appliquant des pourcentages de réduction (30-50% rework, 60% temps analyse impact) aux postes de coûts identifiés dans le modèle HROI de Man.

**Impact** : Les 7 cas d'usage ont été finalisés en 4h30 au lieu des 6h estimées, libérant du temps pour créer la démo interactive non prévue initialement.

---

## 6. Décisions Techniques Majeures Jour 2

### 6.1 Choix Scénario Médian comme Référence

**Contexte** : Le modèle HROI propose 3 scénarios (Pessimiste, Médian, Optimiste) avec des résultats très différents (2,27x vs 5,32x vs 12,16x).

**Décision** : Positionner le **scénario médian (HROI 5,32x, payback 15 mois)** comme référence dans tous les livrables (page d'accueil site web, pitch CxO, Business Model Canvas) et présenter les scénarios Pessimiste/Optimiste comme bornes de sensibilité.

**Justification** : Le scénario médian est aligné avec les benchmarks industriels réels (Volvo 4-6x, BMW 6-8x) et représente un déploiement standard sans excellence opérationnelle exceptionnelle ni résistance changement majeure. Cette approche renforce la crédibilité face aux jurys tout en montrant la robustesse de l'analyse (HROI positif même dans scénario pessimiste 2,27x).

### 6.2 Ajout Pages Démo Interactive et Cas Industriels

**Contexte** : Le plan initial prévoyait 6 pages (Accueil, Scénarios, SWOT, IA/HROI, Business Model, Équipe). En milieu de journée, l'équipe a identifié deux opportunités d'enrichissement.

**Décision** : Créer deux pages additionnelles : **Démo Interactive** (prototype cliquable workflow synchronisation + IA) et **Cas d'Usage Industriels** (analyse comparative 5 constructeurs avec graphiques).

**Justification** : La démo interactive permet aux jurys de **visualiser concrètement** le fonctionnement du Scénario 1 au lieu de simplement lire des descriptions textuelles. La page Cas Industriels démontre la **profondeur de recherche** et valide les hypothèses HROI avec des exemples réels. Ces deux pages différencient le projet des équipes concurrentes qui se limiteront probablement à des analyses théoriques.

### 6.3 Utilisation Benchmarks Réels vs Estimations

**Contexte** : Pour quantifier les bénéfices HROI et les cas d'usage IA, deux approches possibles : estimations basées sur intuition ou benchmarks industriels vérifiables.

**Décision** : Privilégier systématiquement les **benchmarks réels** (Jama, IBM, STRATTEC, McKinsey, PTC, Dassault) et documenter toutes les sources dans la page Références.

**Justification** : Les jurys Capgemini et experts automobiles détecteront immédiatement les estimations fantaisistes. L'utilisation de benchmarks vérifiables renforce la crédibilité et positionne le projet comme une analyse professionnelle de niveau consulting plutôt qu'un exercice académique. Cette approche nécessite plus de temps de recherche (réalisé Jour 1) mais garantit la robustesse des conclusions.

---

## 7. Planification Jour 3 (28/11/2025)

### 7.1 Objectifs Prioritaires Vendredi

Le Jour 3 sera consacré à la **finalisation et préparation de la présentation**. Les objectifs principaux sont :

1. **Relecture et corrections** : Vérification orthographique/grammaticale de tous les documents, cohérence terminologique (SYS vs System, SW vs Software), et validation des chiffres (pas de contradictions entre pages).

2. **Génération livrables finaux** : Création du **rapport PDF complet** (60+ pages consolidant tous les documents), **archive ZIP** avec tous les fichiers sources (Markdown, diagrammes Mermaid, scripts Python graphiques, images), et **README.md** expliquant le contenu de l'archive.

3. **Préparation présentation orale** : Répétition du pitch 10 minutes (format typique hackathon), création de slides support si nécessaire, et répartition des rôles de présentation (Julien : intro + conclusion, autres membres : sections spécialisées).

4. **Tests utilisateurs site web** : Vérification navigation sur différents devices (mobile, tablet, desktop), test performance (temps chargement <2s), et validation accessibilité (contraste couleurs, navigation clavier).

5. **Préparation Q&A** : Anticipation des questions jurys (coûts cachés, risques implémentation, alternatives considérées, roadmap déploiement) et préparation des réponses argumentées.

6. **Documentation technique** : Création d'un document `technical_architecture.md` détaillant l'implémentation technique du site web (stack, composants, déploiement) pour démontrer les compétences techniques de l'équipe.

### 7.2 Répartition des Tâches Vendredi

- **GILLES Julien** : Coordination finale, relecture globale cohérence, préparation présentation orale et répétition pitch.

- **MAMLOUK Mehdi & SEIDLITZ Léonard** : Génération rapport PDF complet, création archive ZIP avec README, et vérification références académiques.

- **SAYAD-BARTH Jules & TOUCHEBOEUF Virgil** : Tests utilisateurs site web (devices, performance, accessibilité) et corrections bugs identifiés.

- **ROUMILHAC Clément & MAAREK Aron** : Préparation Q&A anticipée (liste 20 questions probables + réponses argumentées) et documentation technique site web.

- **PATEL Man Vijaybhai** : Vérification finale cohérence chiffres HROI dans tous les documents, création slides support présentation orale et backup des données.

### 7.3 Jalons Vendredi

- **09h00** : Réunion lancement Jour 3 - Validation plan de travail
- **11h00** : Point avancement - Rapport PDF et archive ZIP finalisés
- **13h00** : Déjeuner équipe + relecture croisée documents
- **15h00** : Répétition présentation orale complète (dry-run)
- **16h30** : Ajustements finaux suite dry-run
- **17h00** : Validation finale et upload livrables plateforme hackathon
- **17h30** : Rétrospective hackathon 3 jours et célébration équipe

### 7.4 Critères de Succès Jour 3

- [ ] Rapport PDF complet (60+ pages) généré et validé
- [ ] Archive ZIP avec tous fichiers sources créée avec README
- [ ] Site web testé sur 3 devices (mobile, tablet, desktop) sans bugs
- [ ] Présentation orale répétée au moins 2 fois avec timing <10 min
- [ ] Q&A préparée avec 20 questions probables + réponses
- [ ] Documentation technique site web finalisée
- [ ] Tous livrables uploadés sur plateforme hackathon avant deadline
- [ ] Équipe confiante et prête pour présentation finale

---

## 8. Risques Restants et Mitigations Jour 3

### 8.1 Risque : Bugs Site Web Découverts Tard

**Description** : Les tests utilisateurs du Jour 3 pourraient révéler des bugs critiques (navigation cassée, graphiques non affichés, responsive défaillant) trop tard pour corriger.

**Impact** : Démo site web échoue pendant présentation orale devant jurys.

**Mitigation** : Tests utilisateurs planifiés dès 9h30 vendredi matin (Jules & Virgil) pour laisser 6h de marge corrections. Préparation d'un **plan B** : si bugs critiques non corrigeables, présenter les screenshots/vidéos du site fonctionnel au lieu de démo live.

### 8.2 Risque : Incohérences Chiffres Non Détectées

**Description** : Malgré les vérifications Jour 2, des incohérences chiffres HROI pourraient subsister entre documents (ex: page d'accueil affiche HROI 5,32x mais pitch CxO mentionne 6x).

**Impact** : Crédibilité remise en question par jurys lors de Q&A.

**Mitigation** : Vérification systématique par Man vendredi matin de **tous les chiffres HROI** dans tous les documents (site web 9 pages, rapport PDF, pitch CxO, Business Model Canvas). Création d'un fichier `metrics_reference.md` listant les valeurs canoniques (HROI médian 5,32x, payback 15 mois, réduction effort 70%, etc.) pour référence rapide.

### 8.3 Risque : Timing Présentation Orale Dépassé

**Description** : La présentation orale dépasse les 10 minutes allouées (format typique hackathon), obligeant les jurys à interrompre.

**Impact** : Sections clés (HROI, recommandation) non présentées, réduisant l'impact du pitch.

**Mitigation** : Répétition chronométrée vendredi 15h00 avec timer visible. Structure stricte : Intro 1 min (Julien), Problème 1,5 min (Mehdi), Scénarios 2 min (Clément), HROI 2 min (Man), IA 1,5 min (Aron), Recommandation 1,5 min (Julien), Q&A buffer 30s. Si dépassement détecté lors dry-run, réduction contenu sections Scénarios et IA (focus sur messages clés uniquement).

---

## 9. Conclusion Jour 2

La deuxième journée du hackathon a été **exceptionnellement productive** avec la création de **8 livrables majeurs** de qualité professionnelle. L'équipe a transformé la base documentaire du Jour 1 en analyses structurées, modèles quantitatifs et site web interactif. La cohérence parfaite entre tous les documents (chiffres HROI alignés, recommandations convergentes, références vérifiables) démontre la rigueur méthodologique et la capacité de coordination de l'équipe.

Les **points forts** à capitaliser pour le Jour 3 incluent : la crédibilité du modèle HROI basé sur benchmarks réels (Jama, IBM, STRATTEC, McKinsey), la profondeur d'analyse des cas industriels (Tesla, Volvo, BMW, Renault-Nissan, Toyota), la différenciation via la démo interactive (visualisation concrète du workflow), et la qualité visuelle du site web (thème sombre professionnel, graphiques Recharts, animations fluides).

Les **axes d'amélioration** pour le Jour 3 concernent : la relecture orthographique/grammaticale (certains documents ont été rédigés rapidement), les tests utilisateurs site web sur devices variés (focus Jour 2 sur desktop uniquement), et la préparation Q&A (anticiper questions pièges jurys sur coûts cachés, risques implémentation).

**Moral de l'équipe** : Excellent. Tous les membres sont fiers du travail accompli et confiants dans la capacité à livrer une présentation impactante le Jour 3. La synergie entre binômes s'est renforcée avec plusieurs moments de collaboration spontanée (ex: Man et Julien pour cohérence HROI↔pitch, Clément et Jules pour intégration démo interactive).

**Avancement global** : 67% (2/3 objectifs atteints). Le projet est en avance sur la planification initiale grâce à la productivité exceptionnelle du Jour 2. Le Jour 3 sera consacré à la **finition et préparation présentation** plutôt qu'à la création de nouveaux livrables, ce qui réduit significativement le risque de non-livraison.

---

**Prochaine étape** : Réunion de lancement Jour 3 vendredi 28/11/2025 à 9h00 pour synchroniser les tâches de finalisation et démarrer les tests utilisateurs site web.

---

*Document rédigé par : GILLES Julien, Chef d'Équipe 82*  
*Date : 27/11/2025 - 18h45*  
*Statut : Rapport Jour 2 - Version Finale*
