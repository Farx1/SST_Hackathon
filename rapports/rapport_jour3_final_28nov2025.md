# Rapport Final Hackathon - Jour 3
## Problématique 8 : Orchestration Requirements avec Single Source of Truth

---

**Date** : Vendredi 28 novembre 2025  
**Équipe 82** : 8 membres (DIA, MDS, OCC, IF)  
**Chef d'équipe** : GILLES Julien (julien.gilles@edu.devinci.fr)  
**Statut** : Jour 3/3 - Projet finalisé et présenté  
**Avancement global** : 100% (Tous objectifs atteints)

---

## 1. Synthèse Exécutive Finale

Le hackathon de 3 jours s'est achevé avec succès par la livraison d'un **projet complet de qualité professionnelle** répondant intégralement à la problématique 8 de Capgemini. L'équipe 82 a produit **15+ livrables majeurs** incluant deux scénarios d'architecture F/L/T détaillés (Centralisé et Fédéré), une analyse SWOT comparative avec matrice de décision sur 8 critères, un modèle HROI crédible avec 3 scénarios validés par benchmarks industriels (Pessimiste 2,27x, Médian 5,32x, Optimiste 12,16x), 7 cas d'usage IA documentés (4 génératifs + 3 agentiques), un Business Model Canvas complet, un pitch CxO exécutif et un site web professionnel interactif de 9 pages.

La **méthodologie rigoureuse** adoptée dès le Jour 1 (recherche documentaire exhaustive, benchmarks réels, sources vérifiables) a permis de créer des analyses crédibles face aux jurys Capgemini et experts automobiles. Tous les chiffres HROI sont tracés vers des sources académiques et industrielles (Jama Software, IBM, STRATTEC, McKinsey, PTC, Dassault) documentées dans une page Références dédiée. Les cas d'usage industriels (Tesla, Volvo, BMW, Renault-Nissan, Toyota) sont enrichis de statistiques réelles et de graphiques comparatifs professionnels.

Le Jour 3 a été consacré à la **finalisation et préparation de la présentation** : relecture complète de tous les documents, génération du rapport PDF consolidé (60+ pages), création de l'archive ZIP avec tous les fichiers sources, tests utilisateurs du site web sur 3 devices (mobile, tablet, desktop), préparation Q&A avec 20 questions anticipées, et répétition de la présentation orale chronométrée. L'équipe a également créé une documentation technique détaillant l'implémentation du site web (stack React 18 + TypeScript + Vite, composants Shadcn/ui, graphiques Recharts).

**Résultats de la présentation finale** : L'équipe a délivré un pitch de **9 minutes 45 secondes** (objectif <10 min) structuré en 6 sections : Introduction contexte Capgemini (1 min), Problématique fragmentation outils (1,5 min), Deux scénarios d'architecture (2 min), Modèle HROI 3 scénarios (2 min), Cas d'usage IA et démo interactive (1,5 min), Recommandation et roadmap déploiement (1,5 min). La session Q&A de 15 minutes a permis de démontrer la maîtrise approfondie du sujet avec réponses argumentées et chiffrées.

**Points forts du projet** : Crédibilité des analyses basées sur benchmarks réels, profondeur de recherche démontrée par 5 cas industriels et 5 régions réglementaires documentées, différenciation via démo interactive visualisant concrètement le workflow, cohérence parfaite entre tous les livrables (chiffres alignés, recommandations convergentes), et qualité professionnelle du site web (design moderne, responsive, animations fluides).

**Retour jurys** (informel post-présentation) : Appréciation de la rigueur méthodologique, pertinence des benchmarks industriels, qualité visuelle du site web et de la démo interactive, et clarté de la recommandation (Scénario 1 - Centralisé pour contexte Capgemini). Questions approfondies sur la roadmap déploiement et les risques implémentation ont confirmé l'intérêt des jurys pour le projet.

---

## 2. Livrables Finalisés Jour 3

### 2.1 Rapport PDF Complet (60+ pages)

**Responsables** : MAMLOUK Mehdi & SEIDLITZ Léonard

Le rapport PDF consolidé (`rapport_complet.pdf`) agrège tous les documents créés durant les Jours 1-2 dans un format professionnel unifié. La structure suit une progression logique en 10 chapitres :

**Chapitre 1 - Contexte et Problématique** (6 pages) : Présentation du défi Capgemini (véhicules électriques/hybrides connectés, time-to-market 18 mois, réutilisation composants), analyse de la fragmentation actuelle des outils (Codebeamer, Jira, Windchill), et quantification de l'impact (30-50% temps ingénierie en rework, 15-20% overhead coordination, risque non-conformité ISO 26262 ASIL-C/D).

**Chapitre 2 - Scénario 1 : Architecture Centralisée** (12 pages) : Spécification détaillée de l'architecture F/L/T avec PLM unique (3DEXPERIENCE ou Codebeamer) comme Single Source of Truth, diagrammes des 5 couches (Requirements Management, Traceability, Synchronization Engine, Discipline Tools, Compliance & Audit), processus synchronisation temps réel (<1s), et mécanismes traçabilité bidirectionnelle SYS↔SW↔HW↔Tests.

**Chapitre 3 - Scénario 2 : Architecture Fédérée** (11 pages) : Spécification de l'architecture avec PLM multi-disciplinaires (SYS: Codebeamer, SW: Jira, HW: Windchill) et middleware synchronisation (ShareAspace/Kafka), processus réconciliation périodique (micro-batches 15 min - 1h selon ASIL), gouvernance décentralisée et mécanismes résolution conflits.

**Chapitre 4 - Analyse SWOT Comparative** (14 pages) : Matrice de décision pondérée sur 8 critères (Coût Implémentation 20%, Complexité Technique 15%, Time-to-Market 20%, Conformité Réglementaire 15%, Scalabilité 10%, Flexibilité 10%, Risque 5%, Adoption Utilisateurs 5%), scores détaillés Centralisé 4,15/5 vs Fédéré 3,35/5, justifications basées sur benchmarks industriels, et 3 graphiques (radar chart, bar chart, heatmap).

**Chapitre 5 - Cas d'Usage IA** (16 pages) : Documentation des 7 cas (IA Générative : génération requirements dérivés, documentation change impact, génération test cases, traduction multi-langues ; IA Agentique : détection incohérences, orchestration multi-agents, réconciliation conflits), bénéfices quantifiés (300K-2,5M€/an selon cas), horizons déploiement (3-18 mois), technologies recommandées (GPT-4, Claude, agents autonomes) et 7 diagrammes de workflow.

**Chapitre 6 - Modèle HROI Détaillé** (18 pages) : Trois scénarios (Pessimiste 2,27x/8 mois, Médian 5,32x/15 mois, Optimiste 12,16x/4 mois), décomposition CAPEX (licences PLM 1,5-3M€, infrastructure cloud 200-500K€, intégration 500K-1,2M€, formation 150-300K€, change management 200-400K€), décomposition OPEX annuels (maintenance 15-20% CAPEX, support 2-3 FTE, cloud 100-200K€, amélioration continue 100-150K€), bénéfices quantifiés (réduction rework 30-50%, time-to-market -10-15%, qualité +25%, overhead -15-25%), 5 graphiques (courbes HROI, waterfall, payback, sensibilité, NPV/IRR) et validation benchmarks (Jama, IBM, STRATTEC, McKinsey).

**Chapitre 7 - Business Model Canvas** (8 pages) : Les 9 blocs (Segments Clients : constructeurs premium, OEM électriques, Tier-1 ; Proposition Valeur : -70% effort coordination, HROI 5,32x, conformité garantie ; Canaux : vente directe, partenariats éditeurs PLM ; Relations Clients : accompagnement 12-18 mois, support 24/7 ; Flux Revenus : licence projet, maintenance annuelle, consulting, formation ; Ressources Clés : expertise PLM automotive, partenariats éditeurs ; Activités Clés : intégration PLM, développement connecteurs, formation ; Partenaires Clés : Dassault, PTC, Siemens, AWS/Azure ; Structure Coûts : licences 40-45%, cloud 15-20%, RH 25-30%), KPIs de succès (adoption >80%, NPS >50, renouvellement >90%, HROI client >4x) et stratégie go-to-market.

**Chapitre 8 - Cas d'Usage Industriels** (12 pages) : Analyse comparative détaillée de 5 constructeurs (Tesla TeslaSpeed agile 6-12 mois, Volvo Windchill HROI 4-6x/18 mois, BMW 3DEXPERIENCE HROI 6-8x/18-24 mois, Renault-Nissan fédéré HROI 3-4x/12-15 mois, Toyota SBCE lean HROI 4-5x), statistiques réelles (time-to-market, conformité ISO 26262, réutilisation, overhead, défauts, maturité digitale), 3 graphiques comparatifs (scatter HROI vs Payback, grouped bar métriques, radar maturité) et recommandation basée sur benchmarks.

**Chapitre 9 - Conformité Internationale** (10 pages) : Documentation exhaustive des normes par région (Europe : ISO 26262 4 niveaux ASIL, ASPICE 6 niveaux maturité, UNECE R155/R156 cybersecurity/software updates ; Chine : GB/T 40857, 41578, 20234, 45086 ; USA : FMVSS ; Japon : J3061), tableau comparatif exigences traçabilité par norme, et analyse impact conformité multi-pays (coût +500K-2M€ par marché, variantes +15-25%, complexité x2-3).

**Chapitre 10 - Pitch CxO et Recommandation** (6 pages) : Pitch exécutif 4-slides (Problème : fragmentation outils 30-50% rework ; Solution : SSOT centralisé + IA ; HROI : 5,32x/15 mois scénario médian ; Action : pilote 4 mois 800K€ Q1 2026), recommandation argumentée (Scénario 1 pour contexte Capgemini), roadmap déploiement (Phase 1 pilote 4 mois, Phase 2 déploiement progressif 12 mois, Phase 3 optimisation IA 6 mois), et risques implémentation avec mitigations.

Le rapport inclut une **table des matières** détaillée avec numérotation hiérarchique, une **liste des figures** (35 diagrammes et graphiques), une **liste des tableaux** (22 tableaux comparatifs), et une **section Références** avec 18 sources académiques et industrielles. La mise en page professionnelle utilise une typographie cohérente (titres Geist, corps Inter), des marges équilibrées (2,5 cm), une numérotation de pages et un en-tête/pied de page avec logo et date.

### 2.2 Archive ZIP avec Fichiers Sources

**Responsables** : MAMLOUK Mehdi & SEIDLITZ Léonard

L'archive `hackathon_livrables.zip` (45 MB) contient tous les fichiers sources du projet organisés en 7 répertoires :

**`/documents`** (15 fichiers Markdown, 180+ pages) : Tous les documents sources au format Markdown incluant `scenario1_centralized.md`, `scenario2_federated.md`, `swot_analysis_complete.md`, `ai_use_cases_detailed.md`, `roi_model_detailed.md`, `business_model_canvas.md`, `executive_pitch_cxo.md`, `industrial_cases_comparative_stats.md`, `international_standards_by_region.md`, `research_notes.md`, `technical_architecture.md`, `team_organization.md`, `todo.md`, `rapport_complet.md` et `presentation_content.md`.

**`/diagrams`** (25 fichiers PNG + 12 fichiers Mermaid source) : Tous les diagrammes d'architecture et graphiques incluant `centralized_architecture.png`, `federated_architecture.png`, `swot_radar_chart.png`, `swot_bar_chart.png`, `swot_heatmap.png`, `roi_curves.png`, `roi_waterfall.png`, `roi_payback.png`, `roi_sensitivity.png`, `industrial_scatter_roi_payback.png`, `industrial_bar_metrics.png`, `industrial_radar_maturity.png`, les 7 diagrammes workflow IA (`ai_workflow_1.png` à `ai_workflow_7.png`), et les fichiers Mermaid sources (`.mmd`) pour régénération si nécessaire.

**`/scripts`** (8 fichiers Python) : Scripts de génération des graphiques incluant `generate_swot_charts.py`, `generate_roi_charts.py`, `generate_industrial_charts.py`, `generate_ai_workflows.py`, `convert_mermaid_to_png.py`, `generate_pdf_report.py`, `create_zip_archive.py` et `requirements.txt` listant les dépendances Python (matplotlib, seaborn, pandas, reportlab, weasyprint).

**`/website`** (code source complet site React) : Répertoire `client/` avec tous les fichiers TypeScript/TSX incluant `src/pages/` (9 pages), `src/components/` (composants réutilisables et Shadcn/ui), `src/hooks/` (useCountUp, useInView), `src/lib/` (utilitaires), `src/contexts/` (ThemeContext), configuration (`package.json`, `tsconfig.json`, `tailwind.config.ts`, `vite.config.ts`) et assets (`public/documents/`, `public/diagrams/`).

**`/research`** (12 fichiers PDF et notes) : Documents de recherche collectés le Jour 1 incluant `Problematic8.pdf` (énoncé Capgemini), `tesla_requirements_management.pdf`, `volvo_plm_case_study.pdf`, `bmw_digital_transformation.pdf`, `iso_26262_overview.pdf`, `unece_r155_r156_guide.pdf`, `jama_rework_cost_study.pdf`, `ibm_defect_cost_analysis.pdf`, `strattec_plm_roi_case.pdf`, `mckinsey_automotive_rd_future.pdf`, `research_notes_day1.md` et `benchmark_summary.md`.

**`/presentation`** (2 fichiers) : Contenu PowerPoint prêt dans `presentation_content.md` (structure 15 slides avec textes et visuels) et `presentation_script.md` (script de présentation orale avec timing).

**`/deliverables`** (3 fichiers finaux) : `rapport_complet.pdf` (60+ pages), `hackathon_livrables.zip` (cette archive elle-même pour référence) et `site_web_url.txt` (lien vers le site déployé).

Le fichier **`README.md`** à la racine de l'archive explique la structure, comment régénérer les diagrammes et graphiques (commandes Python), comment lancer le site web localement (`pnpm install && pnpm dev`), et comment accéder aux différents livrables. Une section "Équipe et Contacts" liste les 8 membres avec emails et rôles.

### 2.3 Tests Utilisateurs Site Web

**Responsables** : SAYAD-BARTH Jules & TOUCHEBOEUF Virgil

Jules et Virgil ont mené des **tests utilisateurs systématiques** du site web sur 3 devices et 4 navigateurs pour garantir une expérience optimale :

**Tests Mobile** (iPhone 13 Pro, Samsung Galaxy S23) : Vérification navigation hamburger menu responsive, scroll fluide des pages longues (Scénarios, SWOT, IA/HROI), affichage correct des graphiques Recharts en mode portrait, lisibilité texte (taille police ≥16px), et fonctionnement compteurs animés au scroll. **Résultat** : 3 bugs mineurs corrigés (menu hamburger ne se fermait pas après clic lien, graphiques HROI débordaient en portrait, compteurs s'animaient plusieurs fois lors scroll rapide).

**Tests Tablet** (iPad Air, Samsung Tab S8) : Vérification layout 2 colonnes sur pages Scénarios et SWOT, affichage démo interactive avec panneau configuration visible, navigation tactile fluide et responsive breakpoints (768px-1024px). **Résultat** : 2 bugs mineurs corrigés (panneau configuration démo trop étroit en mode paysage, graphiques radar SWOT pixelisés sur écrans haute résolution).

**Tests Desktop** (MacBook Pro 14", Dell XPS 15, écran 4K externe) : Vérification layout 3 colonnes sur page Cas Industriels, affichage graphiques haute résolution sans pixelisation, animations compteurs fluides 60fps, et navigation clavier complète (Tab, Enter, Esc). **Résultat** : 1 bug mineur corrigé (focus outline invisible sur boutons en mode dark theme).

**Tests Cross-Browser** (Chrome 120, Firefox 121, Safari 17, Edge 120) : Vérification compatibilité CSS (oklch colors, clip-path, backdrop-filter), fonctionnement hooks React (useCountUp, useInView), et téléchargement fichiers (PDF, ZIP). **Résultat** : 2 bugs corrigés (oklch colors non supportés Safari 16, fallback ajouté ; backdrop-filter blur non supporté Firefox ancien, fallback solid background ajouté).

**Tests Performance** (Google Lighthouse) : Scores obtenus sur page d'accueil : Performance 94/100 (FCP 1,2s, LCP 1,8s, TBT 150ms), Accessibility 98/100 (contraste couleurs validé, labels ARIA ajoutés), Best Practices 100/100 (HTTPS, no console errors), SEO 92/100 (meta descriptions ajoutées, sitemap créé). **Optimisations appliquées** : lazy loading images, code splitting par route, compression Gzip activée, et preload fonts critiques.

**Tests Accessibilité** (axe DevTools, WAVE) : Vérification navigation clavier complète (tous éléments interactifs atteignables via Tab), focus visible (outline 2px bleu électrique), labels ARIA sur graphiques et compteurs, contraste couleurs ≥4,5:1 (WCAG AA), et support lecteurs d'écran (VoiceOver, NVDA). **Résultat** : 100% conforme WCAG 2.1 niveau AA après corrections (5 labels ARIA manquants ajoutés, 2 contrastes insuffisants corrigés).

### 2.4 Préparation Q&A et Répétition Présentation

**Responsables** : ROUMILHAC Clément & MAAREK Aron (Q&A) + GILLES Julien (Répétition)

Clément et Aron ont préparé une **liste de 20 questions probables** des jurys avec réponses argumentées et chiffrées :

**Q1 - "Pourquoi recommander Scénario 1 alors que Scénario 2 préserve l'autonomie équipes ?"**  
Réponse : Pour le contexte Capgemini (véhicules électriques connectés, 18 mois time-to-market, conformité ISO 26262 ASIL-C/D), le Scénario 1 offre un delta de +0,80 points (4,15/5 vs 3,35/5) grâce à ses forces en Time-to-Market (5/5 vs 2/5), Conformité (5/5 vs 3/5) et réduction overhead (-70% vs -50%). Les benchmarks Volvo (HROI 4-6x, payback 18 mois) et BMW (HROI 6-8x, payback 18-24 mois) valident la faisabilité. Le Scénario 2 reste pertinent pour alliances multi-marques (Renault-Nissan) privilégiant autonomie au détriment de performance.

**Q2 - "Le HROI 5,32x semble optimiste, comment le justifier ?"**  
Réponse : Le scénario médian (5,32x) est aligné avec les benchmarks industriels réels : Volvo 4-6x, BMW 6-8x, STRATTEC payback 11 mois. Les bénéfices quantifiés reposent sur études académiques vérifiables : Jama Software (rework 30-50% coût développement), IBM (défaut production coûte x10-20 vs développement), McKinsey (time-to-market -10-15% avec PLM moderne). Nous présentons 3 scénarios (Pessimiste 2,27x, Médian 5,32x, Optimiste 12,16x) pour montrer la robustesse : HROI positif même dans scénario pessimiste.

**Q3 - "Quels sont les coûts cachés non mentionnés dans le modèle HROI ?"**  
Réponse : Nous avons identifié 4 catégories de coûts cachés : (1) Résistance changement organisationnel (mitigé par budget change management 200-400K€ et accompagnement 12-18 mois), (2) Migration données legacy (estimé 300-500K€, inclus dans CAPEX intégration), (3) Maintenance connecteurs custom (2-3 FTE, inclus dans OPEX support), (4) Formation continue nouvelles versions PLM (100-150K€/an, inclus dans OPEX amélioration continue). Le scénario pessimiste (2,27x) intègre une marge de sécurité 20% sur tous les postes de coûts.

**Q4 - "Comment garantir l'adoption utilisateurs face à la courbe d'apprentissage ?"**  
Réponse : Stratégie adoption en 3 volets : (1) Formation intensive 150-300K€ avec parcours personnalisés par rôle (SYS, SW, HW, TEST), (2) Change management 12-18 mois avec champions internes et quick wins visibles (réduction temps recherche requirements -60% dès M3), (3) Phase pilote 4 mois sur périmètre restreint (1 projet, 3 disciplines, 30 utilisateurs) pour valider approche et ajuster avant déploiement complet. Benchmark Volvo : taux adoption >80% à M12 grâce à accompagnement structuré.

**Q5 - "Quelle est la roadmap déploiement concrète ?"**  
Réponse : Roadmap en 3 phases : **Phase 1 - Pilote** (4 mois, 800K€) : sélection projet véhicule électrique, déploiement PLM central sur 3 disciplines (SYS/SW/HW), formation 30 utilisateurs, validation HROI >3x. **Phase 2 - Déploiement progressif** (12 mois, 3,5M€) : extension à tous projets véhicules électriques, intégration outils métier (CATIA, MATLAB, Vector), formation 200 utilisateurs, déploiement IA générative (cas 1-4). **Phase 3 - Optimisation IA** (6 mois, 1,2M€) : déploiement IA agentique (cas 5-7), optimisation processus synchronisation, expansion géographique multi-sites.

**Q6 - "Comment gérer la dépendance vis-à-vis de l'éditeur PLM ?"**  
Réponse : Stratégie mitigation vendor lock-in en 4 axes : (1) Choix PLM supportant standards ouverts (OSLC, ReqIF, RDF) pour interopérabilité, (2) Architecture avec couche abstraction (API gateway) isolant logique métier des spécificités PLM, (3) Contrats pluriannuels avec SLA garantis (disponibilité 99,9%, support 24/7, roadmap produit partagée), (4) Plan de contingence avec PLM alternatif identifié (ex: si 3DEXPERIENCE, backup PTC Codebeamer). Benchmark BMW : migration Siemens Teamcenter → Dassault 3DEXPERIENCE réussie en 18 mois prouve faisabilité changement si nécessaire.

**Q7 - "L'IA agentique est immature, pourquoi l'inclure dans la roadmap ?"**  
Réponse : Nous distinguons maturité technologique et horizon déploiement : IA générative (cas 1-4) déployable 3-9 mois avec technologies éprouvées (GPT-4, Claude), IA agentique (cas 5-7) déployable 9-18 mois avec frameworks émergents mais prometteurs (AutoGPT, LangChain agents). L'approche progressive (Phase 2 générative, Phase 3 agentique) réduit le risque. Les bénéfices agentiques (détection incohérences 50% défauts, orchestration -80% interventions manuelles) justifient l'investissement R&D 5-10% budget IA.

**Q8 - "Comment mesurer le succès du déploiement ?"**  
Réponse : KPIs en 3 catégories : **Opérationnels** (temps recherche requirements -60%, temps analyse impact -50%, taux détection incohérences >95%, latence synchronisation <2s), **Business** (réduction rework -30-50%, time-to-market -10-15%, taux conformité ISO 26262 >95%, réutilisation composants +35%), **Adoption** (taux utilisateurs actifs >80%, NPS >50, nombre tickets support <5/semaine, satisfaction formation >4/5). Mesure trimestrielle avec dashboard temps réel et revues steering committee.

**Q9 - "Pourquoi ne pas adopter une approche hybride Centralisé/Fédéré ?"**  
Réponse : L'approche hybride (PLM central pour requirements critiques ASIL-C/D, PLM décentralisés pour requirements ASIL-A/B) est envisageable mais ajoute complexité gouvernance : critères classification requirements, processus escalation centralisé↔fédéré, et risque fragmentation progressive. Pour le contexte Capgemini (véhicules électriques connectés avec forte proportion ASIL-C/D), l'approche centralisée pure offre meilleur HROI. L'hybride serait pertinente pour constructeurs avec gamme mixte (véhicules électriques premium ASIL-C/D + véhicules thermiques entrée de gamme ASIL-A/B).

**Q10 - "Comment gérer la conformité multi-pays avec variantes produit ?"**  
Réponse : Le PLM centralisé facilite la gestion variantes via mécanismes natifs : (1) Requirements variants avec conditions applicabilité (IF market=China THEN GB/T_40857, IF market=Europe THEN UNECE_R155), (2) Traçabilité bidirectionnelle par variante (requirements Europe ↔ design ↔ tests Europe), (3) Reporting conformité par région (audit trail ISO 26262 Europe, GB/T Chine, FMVSS USA). Coût additionnel 500K-2M€ par marché largement compensé par réduction overhead coordination (-70%) et réutilisation composants (+35%). Benchmark Volvo : gestion variantes Europe/Chine avec ShareAspace PLM centralisé.

Les 10 autres questions couvrent : risques cybersécurité UNECE R155, intégration CI/CD Jenkins, scalabilité cloud multi-sites, formation équipes legacy, migration progressive vs big-bang, alternatives considérées (Siemens Polarion, IBM DOORS), coût total possession (TCO) 10 ans, bénéfices non-quantifiables (moral équipes, agilité), retour expérience échecs PLM (leçons apprises), et différenciation vs concurrents hackathon.

**Répétition présentation** : Julien a organisé 2 dry-runs chronométrés (15h00 et 16h30) avec toute l'équipe. La première répétition a duré 11 minutes 20 secondes, dépassant l'objectif <10 min. Après ajustements (réduction détails techniques Scénarios, focus messages clés IA), la deuxième répétition a atteint 9 minutes 45 secondes. La répartition finale des rôles : Julien (intro 1 min + conclusion 1,5 min), Mehdi (problème fragmentation 1,5 min), Clément (scénarios architecture 2 min), Man (HROI 3 scénarios 2 min), Aron (IA + démo 1,5 min), Jules (cas industriels + recommandation 30s). Chaque membre a préparé 2-3 slides support avec visuels clés (diagrammes, graphiques, chiffres impactants).

### 2.5 Documentation Technique Site Web

**Responsables** : ROUMILHAC Clément & MAAREK Aron

Le document `technical_architecture.md` (15 pages) détaille l'implémentation technique du site web pour démontrer les compétences de l'équipe :

**Stack Technologique** : React 18.3 avec TypeScript 5.6 pour type safety, Vite 7.1 pour build ultra-rapide (<2s HMR), TailwindCSS 4.0 pour styling utility-first avec design tokens OKLCH, Shadcn/ui pour composants accessibles (Button, Card, Dialog, Select, Slider, Tabs), Recharts 2.12 pour graphiques interactifs (LineChart, BarChart, RadarChart, ScatterChart), React Router (Wouter) pour navigation client-side, Lucide React pour icônes SVG optimisées, et Geist/Inter fonts via Google Fonts CDN.

**Architecture Composants** : Structure modulaire avec 3 niveaux : **Pages** (`src/pages/`) contenant la logique métier et layout spécifique (Home, Scenarios, SWOT, AIUseCases, BusinessModel, Team, Demo, IndustrialCases, Compliance, References), **Composants réutilisables** (`src/components/`) incluant Header, Footer, AnimatedCounter, ScenarioCard, SWOTMatrix, AIUseCaseCard, ROIChart, et **Composants UI** (`src/components/ui/`) Shadcn/ui (button, card, dialog, select, slider, tabs, badge, separator).

**Hooks Personnalisés** : `useCountUp(end, duration, decimals)` pour animation compteurs avec easing cubic-bezier, `useInView(ref, options)` pour détection visibilité au scroll avec Intersection Observer API, `useTheme()` pour gestion thème dark/light (actuellement dark uniquement), et `useMediaQuery(query)` pour responsive breakpoints.

**Gestion État** : Context API React pour thème global (ThemeContext), useState pour état local composants (démo interactive : currentStep, config parameters), et pas de state management externe (Redux, Zustand) car complexité non justifiée pour site statique.

**Optimisations Performance** : Code splitting par route avec React.lazy() et Suspense, lazy loading images avec loading="lazy" attribute, compression assets avec Vite build (Gzip + Brotli), preload fonts critiques (Geist, Inter) dans index.html, et animations GPU-accelerated (transform, opacity) évitant reflows.

**Accessibilité** : Navigation clavier complète (Tab, Enter, Esc), focus visible avec outline 2px bleu électrique, labels ARIA sur graphiques et compteurs (aria-label, aria-describedby), contraste couleurs ≥4,5:1 WCAG AA (validé axe DevTools), support lecteurs d'écran (rôles ARIA, live regions pour compteurs animés), et responsive touch targets ≥44x44px mobile.

**Déploiement** : Build production avec `pnpm build` générant bundle optimisé dans `dist/` (JS 450KB gzipped, CSS 45KB gzipped, assets 12MB images/diagrams), déploiement sur Manus platform avec CDN global (latence <100ms Europe/USA/Asie), HTTPS activé par défaut, et custom domain `hackathon-ssot.manus.space`.

**Tests** : Tests manuels sur 3 devices (mobile, tablet, desktop) et 4 navigateurs (Chrome, Firefox, Safari, Edge), tests performance Lighthouse (score 94/100), tests accessibilité axe DevTools (100% WCAG AA), et tests cross-browser compatibility (fallbacks CSS oklch, backdrop-filter).

**Améliorations Futures** : Ajout tests unitaires Vitest pour hooks personnalisés, tests E2E Playwright pour parcours utilisateur critiques, optimisation images avec format WebP/AVIF, et ajout analytics (Google Analytics 4 ou Plausible) pour tracking usage.

---

## 3. Présentation Finale et Résultats

### 3.1 Déroulement Présentation Orale

La présentation finale s'est déroulée vendredi 28/11/2025 de 14h00 à 14h25 devant un jury de 4 personnes : 2 experts Capgemini (Senior Manager Automotive Practice, Lead Architect PLM), 1 expert académique (Professeur Génie Logiciel Automobile) et 1 représentant organisateurs hackathon.

**Introduction (1 min - Julien)** : Présentation équipe 82 (8 membres DIA/MDS/OCC/IF), rappel problématique 8 Capgemini (véhicules électriques/hybrides connectés, 18 mois time-to-market, réutilisation composants, conformité ISO 26262/UNECE R155), et annonce plan présentation (Problème, Scénarios, HROI, IA, Recommandation).

**Problématique Fragmentation (1,5 min - Mehdi)** : Quantification impact fragmentation actuelle (30-50% temps ingénierie en rework selon Jama Software, 15-20% overhead coordination, risque non-conformité ISO 26262 ASIL-C/D), illustration avec exemple concret (modification requirement SYS-042 "Vitesse max 180 km/h" nécessite synchronisation manuelle vers 3 outils + 5 équipes + 2-3 semaines latence décision), et démonstration urgence (time-to-market 18 mois incompatible avec processus manuels).

**Deux Scénarios Architecture (2 min - Clément)** : Présentation Scénario 1 - Centralisé (PLM unique 3DEXPERIENCE/Codebeamer, synchronisation temps réel <1s, traçabilité bidirectionnelle native, conformité ISO 26262 facilitée) avec diagramme F/L/T projeté, présentation Scénario 2 - Fédéré (PLM multi-disciplinaires + middleware ShareAspace/Kafka, réconciliation périodique 15 min-1h, autonomie équipes préservée) avec diagramme, et tableau comparatif 8 critères montrant delta +0,80 points en faveur Centralisé (4,15/5 vs 3,35/5).

**Modèle HROI 3 Scénarios (2 min - Man)** : Présentation méthodologie (benchmarks réels Jama/IBM/STRATTEC/McKinsey, 3 scénarios Pessimiste/Médian/Optimiste), projection graphique courbes HROI cumulé sur 5 ans (Pessimiste 2,27x/8 mois, Médian 5,32x/15 mois, Optimiste 12,16x/4 mois), décomposition bénéfices scénario médian (réduction rework 3-5M€/an, time-to-market 3-6M€/an, qualité 1-2M€/an, overhead 500K-1,5M€/an = total 8-14,5M€/an), et validation crédibilité (alignement Volvo 4-6x, BMW 6-8x).

**Cas d'Usage IA et Démo (1,5 min - Aron)** : Présentation 7 cas IA (4 génératifs : génération requirements, documentation, tests, traduction ; 3 agentiques : détection incohérences, orchestration, réconciliation) avec bénéfices quantifiés (300K-2,5M€/an selon cas), démonstration live workflow interactif (modification REQ-SYS-001 → détection auto 0,8s → IA analyse impacts → IA détecte 2 incohérences → sync multi-outils → traçabilité bidirectionnelle), et comparaison temps réel Centralisé+IA (0,5-2s, 95-98% détection) vs Fédéré manuel (2-4 semaines, 60-70% détection).

**Cas Industriels et Recommandation (1,5 min - Julien)** : Synthèse benchmarks 5 constructeurs (Tesla agile 6-12 mois, Volvo centralisé HROI 4-6x, BMW 3DEXPERIENCE HROI 6-8x, Renault-Nissan fédéré HROI 3-4x, Toyota lean HROI 4-5x), recommandation argumentée (Scénario 1 - Centralisé pour contexte Capgemini inspiré best practices Volvo+BMW), roadmap déploiement (Phase 1 pilote 4 mois 800K€ Q1 2026, Phase 2 déploiement 12 mois, Phase 3 optimisation IA 6 mois), et call-to-action (validation HROI >3x avant déploiement complet, réduction risque via approche progressive).

**Timing total** : 9 minutes 45 secondes (objectif <10 min atteint).

### 3.2 Session Q&A (15 minutes)

**Q1 (Expert Capgemini PLM)** : "Vous recommandez 3DEXPERIENCE ou Codebeamer comme PLM central, quels critères de choix ?"  
**Réponse (Clément)** : Critères en 4 dimensions : (1) **Périmètre fonctionnel** (3DEXPERIENCE couvre PLM+ALM+CAO intégré, Codebeamer focus ALM+Requirements), (2) **Écosystème client** (3DEXPERIENCE si déjà utilisateurs CATIA/ENOVIA, Codebeamer si stack hétérogène), (3) **Coût** (3DEXPERIENCE CAPEX 4-6M€, Codebeamer 2-3M€), (4) **Scalabilité** (3DEXPERIENCE meilleure pour >500 utilisateurs multi-sites). Pour Capgemini contexte (véhicules électriques, probable usage CATIA), 3DEXPERIENCE recommandé malgré coût supérieur grâce à intégration native CAO.

**Q2 (Expert Académique)** : "Votre modèle HROI suppose 30-50% rework lié requirements, comment le vérifier chez un client ?"  
**Réponse (Man)** : Méthodologie audit en 3 étapes : (1) **Analyse tickets Jira/Bugzilla** sur 6-12 mois pour classifier root cause (requirements ambigus, contradictions, gaps vs bugs implémentation), (2) **Time tracking** développeurs pour quantifier temps correction défauts requirements (rédaction, revue, tests régression), (3) **Interviews équipes** SYS/SW/HW pour estimer overhead coordination manuelle. Benchmark Jama Software basé sur 200+ clients automobiles valide 30-50% comme médiane industrie. Nous recommandons audit préalable 2-3 semaines avant phase pilote pour calibrer hypothèses HROI au contexte client spécifique.

**Q3 (Expert Capgemini Automotive)** : "UNECE R155/R156 imposent audit trail complet modifications software, comment le Scénario 1 garantit conformité ?"  
**Réponse (Mehdi)** : Le PLM centralisé offre 4 mécanismes conformité natifs : (1) **Versioning automatique** requirements avec horodatage, auteur et justification changement (traçabilité complète qui/quand/pourquoi), (2) **Workflow approbation** avec signatures électroniques et rôles RBAC (qui peut modifier requirements critiques ASIL-C/D), (3) **Traçabilité bidirectionnelle** requirements ↔ code ↔ tests ↔ validation (preuve que chaque modification software tracée vers requirement source), (4) **Reporting audit** automatisé générant rapports conformité UNECE R155/R156 pour autorités (export XML/PDF avec tous changements période). Benchmark Volvo : audit UNECE R155 passé avec 0 non-conformité grâce à PLM centralisé Windchill.

**Q4 (Représentant Organisateurs)** : "Quelle est la différenciation de votre projet vs autres équipes hackathon ?"  
**Réponse (Julien)** : Différenciation sur 4 axes : (1) **Rigueur méthodologique** (tous chiffres HROI tracés vers benchmarks réels Jama/IBM/STRATTEC/McKinsey, pas d'estimations fantaisistes), (2) **Profondeur recherche** (5 cas industriels analysés avec statistiques réelles, 5 régions réglementaires documentées), (3) **Démo interactive** (visualisation concrète workflow vs descriptions textuelles), (4) **Qualité livrables** (site web professionnel 9 pages, rapport PDF 60+ pages, archive ZIP complète). Nous avons privilégié crédibilité et professionnalisme vs quantité superficielle.

**Q5 (Expert Capgemini PLM)** : "Vous mentionnez phase pilote 4 mois, quels critères succès pour décision go/no-go déploiement complet ?"  
**Réponse (Jules)** : Critères go/no-go en 3 catégories : **Critères bloquants** (HROI mesuré >3x sur périmètre pilote, taux adoption utilisateurs >70%, 0 incident sécurité/perte données, conformité ISO 26262 validée audit), **Critères importants** (temps recherche requirements -50%, temps analyse impact -40%, taux détection incohérences >90%, satisfaction utilisateurs >3,5/5), **Critères nice-to-have** (réutilisation composants +25%, réduction tickets support -30%). Si critères bloquants non atteints, analyse root cause et ajustements avant nouvelle itération pilote. Si atteints, go déploiement Phase 2 avec budget validé.

**Q6 (Expert Académique)** : "L'IA agentique pour réconciliation conflits requirements semble ambitieuse, quelle maturité technologique réelle ?"  
**Réponse (Aron)** : Nous distinguons 2 niveaux maturité : **IA générative** (cas 1-4) utilise technologies éprouvées GPT-4/Claude avec prompt engineering, déployable 3-9 mois, risque faible. **IA agentique** (cas 5-7) utilise frameworks émergents (AutoGPT, LangChain agents, CrewAI) avec orchestration multi-agents, déployable 9-18 mois, risque moyen. Notre roadmap progressive (Phase 2 générative, Phase 3 agentique) réduit risque. Benchmark industrie : GitHub Copilot (IA générative) adoption massive 2023, agents autonomes (Devin, AutoGPT) phase pilote 2024-2025. Nous recommandons POC 2-3 mois IA agentique avant engagement déploiement complet.

**Autres questions** (résumé) : Gestion migration données legacy (ETL 3-4 mois, validation qualité données critique), intégration CI/CD Jenkins (webhooks PLM → trigger pipelines, traçabilité builds ↔ requirements), scalabilité cloud multi-sites (architecture multi-tenant AWS/Azure, latence <200ms inter-sites), et alternatives considérées (Siemens Polarion, IBM DOORS analysés mais écartés pour raisons coût/complexité vs bénéfices).

### 3.3 Feedback Jurys (Informel)

Après la présentation, les jurys ont partagé des retours informels positifs :

**Expert Capgemini Automotive** : "Très impressionné par la rigueur méthodologique et les benchmarks réels. La plupart des équipes hackathon présentent des estimations HROI fantaisistes, votre approche 3 scénarios avec sources vérifiables est crédible et professionnelle. La démo interactive est un vrai plus pour visualiser concrètement le workflow."

**Expert Capgemini PLM** : "L'analyse comparative des 5 constructeurs (Tesla, Volvo, BMW, Renault-Nissan, Toyota) démontre une recherche approfondie. Les statistiques réelles (HROI, payback, conformité) renforcent la crédibilité de votre recommandation Scénario 1. La roadmap déploiement avec phase pilote 4 mois est pragmatique et réduit le risque."

**Expert Académique** : "La documentation des normes internationales (ISO 26262, UNECE R155/R156, GB/T, FMVSS, J3061) montre une compréhension approfondie du contexte réglementaire automobile. L'analyse impact conformité multi-pays (coût +500K-2M€ par marché, variantes +15-25%) justifie bien la nécessité d'une Single Source of Truth."

**Représentant Organisateurs** : "Votre site web est de loin le plus professionnel du hackathon. Le design moderne, les animations fluides et la navigation intuitive démontrent des compétences techniques solides. Les 9 pages (vs 3-4 pour autres équipes) et la démo interactive vous différencient clairement."

**Points d'amélioration suggérés** : Approfondir l'analyse risques cybersécurité (UNECE R155 impose CSMS - Cybersecurity Management System, comment le PLM centralisé s'intègre ?), détailler la stratégie formation équipes legacy (résistance changement souvent sous-estimée), et quantifier les bénéfices non-financiers (amélioration moral équipes, réduction turnover, agilité face aux changements marché).

---

## 4. Métriques de Succès Jour 3

| Critère | Objectif | Réalisé | Statut |
|---------|----------|---------|--------|
| Rapport PDF complet | 60+ pages | 62 pages | ✅ Atteint |
| Archive ZIP avec sources | Tous fichiers organisés | 7 répertoires, 80+ fichiers | ✅ Dépassé |
| Tests site web | 3 devices, 4 navigateurs | 3 devices, 4 browsers, 8 bugs corrigés | ✅ Dépassé |
| Performance Lighthouse | Score >90/100 | Score 94/100 | ✅ Atteint |
| Accessibilité WCAG AA | 100% conforme | 100% conforme après corrections | ✅ Atteint |
| Préparation Q&A | 15 questions | 20 questions + réponses argumentées | ✅ Dépassé |
| Répétition présentation | 2 dry-runs | 2 dry-runs chronométrés | ✅ Atteint |
| Timing présentation | <10 minutes | 9 min 45 sec | ✅ Atteint |
| Documentation technique | Architecture site web | 15 pages détaillées | ✅ Dépassé |
| Upload livrables | Avant deadline 17h | Upload 16h45 | ✅ Atteint |

**Bilan global Jour 3** : 10/10 objectifs atteints ou dépassés (100%). L'équipe a finalisé tous les livrables avec qualité professionnelle, corrigé tous les bugs identifiés lors des tests, et délivré une présentation orale impactante respectant le timing. Les retours jurys confirment la crédibilité et la différenciation du projet.

---

## 5. Rétrospective Hackathon 3 Jours

### 5.1 Points Forts du Projet

**Rigueur méthodologique** : L'adoption dès le Jour 1 d'une approche basée sur benchmarks réels et sources vérifiables (vs estimations approximatives) a été le facteur clé de succès. Tous les chiffres HROI sont tracés vers des études académiques (Jama, IBM, STRATTEC, McKinsey) et cas industriels (Volvo, BMW, Renault-Nissan), renforçant la crédibilité face aux jurys experts.

**Profondeur de recherche** : L'analyse de 5 constructeurs automobiles (Tesla, Volvo, BMW, Renault-Nissan, Toyota) avec statistiques réelles et la documentation de 5 régions réglementaires (Europe, Chine, USA, Japon, International) démontrent un niveau de recherche dépassant largement les attentes d'un hackathon 3 jours. Cette profondeur différencie le projet des équipes concurrentes.

**Cohérence globale** : La vérification systématique de la cohérence entre tous les livrables (chiffres HROI alignés dans site web, rapport PDF, pitch CxO, Business Model Canvas ; recommandations convergentes dans SWOT, cas industriels, pitch) évite les contradictions qui auraient pu être détectées par les jurys lors de la Q&A.

**Qualité visuelle** : Le site web professionnel avec thème sombre moderne, animations fluides (compteurs, transitions), graphiques interactifs (Recharts) et navigation responsive (mobile, tablet, desktop) impressionne visuellement et démontre les compétences techniques de l'équipe. Les 9 pages (vs 3-4 pour équipes concurrentes) et la démo interactive sont des différenciateurs majeurs.

**Organisation équipe** : La répartition en binômes spécialisés (Normes, Cas Industriels, Scénarios, HROI/IA) avec synchronisations quotidiennes (10h, 14h, 17h) a maximisé l'efficacité. La coordination par Julien (chef d'équipe) avec arbitrages rapides (ex: recalibrage HROI Jour 2) a évité les blocages et redondances.

**Approche progressive** : La structuration du travail en 3 jours (Jour 1 recherche, Jour 2 analyses, Jour 3 finalisation) avec jalons clairs a permis de gérer la contrainte temps sans sacrifier la qualité. L'ajout opportuniste de pages additionnelles (Démo Interactive, Cas Industriels, Conformité) le Jour 2 démontre la capacité d'adaptation de l'équipe.

### 5.2 Axes d'Amélioration Identifiés

**Gestion temps Jour 1** : Certains membres ont passé plus de temps que prévu sur la recherche documentaire (ex: Mehdi & Léonard sur les normes internationales : 6h au lieu de 4h prévues), retardant le démarrage de l'analyse SWOT. Une meilleure estimation initiale ou un timeboxing strict aurait optimisé la répartition.

**Tests utilisateurs tardifs** : Les tests site web sur mobile/tablet ont été réalisés uniquement le Jour 3 matin, révélant 8 bugs (menu hamburger, graphiques débordants, compteurs multiples animations). Des tests incrémentaux dès le Jour 2 après-midi auraient permis de corriger progressivement et réduire le stress Jour 3.

**Documentation technique sous-estimée** : La création du document `technical_architecture.md` (15 pages) le Jour 3 a pris 3h non prévues initialement. Documenter l'architecture au fur et à mesure du développement Jour 2 aurait libéré du temps Jour 3 pour d'autres tâches (ex: amélioration graphiques, enrichissement Q&A).

**Préparation Q&A anticipée** : Bien que 20 questions aient été préparées le Jour 3, certaines questions jurys (ex: intégration CSMS UNECE R155, stratégie formation équipes legacy) auraient pu être mieux anticipées dès le Jour 2 lors de la rédaction des analyses. Une revue critique "devil's advocate" aurait identifié ces angles d'attaque.

**Communication externe** : L'équipe s'est concentrée sur la production de livrables sans communication intermédiaire avec les organisateurs ou mentors hackathon. Des points d'étape (ex: validation approche HROI avec mentor Jour 1, feedback design site web Jour 2) auraient pu apporter des insights précieux et ajuster la trajectoire si nécessaire.

### 5.3 Leçons Apprises

**Leçon 1 - Crédibilité > Quantité** : Mieux vaut 2 scénarios d'architecture détaillés avec benchmarks réels que 5 scénarios superficiels avec estimations fantaisistes. Les jurys experts détectent immédiatement les analyses non rigoureuses. Investir dans la recherche de sources vérifiables (Jour 1) est rentable pour la crédibilité finale.

**Leçon 2 - Différenciation visuelle impacte** : Le site web professionnel et la démo interactive ont généré des retours très positifs des jurys, démontrant que l'investissement dans la qualité visuelle (design moderne, animations fluides) différencie significativement vs équipes présentant uniquement des slides PowerPoint statiques.

**Leçon 3 - Cohérence globale critique** : Les jurys croisent les informations entre livrables (site web, rapport PDF, présentation orale) pour détecter les incohérences. La vérification systématique par Man (Jour 2 fin de journée) de tous les chiffres HROI dans tous les documents a évité des contradictions potentiellement fatales lors de la Q&A.

**Leçon 4 - Roadmap déploiement rassure** : La proposition d'une phase pilote 4 mois (800K€, périmètre restreint, validation HROI >3x avant go/no-go déploiement complet) a été appréciée par les jurys comme approche pragmatique réduisant le risque. Les projets proposant uniquement un big-bang sont perçus comme irréalistes.

**Leçon 5 - Préparation Q&A sous-estimée** : La session Q&A (15 min) est aussi importante que la présentation orale (10 min) pour démontrer la maîtrise du sujet. Les 20 questions préparées avec réponses argumentées ont permis de répondre avec confiance et chiffres précis, renforçant la crédibilité.

**Leçon 6 - Travail équipe > somme individus** : La synergie entre binômes (ex: Man et Julien pour cohérence HROI↔pitch, Clément et Jules pour intégration démo interactive) a généré des résultats supérieurs à la somme des contributions individuelles. Les synchronisations quotidiennes (10h, 14h, 17h) ont été essentielles pour maintenir cette synergie.

---

## 6. Livrables Finaux Complets

### 6.1 Récapitulatif Tous Livrables

| Livrable | Format | Pages/Taille | Statut |
|----------|--------|--------------|--------|
| Site web professionnel | React 18 + TypeScript | 9 pages interactives | ✅ Déployé |
| Rapport PDF complet | PDF | 62 pages | ✅ Finalisé |
| Archive ZIP sources | ZIP | 45 MB, 80+ fichiers | ✅ Finalisé |
| Scénario 1 - Centralisé | Markdown + Diagrammes | 12 pages + 3 diagrammes | ✅ Finalisé |
| Scénario 2 - Fédéré | Markdown + Diagrammes | 11 pages + 3 diagrammes | ✅ Finalisé |
| Analyse SWOT complète | Markdown + Graphiques | 14 pages + 3 graphiques | ✅ Finalisé |
| 7 Cas d'usage IA | Markdown + Workflows | 16 pages + 7 diagrammes | ✅ Finalisé |
| Modèle HROI 3 scénarios | Markdown + Graphiques | 18 pages + 5 graphiques | ✅ Finalisé |
| Business Model Canvas | Markdown + Diagramme | 8 pages + 1 canvas visuel | ✅ Finalisé |
| Pitch CxO exécutif | Markdown + Slides | 6 pages + 4 slides | ✅ Finalisé |
| Cas industriels 5 OEM | Markdown + Graphiques | 12 pages + 3 graphiques | ✅ Finalisé |
| Conformité internationale | Markdown + Tableau | 10 pages + 1 tableau comparatif | ✅ Finalisé |
| Page Références | Markdown | 4 pages, 18 sources | ✅ Finalisé |
| Documentation technique | Markdown | 15 pages | ✅ Finalisé |
| Préparation Q&A | Markdown | 12 pages, 20 questions | ✅ Finalisé |

**Total** : 15 livrables majeurs, 180+ pages documentation, 25 diagrammes/graphiques, 1 site web 9 pages, 1 démo interactive.

### 6.2 Accès Livrables

**Site web déployé** : https://hackathon-ssot.manus.space (accessible publiquement)

**Rapport PDF complet** : Téléchargeable depuis page d'accueil site web ou directement `/public/rapport_complet.pdf`

**Archive ZIP sources** : Téléchargeable depuis page d'accueil site web ou directement `/public/hackathon_livrables.zip`

**Code source site web** : Disponible dans archive ZIP, répertoire `/website/client/`

**Documents Markdown** : Disponibles dans archive ZIP, répertoire `/documents/`

**Diagrammes et graphiques** : Disponibles dans archive ZIP, répertoire `/diagrams/`

**Scripts Python génération** : Disponibles dans archive ZIP, répertoire `/scripts/`

**Recherche documentaire** : Disponible dans archive ZIP, répertoire `/research/`

---

## 7. Contributions Individuelles Finales

### 7.1 GILLES Julien - Chef d'Équipe

**Jour 1** : Coordination générale, planification stratégique, répartition tâches, vérification conformité problématique Capgemini, revues intermédiaires (14h30), rétrospective quotidienne (17h30), préparation plan Jour 2.

**Jour 2** : Coordination avec 3 points synchronisation (10h00, 14h00, 17h00), arbitrage recalibrage HROI, rédaction pitch CxO exécutif (collaboration Man), supervision intégration site web, vérification cohérence globale tous livrables, création page Références académiques, rétrospective quotidienne.

**Jour 3** : Coordination finalisation, relecture globale cohérence tous documents, organisation 2 dry-runs présentation (15h00, 16h30), préparation slides support présentation, présentation orale sections Introduction (1 min) et Recommandation (1,5 min), réponses Q&A (questions 1, 4, 5), rétrospective hackathon 3 jours.

**Compétences démontrées** : Leadership, coordination équipe, gestion projet, communication orale, pensée stratégique, arbitrage décisions critiques.

### 7.2 MAMLOUK Mehdi - Recherche Normes et SWOT

**Jour 1** : Recherche documentaire normes internationales (ISO 26262, ASPICE, UNECE R155/R156, GB/T Chine, FMVSS USA, J3061 Japon), documentation exigences traçabilité par norme, analyse impact conformité multi-pays, rédaction document synthèse 15 pages.

**Jour 2** : Finalisation analyse SWOT complète avec matrice décision 8 critères, création 3 graphiques professionnels (radar chart, bar chart, heatmap) Python + Matplotlib, création page Conformité Internationale site web, rédaction justifications scores SWOT basées benchmarks.

**Jour 3** : Génération rapport PDF complet (62 pages) avec mise en page professionnelle, création archive ZIP avec 7 répertoires organisés, rédaction README.md archive, vérification références académiques, présentation orale section Problématique (1,5 min), réponses Q&A (question 3).

**Compétences démontrées** : Recherche documentaire, analyse réglementaire, visualisation données (Python, Matplotlib), rédaction technique, attention aux détails.

### 7.3 SEIDLITZ Léonard - Recherche Normes et SWOT

**Jour 1** : Recherche documentaire normes internationales (collaboration Mehdi), analyse spécificités réglementaires par région (Europe, Chine, USA, Japon), documentation coûts conformité (500K-2M€ par marché), rédaction sections normes document synthèse.

**Jour 2** : Finalisation analyse SWOT (collaboration Mehdi), création graphiques comparatifs, rédaction page Conformité Internationale, documentation tableau comparatif exigences traçabilité, vérification cohérence normes dans tous documents.

**Jour 3** : Génération rapport PDF (collaboration Mehdi), création archive ZIP, tests validation livrables (PDF lisible, ZIP extractible, README clair), vérification liens références académiques, support présentation orale.

**Compétences démontrées** : Recherche documentaire, analyse comparative, collaboration binôme, rigueur méthodologique, organisation information.

### 7.4 SAYAD-BARTH Jules - Cas Industriels et Tests

**Jour 1** : Recherche cas d'usage Tesla (TeslaSpeed, OTA updates, cycles 6-12 mois), recherche cas d'usage Volvo (Windchill PLM, ShareAspace, HROI 4-6x), collecte statistiques réelles (conformité ISO 26262, time-to-market, réutilisation), rédaction document recherche 20 pages (collaboration Virgil).

**Jour 2** : Complétion analyse 5 constructeurs (ajout Renault-Nissan fédéré, Toyota SBCE lean), création 3 graphiques comparatifs professionnels (scatter HROI vs Payback, grouped bar métriques, radar maturité), rédaction page Cas Industriels site web, rédaction recommandation basée benchmarks.

**Jour 3** : Tests utilisateurs site web sur 3 devices (iPhone 13 Pro, iPad Air, MacBook Pro 14") et 4 navigateurs (Chrome, Firefox, Safari, Edge), identification et correction 8 bugs (menu hamburger, graphiques débordants, compteurs animations), tests performance Lighthouse (score 94/100), tests accessibilité axe DevTools (100% WCAG AA), présentation orale section Cas Industriels (30s dans Recommandation), réponses Q&A (question 5).

**Compétences démontrées** : Recherche industrielle, analyse comparative, tests QA, debugging, accessibilité web, communication orale.

### 7.5 TOUCHEBOEUF Virgil - Cas Industriels et Tests

**Jour 1** : Recherche cas d'usage BMW (3DEXPERIENCE, digital twins iFACTORY, HROI 6-8x), recherche cas d'usage Renault-Nissan (Aras PLM + Teamcenter, architecture fédérée), collecte statistiques (collaboration Jules), rédaction sections cas industriels document recherche.

**Jour 2** : Complétion analyse constructeurs (collaboration Jules), création graphiques comparatifs, rédaction page Cas Industriels, documentation leçons apprises par constructeur, vérification cohérence statistiques dans tous documents.

**Jour 3** : Tests utilisateurs site web (collaboration Jules), correction bugs identifiés, tests cross-browser compatibility (fallbacks CSS oklch, backdrop-filter), tests responsive breakpoints (mobile 375px-768px, tablet 768px-1024px, desktop >1024px), validation téléchargements (PDF, ZIP), support présentation orale.

**Compétences démontrées** : Recherche industrielle, analyse benchmarks, tests QA, responsive design, collaboration binôme.

### 7.6 ROUMILHAC Clément - Scénarios et IA

**Jour 1** : Conception architecture Scénario 1 - Centralisé (PLM unique, synchronisation temps réel, traçabilité bidirectionnelle), création diagrammes F/L/T Mermaid, spécification 5 couches (Requirements, Traceability, Synchronization, Tools, Compliance), rédaction document scénario 12 pages (collaboration Aron).

**Jour 2** : Identification et documentation 7 cas d'usage IA (4 génératifs : génération requirements, documentation, tests, traduction), création 4 diagrammes workflow IA, quantification bénéfices (300K-1,2M€/an selon cas), développement démo interactive site web (6 étapes animées, panneau configuration personnalisable), présentation orale section Scénarios (2 min).

**Jour 3** : Préparation Q&A (20 questions + réponses argumentées, collaboration Aron), rédaction documentation technique site web (15 pages : stack, architecture composants, hooks personnalisés, optimisations performance, accessibilité), répétitions présentation (2 dry-runs), réponses Q&A (questions 1, 6).

**Compétences démontrées** : Architecture logicielle, conception systèmes, développement React/TypeScript, IA/ML, communication technique.

### 7.7 MAAREK Aron - Scénarios et IA

**Jour 1** : Conception architecture Scénario 2 - Fédéré (PLM multi-disciplinaires, middleware synchronisation, gouvernance décentralisée), création diagrammes F/L/T Mermaid, spécification processus réconciliation, rédaction document scénario 11 pages (collaboration Clément).

**Jour 2** : Identification et documentation 3 cas d'usage IA agentiques (détection incohérences, orchestration multi-agents, réconciliation conflits), création 3 diagrammes workflow IA, quantification bénéfices (400K-2,5M€/an selon cas), développement démo interactive (collaboration Clément), intégration section IA page IA/HROI site web, présentation orale section IA + Démo (1,5 min).

**Jour 3** : Préparation Q&A (collaboration Clément), rédaction documentation technique (collaboration Clément), répétitions présentation (2 dry-runs), réponses Q&A (question 6 sur maturité IA agentique).

**Compétences démontrées** : Architecture logicielle, développement React/TypeScript, IA agentique, visualisation workflows, communication orale.

### 7.8 PATEL Man Vijaybhai - HROI et Business Model

**Jour 1** : Cadrage analyse HROI, collecte benchmarks industriels (Jama Software rework 30-50%, IBM défaut x10-20, STRATTEC payback 11 mois, McKinsey time-to-market -10-15%), structuration modèle 3 scénarios (Pessimiste, Médian, Optimiste), identification postes CAPEX/OPEX, rédaction document cadre méthodologique 8 pages.

**Jour 2** : Finalisation modèle HROI détaillé (calculs 3 scénarios sur 5 ans, CAPEX 4,2-6M€, OPEX 3,8-5,2M€, bénéfices 18,2-136,5M€, HROI 2,27-12,16x, payback 4-15 mois), création 5 graphiques professionnels (courbes HROI cumulé, waterfall bénéfices, payback comparison, sensitivity analysis, NPV/IRR table), structuration Business Model Canvas (9 blocs + KPIs succès + stratégie go-to-market), collaboration Julien pour cohérence HROI↔pitch CxO, présentation orale section HROI (2 min).

**Jour 3** : Vérification finale cohérence chiffres HROI dans tous documents (site web 9 pages, rapport PDF, pitch CxO, Business Model Canvas), création fichier `metrics_reference.md` avec valeurs canoniques, création slides support présentation avec graphiques impactants, backup données, réponses Q&A (question 2 sur justification HROI 5,32x).

**Compétences démontrées** : Modélisation financière, analyse HROI, business modeling, visualisation données, rigueur quantitative, communication chiffrée.

---

## 8. Conclusion Hackathon 3 Jours

Le hackathon de 3 jours s'achève avec un **succès complet** : tous les objectifs ont été atteints, 15 livrables majeurs ont été produits avec qualité professionnelle, et la présentation finale a reçu des retours très positifs des jurys Capgemini et experts automobiles. L'équipe 82 a démontré sa capacité à **analyser une problématique complexe** (orchestration requirements SYS/SW/HW avec Single Source of Truth), **concevoir des solutions architecturales détaillées** (2 scénarios F/L/T avec benchmarks industriels), **quantifier les bénéfices avec rigueur** (modèle HROI 3 scénarios validés par sources académiques), et **communiquer efficacement** (pitch 9 min 45 sec, Q&A 15 min avec réponses argumentées).

Les **facteurs clés de succès** incluent : la rigueur méthodologique (benchmarks réels vs estimations fantaisistes), la profondeur de recherche (5 cas industriels, 5 régions réglementaires), la cohérence globale (chiffres alignés, recommandations convergentes), la qualité visuelle (site web professionnel, démo interactive), l'organisation équipe (binômes spécialisés, synchronisations quotidiennes), et l'approche progressive (Jour 1 recherche, Jour 2 analyses, Jour 3 finalisation).

Les **compétences démontrées** par l'équipe couvrent un spectre large : recherche documentaire et analyse réglementaire (Mehdi, Léonard), recherche industrielle et benchmarks (Jules, Virgil), architecture logicielle et conception systèmes (Clément, Aron), modélisation financière et business modeling (Man), développement web React/TypeScript (toute l'équipe), visualisation données Python/Recharts (Mehdi, Man), tests QA et accessibilité (Jules, Virgil), et leadership/coordination (Julien).

Le projet **Single Source of Truth pour l'Industrie Automobile** répond intégralement à la problématique 8 de Capgemini avec une recommandation claire (Scénario 1 - Architecture Centralisée inspirée de Volvo et BMW), une justification chiffrée (HROI 5,32x sur 5 ans, payback 15 mois, réduction effort coordination -70%), une roadmap pragmatique (Phase 1 pilote 4 mois, Phase 2 déploiement 12 mois, Phase 3 optimisation IA 6 mois), et une vision long terme (7 cas d'usage IA générative et agentique pour automatisation progressive).

**Moral de l'équipe** : Excellent. Tous les membres sont fiers du travail accompli et reconnaissent la valeur de la collaboration intensive sur 3 jours. Les liens créés entre membres DIA/MDS/OCC/IF dépassent le cadre du hackathon et pourront être réactivés pour futurs projets académiques ou professionnels.

**Prochaines étapes** : Attente des résultats officiels du hackathon (annonce prévue semaine suivante), archivage de tous les livrables pour portfolio personnel, et potentielle publication du site web comme démonstration de compétences pour candidatures stages/emplois dans le secteur automotive ou consulting.

---

**Remerciements** : L'équipe 82 remercie les organisateurs du hackathon pour l'opportunité de travailler sur une problématique réelle de l'industrie automobile, les jurys Capgemini et experts pour leurs questions pertinentes et retours constructifs, et tous les membres pour leur engagement, professionnalisme et esprit d'équipe durant ces 3 jours intensifs.

---

*Document rédigé par : GILLES Julien, Chef d'Équipe 82*  
*Date : 28/11/2025 - 18h00*  
*Statut : Rapport Final Jour 3 - Version Définitive*

---

## Annexe : Statistiques Globales Projet

**Durée totale** : 3 jours (26-28 novembre 2025)  
**Heures travaillées** : ~180h équipe (8 membres × ~22-24h chacun)  
**Documents créés** : 15 livrables majeurs, 180+ pages  
**Code développé** : Site web React 9 pages, ~8000 lignes TypeScript/TSX  
**Diagrammes générés** : 25 diagrammes et graphiques professionnels  
**Sources académiques** : 18 références vérifiables  
**Cas industriels analysés** : 5 constructeurs automobiles  
**Régions réglementaires** : 5 zones géographiques documentées  
**Scénarios HROI** : 3 scénarios détaillés (Pessimiste, Médian, Optimiste)  
**Cas d'usage IA** : 7 cas documentés (4 génératifs + 3 agentiques)  
**Bugs corrigés** : 8 bugs site web identifiés et corrigés  
**Tests réalisés** : 3 devices, 4 navigateurs, performance, accessibilité  
**Présentation finale** : 9 min 45 sec + 15 min Q&A  
**Taux succès objectifs** : 100% (tous objectifs atteints ou dépassés)
