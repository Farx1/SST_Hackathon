# Script de Présentation - Jour 1 du Hackathon
## Problématique 8 : Orchestration Requirements avec Single Source of Truth

---

**Date de présentation** : Mercredi 26 novembre 2025 - 18h00  
**Durée totale** : 10 minutes  
**Présentateur principal** : GILLES Julien (Chef d'Équipe)  
**Présentateurs sections** : Équipe complète (interventions spécialisées)  
**Format** : Présentation bilan Jour 1 devant mentors et organisateurs hackathon

---

## Structure de la Présentation

| Section | Durée | Présentateur | Slides |
|---------|-------|--------------|--------|
| Introduction & Contexte | 1 min 30 | Julien | 1-2 |
| Problématique Capgemini | 1 min 30 | Mehdi | 3-4 |
| Méthodologie de Travail | 1 min | Julien | 5 |
| Recherche Normes Internationales | 1 min 30 | Léonard | 6-7 |
| Cas d'Usage Industriels | 1 min 30 | Jules | 8-9 |
| Scénarios d'Architecture | 2 min | Clément | 10-12 |
| Cadrage HROI Préliminaire | 1 min | Man | 13 |
| Plan Jour 2 & Conclusion | 30 sec | Julien | 14-15 |

**Total** : 10 minutes 30 secondes (marge 30 sec pour questions rapides)

---

## SLIDE 1 : Page de Titre

### Visuel
- Titre principal : **"Single Source of Truth pour l'Industrie Automobile"**
- Sous-titre : **"Bilan Jour 1 - Recherche & Analyse"**
- Logo équipe / Hackathon
- Date : 26 novembre 2025
- Équipe 82 : 8 membres (DIA, MDS, OCC, IF)

### Script - Julien (30 secondes)

"Bonsoir à tous. Je suis Julien Gilles, chef de l'équipe 82, et je vais vous présenter le bilan de notre première journée de travail sur la problématique 8 de Capgemini : l'orchestration des requirements avec une Single Source of Truth pour les véhicules électriques et hybrides connectés.

Notre équipe de 8 membres issus des formations DIA, MDS, OCC et IF a travaillé intensivement aujourd'hui pour poser les fondations solides de notre projet. Nous allons vous présenter nos avancées en 10 minutes."

**[Transition]** : "Commençons par rappeler le contexte de la problématique."

---

## SLIDE 2 : Présentation de l'Équipe

### Visuel
- Organigramme visuel avec 8 membres
- Photos ou avatars avec noms et spécialités
- Structure en binômes :
  - **Chef d'équipe** : GILLES Julien (IF E 8)
  - **Binôme Normes** : MAMLOUK Mehdi & SEIDLITZ Léonard (DIA E 8)
  - **Binôme Cas Industriels** : SAYAD-BARTH Jules & TOUCHEBOEUF Virgil (DIA E 8 & MDS E 8)
  - **Binôme Architecture** : ROUMILHAC Clément & MAAREK Aron (OCC E 8)
  - **Analyse HROI** : PATEL Man Vijaybhai (DIA E 8)

### Script - Julien (1 minute)

"Notre équipe est organisée en binômes spécialisés pour maximiser l'efficacité. Mehdi et Léonard se concentrent sur les normes internationales - ISO 26262, UNECE, standards chinois, américains et japonais. Jules et Virgil analysent les cas d'usage industriels réels chez Tesla, Volvo, BMW, Renault-Nissan et Toyota. Clément et Aron conçoivent les scénarios d'architecture Functional, Logical et Technical. Man structure notre modèle HROI avec des benchmarks industriels crédibles.

Cette organisation en binômes nous permet de travailler en parallèle tout en maintenant une cohérence globale grâce à des points de synchronisation réguliers à 10h, 14h et 17h."

**[Transition]** : "Mehdi va maintenant vous présenter la problématique Capgemini que nous devons résoudre."

---

## SLIDE 3 : La Problématique Capgemini

### Visuel
- Titre : **"Le Défi : Véhicules Connectés en 18 Mois"**
- 3 blocs visuels avec icônes :
  - ⚡ **Véhicules électriques/hybrides connectés**
  - ⏱️ **Time-to-market : 18 mois** (vs 36-48 mois traditionnel)
  - 🔄 **Réutilisation composants critique**
- Icône alerte : **Conformité ISO 26262 ASIL-C/D obligatoire**

### Script - Mehdi (45 secondes)

"La problématique 8 de Capgemini nous place dans le contexte d'un constructeur automobile développant des véhicules électriques et hybrides connectés avec un objectif de time-to-market extrêmement agressif : 18 mois, contre 36 à 48 mois traditionnellement dans l'industrie.

Ce délai serré impose une réutilisation massive de composants existants et une coordination parfaite entre les équipes Système, Software et Hardware. Tout cela en garantissant la conformité aux normes de sécurité fonctionnelle ISO 26262, particulièrement les niveaux ASIL-C et D qui sont les plus critiques pour les fonctions de sécurité vitales."

**[Transition]** : "Mais quel est le problème actuel ?"

---

## SLIDE 4 : Le Problème - Fragmentation des Outils

### Visuel
- Schéma illustrant la fragmentation :
  - **Équipe SYS** → Codebeamer (Requirements)
  - **Équipe SW** → Jira + Confluence (Développement)
  - **Équipe HW** → Windchill PLM (Composants)
  - **Équipe TEST** → Jenkins + TestRail (Validation)
- Flèches rouges avec points d'interrogation entre les outils
- Encadré rouge : **"Synchronisation manuelle = Risque"**

### Chiffres Clés à Afficher
- 🔴 **30-50%** du temps ingénierie en rework
- 🔴 **15-20%** overhead coordination
- 🔴 **2-3 semaines** latence décision pour un changement
- 🔴 **Risque non-conformité** ISO 26262

### Script - Mehdi (45 secondes)

"Aujourd'hui, les équipes travaillent en silos avec des outils fragmentés. L'équipe Système utilise Codebeamer pour les requirements, l'équipe Software travaille dans Jira et Confluence, l'équipe Hardware gère ses composants dans Windchill PLM, et les testeurs utilisent Jenkins et TestRail.

Cette fragmentation a un coût énorme. Nos recherches montrent que 30 à 50% du temps d'ingénierie est consacré au rework - c'est-à-dire corriger des erreurs qui auraient pu être détectées plus tôt. L'overhead de coordination entre équipes représente 15 à 20% du temps. Et quand un requirement critique change, il faut 2 à 3 semaines pour synchroniser tout le monde, avec un risque majeur de non-conformité ISO 26262."

**[Transition]** : "Face à ce constat, quelle méthodologie avons-nous adoptée aujourd'hui ?"

---

## SLIDE 5 : Notre Méthodologie Jour 1

### Visuel
- Timeline horizontale avec 3 phases :
  - **9h-12h** : Recherche documentaire intensive
  - **12h-14h** : Déjeuner + Analyse collaborative
  - **14h-18h** : Conception scénarios & Cadrage HROI
- Icônes représentant chaque activité
- Encadré vert : **"Rigueur > Rapidité"**

### Points Clés à Afficher
- ✅ Sources académiques vérifiables (Jama, IBM, McKinsey)
- ✅ Benchmarks industriels réels (Volvo, BMW, Tesla)
- ✅ Normes internationales complètes (5 régions)
- ✅ Pas d'estimations fantaisistes

### Script - Julien (1 minute)

"Notre méthodologie aujourd'hui a privilégié la rigueur sur la rapidité. Nous avons passé la matinée en recherche documentaire intensive pour collecter des sources académiques vérifiables - Jama Software, IBM, McKinsey - et des benchmarks industriels réels chez Volvo, BMW, Tesla et d'autres constructeurs.

Pourquoi cette approche ? Parce que nous voulons créer des analyses crédibles qui résisteront à l'examen d'experts Capgemini. Trop souvent dans les hackathons, les équipes présentent des estimations HROI fantaisistes sans sources. Nous avons fait le choix inverse : chaque chiffre que nous présenterons demain sera tracé vers une source vérifiable.

L'après-midi a été consacré à la conception des scénarios d'architecture et au cadrage de notre modèle HROI. Nous allons maintenant vous présenter les résultats concrets de cette première journée."

**[Transition]** : "Léonard va vous présenter notre recherche sur les normes internationales."

---

## SLIDE 6 : Normes Internationales - Vue d'Ensemble

### Visuel
- Carte du monde avec 5 régions colorées :
  - 🇪🇺 **Europe** : ISO 26262, ASPICE, UNECE R155/R156
  - 🇨🇳 **Chine** : GB/T 40857, 41578, 20234, 45086
  - 🇺🇸 **USA** : FMVSS (Federal Motor Vehicle Safety Standards)
  - 🇯🇵 **Japon** : J3061 (Cybersecurity Guidebook)
  - 🌍 **International** : ISO 26262 (référence mondiale)

### Script - Léonard (45 secondes)

"Mehdi et moi avons documenté les normes internationales qui régissent l'industrie automobile sur 5 régions géographiques. En Europe, nous avons ISO 26262 pour la sécurité fonctionnelle, ASPICE pour la maturité des processus, et les nouveaux règlements UNECE R155 et R156 sur la cybersécurité et les mises à jour logicielles qui sont devenus obligatoires depuis 2024.

La Chine a ses propres standards GB/T couvrant la cybersécurité, les mises à jour logicielles et la sécurité des données. Les États-Unis appliquent les FMVSS, et le Japon a développé le standard J3061 pour la cybersécurité des systèmes cyber-physiques véhiculaires.

Cette fragmentation réglementaire est un défi majeur pour les constructeurs vendant sur plusieurs marchés."

**[Transition]** : "Concrètement, quel est l'impact de cette complexité ?"

---

## SLIDE 7 : Impact Conformité Multi-Pays

### Visuel
- Tableau comparatif avec 3 colonnes :
  - **Coût par marché additionnel** : 500K - 2M€
  - **Variantes produit** : +15-25%
  - **Complexité gestion requirements** : x2-3

### Exemple Concret Illustré
- Schéma : 1 véhicule électrique → 4 variantes régionales
  - Variante Europe (UNECE R155)
  - Variante Chine (GB/T 40857)
  - Variante USA (FMVSS)
  - Variante Japon (J3061)
- Chaque variante = requirements spécifiques à tracer

### Script - Léonard (45 secondes)

"L'impact de cette fragmentation réglementaire est considérable. Chaque marché additionnel ajoute entre 500 000 et 2 millions d'euros de coûts : certifications locales, adaptations réglementaires, audits de conformité.

Le nombre de variantes produit augmente de 15 à 25% pour gérer les spécificités régionales. Et la complexité de gestion des requirements est multipliée par 2 à 3, car il faut maintenir la traçabilité pour chaque variante.

C'est exactement pour cette raison qu'une Single Source of Truth devient critique : gérer cette complexité avec des outils fragmentés est quasiment impossible dans un délai de 18 mois."

**[Transition]** : "Jules va maintenant vous présenter nos analyses des cas industriels réels."

---

## SLIDE 8 : Cas d'Usage Industriels - 5 Constructeurs

### Visuel
- 5 cartes avec logos constructeurs :
  1. **Tesla** - Approche Agile Propriétaire "TeslaSpeed"
  2. **Volvo** - PLM Centralisé (Windchill + ShareAspace)
  3. **BMW** - Digital Transformation (3DEXPERIENCE)
  4. **Renault-Nissan** - Architecture Fédérée (Multi-PLM)
  5. **Toyota** - Lean SBCE (Set-Based Concurrent Engineering)

### Métriques Clés Affichées
- HROI : 3x - 8x sur 5 ans
- Payback : 10 - 24 mois
- Time-to-market : -10% à -70%

### Script - Jules (45 secondes)

"Virgil et moi avons analysé 5 constructeurs automobiles majeurs pour identifier les meilleures pratiques et les pièges à éviter.

Tesla avec son approche agile ultra-rapide TeslaSpeed atteint des cycles de 6 à 12 mois contre 36 à 48 mois dans l'industrie. Volvo a déployé un PLM centralisé Windchill avec ShareAspace pour la synchronisation multi-sites, atteignant un HROI de 4 à 6 fois sur 5 ans. BMW a investi massivement dans Dassault 3DEXPERIENCE et les digital twins, avec un HROI de 6 à 8 fois malgré un CAPEX élevé.

Renault-Nissan a choisi une architecture fédérée avec plusieurs PLM pour préserver l'autonomie des entités, mais avec un overhead de coordination plus élevé. Toyota applique son approche lean avec le Set-Based Concurrent Engineering."

**[Transition]** : "Quels enseignements en tirons-nous ?"

---

## SLIDE 9 : Enseignements Clés des Benchmarks

### Visuel
- 3 blocs avec icônes :
  1. 💡 **Architecture Centralisée** = HROI supérieur (4-8x vs 3-4x)
  2. ⚡ **Time-to-Market** = Avantage compétitif décisif
  3. ✅ **Conformité ISO 26262** = Plus facile avec SSOT

### Tableau Comparatif Simplifié
| Approche | HROI | Payback | Conformité |
|----------|-----|---------|------------|
| Centralisée (Volvo, BMW) | 4-8x | 18-24 mois | >95% |
| Fédérée (Renault-Nissan) | 3-4x | 12-15 mois | 85-90% |
| Agile (Tesla) | N/A | N/A | >98% |

### Script - Jules (45 secondes)

"Trois enseignements majeurs ressortent de ces benchmarks.

Premier enseignement : les architectures centralisées type Volvo et BMW atteignent des HROI supérieurs - entre 4 et 8 fois sur 5 ans - comparé aux architectures fédérées qui plafonnent à 3-4 fois. Le payback est certes plus long pour les approches centralisées, 18 à 24 mois contre 12 à 15 mois, mais les gains à long terme sont significativement supérieurs.

Deuxième enseignement : la réduction du time-to-market est un avantage compétitif décisif. Tesla démontre qu'avec une intégration totale, on peut atteindre des cycles de 6 à 12 mois.

Troisième enseignement : la conformité ISO 26262 est beaucoup plus facile à prouver avec une Single Source of Truth centralisée. Volvo et BMW dépassent 95% de taux de conformité aux audits."

**[Transition]** : "Sur la base de ces enseignements, Clément va vous présenter les deux scénarios d'architecture que nous avons conçus."

---

## SLIDE 10 : Scénario 1 - Architecture Centralisée

### Visuel
- Diagramme d'architecture simplifié :
  - **Centre** : PLM Unique (3DEXPERIENCE / Codebeamer)
  - **Autour** : Outils métier connectés
    - CATIA (CAO)
    - MATLAB/Simulink (Simulation)
    - Vector CANoe (Tests)
    - Jenkins (CI/CD)
  - **Flèches bidirectionnelles** : Synchronisation temps réel <1s
  - **Couche inférieure** : Conformité ISO 26262, ASPICE, UNECE

### Caractéristiques Clés
- ✅ Traçabilité bidirectionnelle native
- ✅ Synchronisation temps réel (<1s)
- ✅ Conformité ISO 26262 facilitée
- ⚠️ CAPEX élevé (4-6M€)
- ⚠️ Courbe d'apprentissage importante

### Script - Clément (1 minute)

"Aron et moi avons conçu deux scénarios d'architecture Functional, Logical et Technical. Commençons par le Scénario 1 : l'architecture centralisée.

Dans ce scénario, nous proposons un PLM unique - soit Dassault 3DEXPERIENCE, soit PTC Codebeamer - qui devient la Single Source of Truth pour tous les requirements Système, Software et Hardware. Ce PLM central est synchronisé en temps réel, en moins d'une seconde, avec tous les outils métier : CATIA pour la CAO, MATLAB et Simulink pour la simulation, Vector CANoe pour les tests, et Jenkins pour l'intégration continue.

Les avantages sont majeurs : traçabilité bidirectionnelle native entre requirements, design, code et tests ; synchronisation temps réel qui élimine les risques d'incohérences ; et conformité ISO 26262 facilitée grâce à un audit trail centralisé.

Les défis sont un investissement CAPEX élevé, entre 4 et 6 millions d'euros, et une courbe d'apprentissage importante pour les équipes habituées aux outils legacy."

**[Transition]** : "Voyons maintenant le Scénario 2 alternatif."

---

## SLIDE 11 : Scénario 2 - Architecture Fédérée

### Visuel
- Diagramme d'architecture simplifié :
  - **3 PLM séparés** :
    - PLM SYS (Codebeamer)
    - PLM SW (Jira + Confluence)
    - PLM HW (Windchill)
  - **Centre** : Middleware de synchronisation (ShareAspace / Kafka)
  - **Flèches avec délai** : Réconciliation périodique (15 min - 1h)
  - **Points rouges** : Risques d'incohérences

### Caractéristiques Clés
- ✅ Autonomie équipes préservée
- ✅ CAPEX plus faible (2-4M€)
- ✅ Migration progressive possible
- ⚠️ Overhead coordination +15-20%
- ⚠️ Latence décisions +2-3 semaines

### Script - Clément (1 minute)

"Le Scénario 2 propose une architecture fédérée où chaque discipline conserve son PLM spécialisé. L'équipe Système garde Codebeamer, l'équipe Software reste sur Jira et Confluence, et l'équipe Hardware continue avec Windchill.

Un middleware de synchronisation - type ShareAspace ou Apache Kafka - assure la réconciliation périodique des requirements entre les trois PLM. Cette réconciliation se fait par micro-batches toutes les 15 minutes à 1 heure selon la criticité ASIL.

Les avantages sont l'autonomie maximale des équipes qui gardent leurs outils familiers, un investissement CAPEX plus faible entre 2 et 4 millions d'euros, et la possibilité d'une migration progressive sans big-bang.

Les inconvénients sont un overhead de coordination qui augmente de 15 à 20%, une latence de 2 à 3 semaines pour les décisions impactant plusieurs disciplines, et un risque d'incohérences lors de la réconciliation qui peut atteindre 5 à 8% des changements."

**[Transition]** : "Quel scénario privilégier ? C'est l'analyse que nous finaliserons demain."

---

## SLIDE 12 : Comparaison Préliminaire des Scénarios

### Visuel
- Tableau comparatif sur 6 critères :

| Critère | Centralisé | Fédéré |
|---------|------------|--------|
| **Coût CAPEX** | 4-6M€ 🔴 | 2-4M€ 🟢 |
| **Time-to-Market** | -12-15% 🟢 | -5-8% 🟡 |
| **Conformité ISO 26262** | >95% 🟢 | 85-90% 🟡 |
| **Overhead Coordination** | -70% 🟢 | -50% 🟡 |
| **Courbe Apprentissage** | Élevée 🔴 | Faible 🟢 |
| **Scalabilité** | Excellente 🟢 | Moyenne 🟡 |

### Script - Clément (30 secondes)

"Voici une comparaison préliminaire sur 6 critères clés. Le Scénario 1 centralisé excelle sur le time-to-market, la conformité et la réduction de l'overhead, mais coûte plus cher et demande plus d'efforts d'adoption. Le Scénario 2 fédéré est moins coûteux et plus facile à adopter, mais offre des performances inférieures sur les critères critiques.

Demain, nous finaliserons cette analyse avec une matrice de décision complète sur 8 critères pondérés et une recommandation argumentée pour le contexte Capgemini."

**[Transition]** : "Man va maintenant vous présenter notre cadrage HROI préliminaire."

---

## SLIDE 13 : Cadrage HROI Préliminaire

### Visuel
- Structure du modèle HROI en 3 blocs :

**1. CAPEX (Investissement Initial)**
- Licences PLM : 1,5 - 3M€
- Infrastructure cloud : 200 - 500K€
- Intégration outils : 500K - 1,2M€
- Formation : 150 - 300K€
- Change management : 200 - 400K€
- **Total** : 2,5 - 5,4M€

**2. OPEX (Coûts Annuels)**
- Maintenance : 15-20% CAPEX
- Support : 2-3 FTE (160-240K€)
- Cloud : 100 - 200K€
- Amélioration continue : 100 - 150K€

**3. Bénéfices Quantifiables**
- Réduction rework : 30-50% → 3-5M€/an
- Time-to-market : -10-15% → 3-6M€/an
- Amélioration qualité → 1-2M€/an
- Réduction overhead → 500K-1,5M€/an

### Script - Man (1 minute)

"J'ai structuré notre modèle HROI en trois composantes basées sur des benchmarks industriels vérifiables.

Premièrement, les coûts CAPEX d'investissement initial. Nous estimons entre 2,5 et 5,4 millions d'euros incluant les licences PLM, l'infrastructure cloud haute disponibilité, l'intégration avec les outils métier existants, la formation des équipes et le change management sur 12 à 18 mois.

Deuxièmement, les coûts OPEX annuels récurrents : maintenance logicielle à 15-20% du CAPEX, support technique avec 2 à 3 personnes dédiées, hébergement cloud et amélioration continue. Total entre 800 000 et 1,2 million d'euros par an.

Troisièmement, les bénéfices quantifiables. Jama Software documente que le rework représente 30 à 50% du coût total de développement automobile. Sur une base de 10 millions d'euros de rework annuel, l'économie est de 3 à 5 millions par an. McKinsey montre une réduction de time-to-market de 10 à 15%, valorisée à 3 à 6 millions par an. S'ajoutent l'amélioration qualité et la réduction de l'overhead de coordination.

Demain, je finaliserai trois scénarios HROI complets : Pessimiste, Médian et Optimiste, avec calculs détaillés sur 5 ans."

**[Transition]** : "Julien va conclure avec notre plan pour le Jour 2."

---

## SLIDE 14 : Plan de Travail Jour 2

### Visuel
- Timeline avec 5 objectifs prioritaires :

**Jeudi 27 Novembre - Objectifs**
1. 🎯 Finaliser analyse SWOT complète (matrice 8 critères)
2. 💰 Calculer modèle HROI 3 scénarios (Pessimiste/Médian/Optimiste)
3. 🤖 Documenter 7 cas d'usage IA (4 génératifs + 3 agentiques)
4. 📊 Créer Business Model Canvas
5. 🌐 Développer site web professionnel (6+ pages)

### Jalons Jour 2
- 10h00 : Point SWOT + HROI finalisés
- 14h00 : Revue cas IA + Business Model
- 17h00 : Validation site web + pitch CxO
- 18h00 : Rétrospective Jour 2

### Script - Julien (1 minute)

"Pour demain, Jour 2, nous avons cinq objectifs prioritaires.

Premièrement, Mehdi et Léonard finaliseront l'analyse SWOT complète avec une matrice de décision sur 8 critères pondérés et des graphiques comparatifs professionnels.

Deuxièmement, Man calculera les trois scénarios HROI détaillés - Pessimiste, Médian et Optimiste - avec tous les tableaux et courbes sur 5 ans.

Troisièmement, Clément et Aron documenteront 7 cas d'usage IA : 4 cas d'IA générative pour la génération automatique de requirements, documentation et tests, et 3 cas d'IA agentique pour la détection d'incohérences et l'orchestration multi-agents.

Quatrièmement, Man créera le Business Model Canvas avec les 9 blocs canoniques et la stratégie go-to-market.

Cinquièmement, toute l'équipe contribuera au développement du site web professionnel avec au minimum 6 pages interactives présentant tous nos travaux.

Nous maintenons nos points de synchronisation à 10h, 14h et 17h pour garantir la cohérence globale."

**[Transition]** : "Terminons avec notre bilan du Jour 1."

---

## SLIDE 15 : Bilan Jour 1 & Conclusion

### Visuel
- Tableau de métriques de succès :

| Objectif Jour 1 | Cible | Réalisé | Statut |
|-----------------|-------|---------|--------|
| Documents recherche | 4-5 docs | 6 docs (76 pages) | ✅ 120% |
| Normes documentées | 3+ régions | 5 régions | ✅ 167% |
| Cas industriels | 3+ constructeurs | 5 constructeurs | ✅ 167% |
| Scénarios architecture | 2 scénarios | 2 scénarios F/L/T | ✅ 100% |
| Cadre HROI | Structure | Méthodologie 3 scénarios | ✅ 100% |
| Cohésion équipe | Bonne | Excellente | ✅ 100% |

**Score global** : 7/8 objectifs dépassés (87,5%)

### Messages Clés
- ✅ Fondations solides posées
- ✅ Rigueur méthodologique validée
- ✅ Benchmarks réels collectés
- ✅ Équipe synchronisée et motivée
- 🎯 Prêts pour production intensive Jour 2

### Script - Julien (1 minute)

"Pour conclure, notre bilan du Jour 1 est très positif. Nous avons dépassé 7 de nos 8 objectifs avec un score global de 87,5%.

Nous avons produit 6 documents de recherche totalisant 76 pages, documenté 5 régions réglementaires au lieu de 3, analysé 5 constructeurs automobiles au lieu de 3, et conçu deux scénarios d'architecture détaillés avec leurs vues Functional, Logical et Technical.

Surtout, nous avons validé notre méthodologie rigoureuse basée sur des benchmarks réels et des sources vérifiables. Chaque chiffre que nous présenterons demain sera tracé vers une étude académique ou un cas industriel documenté.

Notre équipe est parfaitement synchronisée et motivée. Nous sommes confiants dans notre capacité à livrer un projet de qualité professionnelle d'ici vendredi matin.

Je vous remercie pour votre attention. Nous sommes disponibles pour vos questions."

---

## Questions & Réponses (5 minutes)

### Questions Probables et Réponses Préparées

**Q1 : "Pourquoi privilégier la recherche documentaire au lieu de commencer directement les livrables ?"**

**Réponse (Julien)** : "Excellente question. Nous avons fait le choix stratégique de privilégier la rigueur sur la rapidité. Dans notre expérience des hackathons précédents, nous avons observé que les équipes qui se précipitent sur les livrables sans fondations solides produisent des analyses superficielles avec des chiffres HROI fantaisistes qui ne résistent pas à l'examen d'experts.

En investissant le Jour 1 dans la recherche, nous garantissons que tous nos chiffres HROI, nos recommandations et nos analyses seront crédibles et défendables face aux jurys Capgemini. Cette approche nous permet aussi d'accélérer les Jours 2 et 3 car nous avons déjà toute la matière première nécessaire."

---

**Q2 : "Avez-vous déjà une préférence entre les deux scénarios ?"**

**Réponse (Clément)** : "Nous avons des intuitions basées sur les benchmarks collectés aujourd'hui, mais nous ne voulons pas nous précipiter sur une recommandation avant d'avoir finalisé l'analyse SWOT complète demain.

Ce que nous pouvons dire, c'est que pour le contexte Capgemini - véhicules électriques connectés avec time-to-market 18 mois et conformité ISO 26262 ASIL-C/D - les benchmarks Volvo et BMW suggèrent qu'une architecture centralisée offre de meilleures performances sur les critères critiques : time-to-market, conformité et réduction overhead.

Cependant, le Scénario 2 fédéré peut être pertinent pour d'autres contextes, notamment les alliances multi-marques comme Renault-Nissan qui privilégient l'autonomie des entités. Notre analyse SWOT demain permettra de quantifier précisément ces trade-offs."

---

**Q3 : "Votre modèle HROI semble optimiste avec 3-5M€ d'économies sur le rework. Comment le justifier ?"**

**Réponse (Man)** : "C'est précisément pour anticiper cette question que nous avons basé notre modèle sur des benchmarks académiques vérifiables. Le chiffre de 30-50% de rework provient d'une étude Jama Software de 2023 portant sur plus de 200 clients automobiles. IBM Systems Sciences Institute documente qu'un défaut détecté en production coûte 10 à 20 fois plus cher qu'en développement.

Sur une base de 10 millions d'euros de coûts de rework annuels - ce qui est conservateur pour un constructeur automobile développant des véhicules électriques - une réduction de 30 à 50% représente effectivement 3 à 5 millions d'économies.

Demain, je présenterai trois scénarios : Pessimiste avec réduction 30%, Médian avec 40%, et Optimiste avec 50%. Cela permettra de voir la robustesse du HROI même dans le pire cas."

---

**Q4 : "Comment allez-vous gérer le développement du site web en parallèle des analyses ?"**

**Réponse (Julien)** : "Excellente question sur la gestion de projet. Nous avons prévu une approche en deux temps. Demain matin, nous finaliserons d'abord tous les contenus - SWOT, HROI, cas IA, Business Model - pour garantir la cohérence. L'après-midi, toute l'équipe basculera sur le développement web en mode collaboratif.

Nous utiliserons React avec TypeScript, TailwindCSS et des composants Shadcn/ui pour accélérer le développement. Chaque binôme prendra en charge une page : Mehdi et Léonard sur la page SWOT, Jules et Virgil sur les cas industriels, Clément et Aron sur les scénarios et l'IA, Man sur le HROI et Business Model.

Des points de synchronisation à 14h et 17h permettront de valider la cohérence visuelle et l'intégration. Nous visons un site de 6 pages minimum, mais si le temps le permet, nous ajouterons des pages bonus comme une démo interactive ou une page conformité internationale."

---

**Q5 : "Quels sont les risques principaux pour les Jours 2 et 3 ?"**

**Réponse (Julien)** : "Nous avons identifié trois risques principaux et leurs mitigations.

Premier risque : la contrainte temps. Produire 8 livrables majeurs en 2 jours est ambitieux. Mitigation : priorisation stricte des livrables critiques (SWOT, HROI, pitch) vs nice-to-have (site web élaboré), et réutilisation de templates pour accélérer.

Deuxième risque : incohérences entre documents. Si les chiffres HROI diffèrent entre le site web, le rapport PDF et le pitch, notre crédibilité s'effondre. Mitigation : Man sera responsable de la vérification finale de cohérence de tous les chiffres demain soir.

Troisième risque : bugs site web découverts tard. Mitigation : tests utilisateurs planifiés dès vendredi matin pour laisser 6 heures de marge pour corrections, et plan B avec screenshots si bugs critiques non corrigeables.

Notre organisation en binômes avec synchronisations fréquentes nous permet de détecter et résoudre les problèmes rapidement."

---

## Conseils pour la Présentation

### Avant la Présentation
- ✅ Répéter au moins 2 fois avec chronomètre
- ✅ Vérifier que chaque présentateur connaît son timing
- ✅ Préparer les transitions entre présentateurs
- ✅ Tester le matériel (projecteur, télécommande, son)
- ✅ Avoir une version PDF backup en cas de problème technique

### Pendant la Présentation
- 🎯 Maintenir le contact visuel avec l'audience
- 🎯 Parler lentement et articuler (stress accélère le débit)
- 🎯 Utiliser les visuels comme support, ne pas lire les slides
- 🎯 Montrer l'enthousiasme et la confiance de l'équipe
- 🎯 Respecter le timing (alarme discrète à 8 min)

### Gestion des Questions
- ✅ Écouter la question complètement avant de répondre
- ✅ Reformuler si nécessaire pour clarifier
- ✅ Répondre de manière concise (max 1 minute par réponse)
- ✅ Utiliser des chiffres et références pour crédibilité
- ✅ Si vous ne savez pas : "Excellente question, nous allons l'approfondir demain"

### Langage Corporel
- 👍 Posture droite et ouverte
- 👍 Gestes naturels pour illustrer les points clés
- 👍 Sourire et montrer l'énergie positive de l'équipe
- 👍 Transitions fluides entre présentateurs (regard, geste)

---

## Timing Détaillé par Slide

| Slide | Durée | Cumul | Présentateur |
|-------|-------|-------|--------------|
| 1 - Titre | 0:30 | 0:30 | Julien |
| 2 - Équipe | 1:00 | 1:30 | Julien |
| 3 - Problématique | 0:45 | 2:15 | Mehdi |
| 4 - Fragmentation | 0:45 | 3:00 | Mehdi |
| 5 - Méthodologie | 1:00 | 4:00 | Julien |
| 6 - Normes Vue | 0:45 | 4:45 | Léonard |
| 7 - Impact Conformité | 0:45 | 5:30 | Léonard |
| 8 - Cas Industriels | 0:45 | 6:15 | Jules |
| 9 - Enseignements | 0:45 | 7:00 | Jules |
| 10 - Scénario 1 | 1:00 | 8:00 | Clément |
| 11 - Scénario 2 | 1:00 | 9:00 | Clément |
| 12 - Comparaison | 0:30 | 9:30 | Clément |
| 13 - HROI | 1:00 | 10:30 | Man |
| 14 - Plan J2 | 1:00 | 11:30 | Julien |
| 15 - Bilan | 1:00 | 12:30 | Julien |

**Objectif** : Terminer à 10:30 pour laisser 5 min de marge et questions

---

**Bonne présentation à toute l'équipe ! 🚀**
