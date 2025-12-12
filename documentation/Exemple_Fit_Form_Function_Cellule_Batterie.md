# Exemple Concret Fit-Form-Function : Cellule de Batterie Li-ion 21700

**Méthodologie d'Analyse Complète pour Single Source of Truth Automobile**

**Équipe 82 - Hackathon Capgemini Engineering**

**Date** : 27 novembre 2025

---

## Table des Matières

1. [Introduction à la Méthodologie Fit-Form-Function](#introduction-à-la-méthodologie-fit-form-function)
2. [Présentation de la Pièce : Cellule Li-ion 21700](#présentation-de-la-pièce--cellule-li-ion-21700)
3. [Dimension FIT : Interfaces et Assemblage](#dimension-fit--interfaces-et-assemblage)
4. [Dimension FORM : Géométrie et Matériaux](#dimension-form--géométrie-et-matériaux)
5. [Dimension FUNCTION : Exigences et Performances](#dimension-function--exigences-et-performances)
6. [Normes et Réglementations Applicables](#normes-et-réglementations-applicables)
7. [Analyse d'Impact et Traçabilité](#analyse-dimpact-et-traçabilité)
8. [Intégration dans le SST](#intégration-dans-le-sst)

---

## Introduction à la Méthodologie Fit-Form-Function

La méthodologie **Fit-Form-Function (F³)** est une approche structurée d'analyse des composants industriels qui décompose chaque pièce selon trois dimensions complémentaires. Cette méthodologie, largement utilisée dans l'industrie automobile et aérospatiale, permet de garantir une traçabilité exhaustive depuis les exigences fonctionnelles jusqu'aux contraintes de fabrication et d'assemblage.

### Les Trois Dimensions de F³

La dimension **FIT (Ajustement)** décrit **comment la pièce s'interface avec son environnement**. Elle couvre les dimensions géométriques externes (longueur, diamètre, tolérances), les interfaces mécaniques (connecteurs, fixations, joints), les interfaces électriques (contacts, polarité, résistance de contact) et les interfaces thermiques (dissipation de chaleur, isolation). Le FIT garantit que la pièce peut être assemblée correctement dans le système et qu'elle interagit de manière fiable avec les composants adjacents.

La dimension **FORM (Forme)** spécifie **de quoi la pièce est constituée et comment elle est fabriquée**. Elle inclut la géométrie interne (structure, épaisseurs, cavités), les matériaux constitutifs (composition chimique, pureté, propriétés), les procédés de fabrication (moulage, usinage, traitement thermique) et les propriétés résultantes (résistance mécanique, conductivité, durabilité). Le FORM détermine les performances intrinsèques de la pièce et sa capacité à résister aux sollicitations.

La dimension **FUNCTION (Fonction)** définit **ce que la pièce doit accomplir** dans le système. Elle comprend les exigences fonctionnelles (puissance, capacité, débit), les performances requises (rendement, précision, fiabilité), les contraintes de sécurité (modes de défaillance, protections) et les normes applicables (ISO, UNECE, GB/T, FMVSS). Le FUNCTION traduit les besoins client en spécifications techniques vérifiables.

### Pourquoi F³ dans le SST ?

L'intégration de la méthodologie F³ dans le **Single Source of Truth (SST)** automobile permet de structurer la traçabilité selon trois axes complémentaires. Chaque modification d'une dimension (FIT, FORM ou FUNCTION) déclenche automatiquement une analyse d'impact sur les deux autres dimensions, garantissant ainsi la cohérence globale du système.

Par exemple, un changement de matériau (dimension FORM) peut impacter les dimensions externes (dimension FIT, dilatation thermique différente) et les performances électrochimiques (dimension FUNCTION, capacité modifiée). Le SST détecte automatiquement ces impacts et génère les alertes appropriées (revalidation normes, mise à jour BOM, nouveaux tests requis).

---

## Présentation de la Pièce : Cellule Li-ion 21700

La **cellule de batterie lithium-ion au format 21700** est un composant critique du système de propulsion électrique des véhicules modernes. Ce format cylindrique (21 mm de diamètre, 70 mm de longueur) a été popularisé par Tesla à partir de 2017 pour remplacer le format 18650 (18 mm x 65 mm) en offrant une densité énergétique supérieure (+35%) et une meilleure dissipation thermique.

### Caractéristiques Principales

La cellule 21700 utilisée dans notre exemple est de **chimie NMC 811** (Nickel Manganèse Cobalt avec ratio 8:1:1), offrant une **capacité nominale de 4 800 mAh** (4,8 Ah) à une **tension nominale de 3,6 V**, soit une énergie de **17,28 Wh par cellule**. La densité énergétique volumétrique est de **750 Wh/L** et la densité énergétique massique est de **250 Wh/kg**, ce qui positionne cette cellule parmi les meilleures du marché en 2025.

Le **courant de décharge maximal** est de **15 A** en continu (3,1 C-rate) et **30 A** en pic pendant 10 secondes (6,25 C-rate), permettant des accélérations franches tout en préservant la durée de vie. Le **courant de charge maximal** est de **4,8 A** (1 C-rate) pour une charge complète en 1 heure, ou **2,4 A** (0,5 C-rate) pour une charge optimale préservant la longévité (80% de capacité après 1 500 cycles à 0,5 C).

La **plage de température opérationnelle** s'étend de **-20°C à +60°C** pour la décharge et de **0°C à +45°C** pour la charge. En dehors de ces plages, le BMS (Battery Management System) limite ou interdit les opérations pour préserver la sécurité et la durée de vie. La **température optimale** de fonctionnement est de **20°C à 30°C**, où la cellule offre ses meilleures performances et sa meilleure longévité.

### Contexte d'Utilisation

Dans un pack de batterie automobile de **85 kWh**, environ **4 920 cellules 21700** sont assemblées en **410 modules de 12 cellules** (configuration 12S1P par module, soit 12 cellules en série), puis les 410 modules sont connectés en série pour atteindre la tension nominale de **1 476 V** (410 modules x 3,6 V x 12 cellules / 12). Cette architecture permet d'atteindre une **autonomie de 600 km** (cycle WLTP) pour un véhicule de segment D (berline moyenne).

Chaque cellule est identifiée de manière unique par un **numéro de série** gravé au laser (code-barres 2D DataMatrix) contenant le fabricant (CATL, LG Energy Solution, Panasonic, Samsung SDI), la date de fabrication (semaine/année), le lot de production et le numéro séquentiel. Cette traçabilité unitaire est exigée par les normes ISO 26262 et GB/T 31467 pour permettre le rappel ciblé en cas de défaut détecté sur un lot spécifique.

---

## Dimension FIT : Interfaces et Assemblage

La dimension FIT de la cellule 21700 décrit toutes les interfaces physiques, électriques et thermiques avec son environnement (module de batterie, BMS, système de refroidissement).

### Interfaces Géométriques et Mécaniques

Les **dimensions externes** de la cellule sont strictement contrôlées : **diamètre 21,00 mm ± 0,10 mm** (tolérance IT7) et **longueur 70,00 mm ± 0,15 mm** (tolérance IT8). Ces tolérances serrées garantissent que les cellules peuvent être assemblées dans les modules avec un jeu minimal (0,5 mm entre cellules adjacentes) pour maximiser la densité volumétrique du pack. Le **poids** est de **69 g ± 1 g**, soit une densité de **2,8 g/cm³** (proche de la densité du graphite 2,26 g/cm³ et du NMC 4,7 g/cm³).

Le **boîtier cylindrique** en acier inoxydable 304L (épaisseur 0,3 mm) assure la **rigidité mécanique** (résistance à l'écrasement > 1 000 N) et la **protection contre les courts-circuits externes**. Le boîtier est le **pôle négatif** de la cellule (connexion électrique par le corps cylindrique) tandis que le **pôle positif** est isolé du boîtier par un joint en PTFE (polytétrafluoroéthylène) résistant à 150°C. Cette configuration impose une **polarité stricte** lors de l'assemblage : le pôle négatif (boîtier) doit être connecté au busbar négatif du module, et le pôle positif (borne supérieure) au busbar positif.

Les **interfaces mécaniques** avec le module incluent deux **supports de maintien** en plastique ABS ignifugé (UL 94 V-0) qui enserrent la cellule au tiers et aux deux tiers de sa longueur, laissant les extrémités libres pour l'expansion thermique (dilatation linéaire de 0,15 mm entre -20°C et +60°C, coefficient de dilatation thermique 15 ppm/°C). Les supports intègrent des **nervures de ventilation** (espacement 2 mm) permettant la circulation d'air ou de liquide de refroidissement autour de la cellule.

### Interfaces Électriques

Les **contacts électriques** sont réalisés par des **busbars en cuivre** (épaisseur 0,5 mm, largeur 20 mm) soudés par **résistance par points** (spot welding) sur les pôles positif et négatif. La **résistance de contact** doit être inférieure à **0,5 mΩ** (milliohm) pour limiter les pertes Joule lors des décharges à fort courant (15 A continu, soit 11,25 W de pertes à 0,5 mΩ). La qualité de la soudure est vérifiée par **mesure 4 fils** (méthode Kelvin) avec un micro-ohmmètre de précision ±0,1 mΩ.

La **polarité** est critique : une inversion de polarité lors de l'assemblage entraîne un **court-circuit** immédiat avec risque d'**emballement thermique** (thermal runaway). Pour prévenir ce risque, les busbars positif et négatif ont des **géométries différentes** (busbar positif avec détrompeur mécanique, busbar négatif plat) et les cellules sont assemblées par des **robots** avec contrôle vision 100% (caméra vérifiant la polarité avant soudure).

Le **courant nominal** par cellule est de **10 A** en usage normal (décharge à 2 C-rate pour une accélération modérée), avec des **pics à 30 A** pendant 10 secondes pour les accélérations franches (6,25 C-rate). Le BMS limite le courant à **15 A continu** pour préserver la durée de vie (limitation à 3,1 C-rate). La **chute de tension** dans les busbars et contacts est de **15 mV à 10 A** (résistance totale 1,5 mΩ incluant busbar + contact + résistance interne cellule 1 mΩ).

### Interfaces Thermiques

La **dissipation thermique** est un enjeu majeur pour la durée de vie et la sécurité des cellules Li-ion. À **10 A de décharge** (2 C-rate), la cellule génère environ **3 W de chaleur** (pertes Joule dans la résistance interne 1 mΩ : P = R × I² = 0,001 × 10² = 0,1 W, plus pertes électrochimiques 2,9 W). À **30 A de décharge** (6,25 C-rate), la puissance dissipée atteint **27 W** (pertes Joule 0,9 W + pertes électrochimiques 26,1 W).

Le **coefficient de transfert thermique** entre la cellule et l'air ambiant est de **10 W/(m²·K)** en convection naturelle et **50 W/(m²·K)** en convection forcée (ventilateur 2 m/s). Avec une surface d'échange de **46 cm²** (surface latérale cylindrique πDL = 3,14 × 2,1 cm × 7 cm = 46 cm²), la puissance dissipable est de **2,3 W** en convection naturelle (ΔT = 50°C) et **11,5 W** en convection forcée (ΔT = 50°C).

Pour dissiper **27 W** lors des décharges à 30 A, un **refroidissement liquide** est nécessaire. Le module intègre un **échangeur thermique** en aluminium (conductivité thermique 200 W/(m·K)) avec circulation de **liquide de refroidissement** (mélange eau-glycol 50/50, capacité thermique 3,5 kJ/(kg·K), débit 2 L/min). Le coefficient de transfert thermique liquide-cellule est de **500 W/(m²·K)**, permettant de dissiper **115 W** avec un ΔT de 5°C entre la cellule et le liquide.

La **température de surface** de la cellule est mesurée en continu par des **thermistances NTC** (Negative Temperature Coefficient, résistance 10 kΩ à 25°C, précision ±0,5°C) collées sur le boîtier cylindrique. Le BMS surveille la température et déclenche des **actions correctives** : limitation du courant de charge/décharge si T > 45°C, arrêt complet si T > 60°C, alerte critique si T > 80°C (risque d'emballement thermique imminent).

---

## Dimension FORM : Géométrie et Matériaux

La dimension FORM de la cellule 21700 décrit sa structure interne, ses matériaux constitutifs et ses procédés de fabrication.

### Structure Interne et Géométrie

La cellule 21700 est de type **cylindrique enroulé** (jelly-roll) : les électrodes positive et négative, séparées par un séparateur en polymère, sont enroulées en spirale autour d'un mandrin central puis insérées dans le boîtier cylindrique. Cette architecture offre un bon compromis entre **densité énergétique** (85% du volume interne est occupé par les matériaux actifs) et **dissipation thermique** (surface d'échange importante).

L'**électrode négative** (anode) est constituée d'un **collecteur de courant en cuivre** (épaisseur 10 µm, pureté 99,99%) enduit sur les deux faces d'une **couche de graphite** (épaisseur 80 µm par face, soit 160 µm total). Le graphite est de type **synthétique sphérique** (MCMB - Mesocarbon Microbeads) avec une **capacité spécifique de 360 mAh/g** et une **densité de 2,26 g/cm³**. La couche de graphite contient également un **liant polymère** (PVDF - polyfluorure de vinylidène, 5% en masse) et un **additif conducteur** (noir de carbone, 2% en masse) pour améliorer la conductivité électronique.

L'**électrode positive** (cathode) est constituée d'un **collecteur de courant en aluminium** (épaisseur 15 µm, pureté 99,5%) enduit sur les deux faces d'une **couche de NMC 811** (Nickel Manganèse Cobalt LiNi₀.₈Mn₀.₁Co₀.₁O₂, épaisseur 70 µm par face, soit 140 µm total). Le NMC 811 offre une **capacité spécifique de 200 mAh/g** et une **densité de 4,7 g/cm³**. La couche de NMC contient également un **liant PVDF** (3% en masse) et un **additif conducteur** (noir de carbone, 2% en masse).

Le **séparateur** est une **membrane microporeuse en polyoléfine** (polypropylène PP ou polyéthylène PE, épaisseur 20 µm, porosité 40%, diamètre des pores 0,1 µm) qui empêche le contact électrique entre les électrodes tout en permettant le passage des ions lithium. Le séparateur intègre une **fonction de sécurité thermique** (thermal shutdown) : à 130°C, les pores se ferment par fusion du polymère, bloquant le passage des ions et stoppant la réaction électrochimique pour prévenir l'emballement thermique.

L'**électrolyte** est une solution de **sel de lithium LiPF₆** (hexafluorophosphate de lithium, concentration 1 mol/L) dissous dans un mélange de **solvants organiques** (carbonate d'éthylène EC + carbonate de diméthyle DMC + carbonate d'éthyle méthyle EMC, ratio 1:1:1). L'électrolyte assure le **transport des ions lithium** entre les électrodes pendant la charge (Li⁺ migre de la cathode vers l'anode) et la décharge (Li⁺ migre de l'anode vers la cathode). Le volume d'électrolyte est d'environ **5 mL** par cellule, soit 7% du volume interne.

### Matériaux et Propriétés

Le **boîtier en acier inoxydable 304L** (composition Fe-18Cr-10Ni-<0,03C) offre une excellente **résistance à la corrosion** (pas de rouille même en environnement humide), une bonne **résistance mécanique** (limite élastique 210 MPa, résistance à la traction 520 MPa) et une **conductivité électrique** suffisante (1,4 × 10⁶ S/m) pour servir de pôle négatif. L'épaisseur de 0,3 mm garantit une **résistance à l'écrasement** > 1 000 N tout en minimisant le poids (contribution 15 g sur 69 g total, soit 22%).

Le **graphite synthétique MCMB** de l'anode offre une **capacité spécifique de 360 mAh/g** (proche de la capacité théorique du graphite 372 mAh/g) grâce à sa structure sphérique qui minimise les défauts cristallins. La **conductivité électronique** du graphite est élevée (10⁴ S/m) mais l'ajout de **noir de carbone** (conductivité 10⁵ S/m) améliore encore la conduction dans la couche d'électrode. La **stabilité en cyclage** du graphite est excellente (< 0,01% de perte de capacité par cycle) car il n'y a pas de changement de phase pendant l'intercalation du lithium (LiC₆ à pleine charge).

Le **NMC 811** de la cathode offre une **capacité spécifique de 200 mAh/g** (contre 160 mAh/g pour le NMC 111 et 180 mAh/g pour le NMC 622) grâce à sa teneur élevée en nickel (80%) qui permet d'intercaler plus de lithium. La **tension nominale** du NMC 811 est de **3,7 V vs Li/Li⁺** (contre 3,6 V pour le NMC 111), ce qui augmente l'énergie spécifique. Cependant, le NMC 811 est plus **sensible à la température** (risque de dégradation thermique à partir de 200°C) et nécessite un **revêtement de surface** (coating Al₂O₃ ou ZrO₂, épaisseur 5 nm) pour améliorer la stabilité.

Le **séparateur en polyoléfine** offre une excellente **stabilité chimique** (résistance aux solvants organiques de l'électrolyte), une bonne **résistance mécanique** (résistance à la traction 100 MPa, allongement à la rupture 150%) et une **faible résistance ionique** (résistivité 1 Ω·cm² grâce à la porosité 40%). La **fonction thermal shutdown** à 130°C est critique pour la sécurité : en cas de surchauffe, le séparateur fond et bloque le passage des ions, stoppant la réaction électrochimique avant que la température n'atteigne le seuil d'emballement thermique (150°C pour le NMC 811).

### Procédés de Fabrication

La fabrication d'une cellule 21700 comprend **sept étapes principales** : préparation des électrodes, assemblage jelly-roll, insertion dans le boîtier, remplissage électrolyte, scellage, formation et vieillissement.

La **préparation des électrodes** consiste à mélanger les matériaux actifs (graphite ou NMC 811), le liant (PVDF) et l'additif conducteur (noir de carbone) dans un solvant (NMP - N-méthyl-2-pyrrolidone) pour former une **slurry** (boue) homogène. La slurry est **enduite** (coating) sur le collecteur de courant (cuivre ou aluminium) par une technique de **doctor blade** (lame racle) ou de **slot-die** (filière à fente) avec une épaisseur contrôlée à ±5 µm. L'électrode enduite est **séchée** dans un four à 120°C pendant 2 heures pour évaporer le solvant NMP, puis **calandrée** (compressée entre deux rouleaux) pour atteindre la densité cible (1,6 g/cm³ pour le graphite, 3,5 g/cm³ pour le NMC 811) et améliorer l'adhésion au collecteur.

L'**assemblage jelly-roll** consiste à superposer l'électrode négative, le séparateur, l'électrode positive et un second séparateur, puis à **enrouler** l'ensemble en spirale autour d'un mandrin cylindrique (diamètre 3 mm) avec une tension contrôlée (50 N) pour éviter les plis et garantir un contact uniforme. Le jelly-roll est ensuite **inséré** dans le boîtier cylindrique en acier inoxydable, et les collecteurs de courant sont **soudés** aux pôles positif et négatif par **soudure laser** (Nd:YAG, puissance 200 W, durée 2 ms).

Le **remplissage électrolyte** est réalisé sous **atmosphère contrôlée** (salle blanche avec humidité < 100 ppm H₂O et oxygène < 10 ppm O₂) pour éviter la dégradation de l'électrolyte (LiPF₆ réagit avec l'eau pour former HF acide fluorhydrique). L'électrolyte est injecté par le pôle positif (5 mL par cellule) puis la cellule est mise sous **vide** (10 mbar) pendant 30 minutes pour éliminer les bulles d'air et garantir l'imprégnation complète des électrodes.

Le **scellage** consiste à fermer hermétiquement le pôle positif par **soudure laser** d'un bouchon en acier inoxydable intégrant une **soupape de sécurité** (safety vent) calibrée à 1,2 MPa. En cas de surpression interne (dégagement gazeux lors d'un abus), la soupape s'ouvre pour évacuer les gaz et prévenir l'explosion du boîtier.

La **formation** est la première charge/décharge de la cellule qui permet de former la **SEI** (Solid Electrolyte Interphase, couche de passivation) à la surface de l'anode. La SEI est une couche de composés organiques et inorganiques (Li₂CO₃, LiF, ROLi) d'épaisseur 10-50 nm qui protège le graphite de la réduction de l'électrolyte. La formation est réalisée à **faible courant** (0,1 C-rate, soit 0,48 A) et **basse température** (25°C) pendant 3 cycles complets (charge 0-100%, décharge 100-0%) pour obtenir une SEI stable et uniforme.

Le **vieillissement** (aging) consiste à stocker les cellules à **45°C** pendant **2 semaines** pour accélérer les réactions chimiques secondaires et stabiliser les performances. Après vieillissement, les cellules sont **mesurées** (capacité, résistance interne, auto-décharge) et **triées** (grading) en catégories A/B/C selon leurs performances. Seules les cellules de catégorie A (capacité > 4 750 mAh, résistance interne < 18 mΩ, auto-décharge < 3% par mois) sont utilisées dans les packs de batteries automobiles.

---

## Dimension FUNCTION : Exigences et Performances

La dimension FUNCTION de la cellule 21700 décrit les exigences fonctionnelles, les performances électrochimiques et les contraintes de sécurité.

### Exigences Fonctionnelles (Requirements)

Le **requirement REQ-BAT-001** spécifie les caractéristiques électrochimiques de la cellule :

**Capacité nominale** : 4 800 mAh ± 50 mAh (tolérance ±1%) mesurée à 25°C avec un courant de décharge de 0,5 C-rate (2,4 A) entre 4,2 V (pleine charge) et 2,5 V (décharge complète). Cette capacité garantit que le pack de 85 kWh contient effectivement 85 kWh ± 850 Wh (tolérance ±1%).

**Tension nominale** : 3,6 V (tension moyenne pendant la décharge à 0,5 C-rate). La tension varie entre **4,2 V** (pleine charge, 100% SOC - State Of Charge) et **2,5 V** (décharge complète, 0% SOC). La plage de tension opérationnelle recommandée est **3,0 V à 4,1 V** (10% à 95% SOC) pour maximiser la durée de vie (2 000 cycles à 80% de capacité résiduelle).

**Résistance interne** : < 18 mΩ (milliohm) mesurée à 1 kHz par spectroscopie d'impédance électrochimique (EIS). La résistance interne détermine les pertes Joule lors des décharges à fort courant : à 15 A, les pertes sont de 4,05 W (P = R × I² = 0,018 × 15² = 4,05 W), soit 1,5% de la puissance délivrée (270 W = 15 A × 18 V).

**Courant de décharge maximal** : 15 A en continu (3,1 C-rate) et 30 A en pic pendant 10 secondes (6,25 C-rate). Ces valeurs garantissent que le pack peut délivrer **600 kW** en continu (15 A × 1 476 V × 410 modules / 12 cellules par module = 600 kW) et **1 200 kW** en pic (30 A × 1 476 V × 410 modules / 12 = 1 200 kW) pour les accélérations franches (0-100 km/h en 4 secondes).

**Courant de charge maximal** : 4,8 A (1 C-rate) pour une charge rapide en 1 heure, ou 2,4 A (0,5 C-rate) pour une charge optimale en 2 heures préservant la longévité. Le BMS limite automatiquement le courant de charge en fonction de la température (réduction à 0,2 C-rate si T < 5°C, interdiction si T < 0°C).

**Plage de température opérationnelle** : -20°C à +60°C pour la décharge, 0°C à +45°C pour la charge. En dehors de ces plages, le BMS limite ou interdit les opérations. La température optimale est 20°C à 30°C où la cellule offre 100% de sa capacité et de sa puissance.

**Durée de vie** : 1 500 cycles à 0,5 C-rate (charge/décharge complète 0-100%) avec 80% de capacité résiduelle (3 840 mAh minimum après 1 500 cycles). Cette durée de vie correspond à **450 000 km** d'usage automobile (300 km d'autonomie par cycle × 1 500 cycles = 450 000 km) ou **10 ans** de durée calendaire (vieillissement en stockage à 25°C, 50% SOC).

### Performances Électrochimiques

Les **performances électrochimiques** de la cellule 21700 NMC 811 sont mesurées selon des protocoles standardisés (IEC 62660, ISO 12405).

La **capacité en fonction du C-rate** diminue lorsque le courant de décharge augmente : 4 800 mAh à 0,2 C-rate (0,96 A), 4 750 mAh à 0,5 C-rate (2,4 A), 4 650 mAh à 1 C-rate (4,8 A), 4 500 mAh à 2 C-rate (9,6 A), 4 200 mAh à 3 C-rate (14,4 A). Cette diminution est due à la **polarisation** (surtension) qui augmente avec le courant : à 3 C-rate, la tension de fin de décharge (2,5 V) est atteinte plus tôt car la surtension ohmique (R × I) et la surtension de diffusion (limitation du transport des ions) réduisent la tension disponible.

La **capacité en fonction de la température** diminue également aux températures extrêmes : 4 800 mAh à 25°C, 4 500 mAh à 0°C (perte 6%), 4 200 mAh à -10°C (perte 13%), 3 600 mAh à -20°C (perte 25%). À basse température, la **viscosité de l'électrolyte** augmente (facteur 10 entre 25°C et -20°C) et la **conductivité ionique** diminue (facteur 5), limitant le transport des ions lithium. Le BMS compense cette perte de capacité en augmentant la tension de fin de décharge (de 2,5 V à 3,0 V à -20°C) pour extraire plus d'énergie.

La **résistance interne en fonction de la température** augmente aux températures extrêmes : 18 mΩ à 25°C, 25 mΩ à 0°C (augmentation 39%), 40 mΩ à -10°C (augmentation 122%), 80 mΩ à -20°C (augmentation 344%). Cette augmentation limite la **puissance disponible** : à -20°C, le courant maximal est réduit à 5 A (au lieu de 15 A à 25°C) pour limiter la chute de tension ohmique (R × I = 0,080 × 5 = 0,4 V, soit 11% de la tension nominale).

L'**autodécharge** est le phénomène de perte de capacité en stockage sans utilisation. Pour la cellule 21700 NMC 811, l'autodécharge est de **2% par mois** à 25°C et 50% SOC, **5% par mois** à 45°C et 50% SOC, **10% par mois** à 60°C et 50% SOC. L'autodécharge est principalement due aux **réactions parasites** à l'interface électrode/électrolyte (dissolution du manganèse, oxydation de l'électrolyte). Le stockage optimal est à **15°C et 50% SOC** où l'autodécharge est minimale (< 1% par mois).

### Contraintes de Sécurité et Modes de Défaillance

La **sécurité** est un enjeu critique pour les cellules Li-ion en raison du risque d'**emballement thermique** (thermal runaway) : si la température interne dépasse 150°C, des réactions exothermiques s'auto-entretiennent (décomposition du séparateur, réduction du NMC, combustion de l'électrolyte) et la température peut atteindre 800°C en quelques secondes, provoquant un incendie ou une explosion.

Les **modes de défaillance** identifiés par l'analyse FMEA (Failure Mode and Effects Analysis) incluent :

**Court-circuit interne** (probabilité 1 ppm - partie par million) : perforation du séparateur par une dendrite de lithium ou une particule métallique, créant un chemin conducteur entre les électrodes. Conséquence : décharge rapide de la cellule (courant > 100 A), échauffement local (> 200°C), risque d'emballement thermique. Prévention : contrôle qualité du séparateur (détection particules > 10 µm), formation lente (0,1 C-rate) pour éviter la croissance de dendrites.

**Court-circuit externe** (probabilité 100 ppm) : contact accidentel entre les pôles positif et négatif par un objet métallique (outil, bijou). Conséquence : décharge très rapide (courant > 500 A limité par la résistance du court-circuit), échauffement du boîtier (> 150°C), risque de brûlure. Prévention : protection mécanique des pôles (capuchons isolants), fusible thermique (coupe le circuit si T > 90°C).

**Surcharge** (probabilité 10 ppm) : charge au-delà de 4,2 V par défaillance du BMS. Conséquence : décomposition de l'électrolyte (dégagement d'oxygène), placage de lithium métallique sur l'anode (dendrites), risque d'emballement thermique. Prévention : BMS redondant (double mesure de tension), soupape de sécurité (évacuation gaz si pression > 1,2 MPa).

**Surdécharge** (probabilité 10 ppm) : décharge en dessous de 2,0 V par défaillance du BMS. Conséquence : dissolution du collecteur de cuivre (Cu → Cu²⁺ + 2e⁻), dépôt de cuivre métallique sur l'anode, court-circuit interne lors de la recharge suivante. Prévention : BMS avec seuil de déconnexion à 2,5 V, impossibilité de recharger une cellule déchargée en dessous de 2,0 V.

**Écrasement mécanique** (probabilité 1 ppm) : déformation du boîtier par un choc (accident de la route, chute d'objet). Conséquence : perforation du séparateur, court-circuit interne, emballement thermique. Prévention : structure de protection du pack (cage en aluminium), tests de crash (ECE R100, FMVSS 305).

**Surchauffe externe** (probabilité 10 ppm) : exposition à une source de chaleur (incendie véhicule, surchauffe système de refroidissement). Conséquence : décomposition du séparateur (130°C), emballement thermique (150°C). Prévention : thermal shutdown du séparateur (130°C), soupape de sécurité (1,2 MPa), système de refroidissement redondant.

Les **mécanismes de protection** intégrés incluent : **PTC** (Positive Temperature Coefficient, résistance qui augmente avec la température, coupe le circuit si T > 90°C), **CID** (Current Interrupt Device, disque de rupture qui se déforme si pression > 1,0 MPa et coupe le circuit), **soupape de sécurité** (évacuation gaz si pression > 1,2 MPa), **thermal shutdown du séparateur** (fermeture des pores à 130°C).

---

## Normes et Réglementations Applicables

La cellule de batterie Li-ion 21700 est soumise à de multiples normes et réglementations internationales couvrant la sécurité fonctionnelle, la sécurité électrique, la sécurité thermique, le transport et le recyclage.

### ISO 26262 : Sécurité Fonctionnelle Automobile

La norme **ISO 26262** (Road vehicles - Functional safety) impose une approche systématique de gestion de la sécurité fonctionnelle pour les systèmes électriques/électroniques automobiles. La cellule de batterie, en tant que composant du système de propulsion, est classée **ASIL-D** (Automotive Safety Integrity Level D, niveau de sécurité le plus élevé) car une défaillance peut entraîner des blessures graves ou mortelles (incendie, explosion).

L'**ASIL-D** impose :

**Analyse FMEA exhaustive** : identification de tous les modes de défaillance (court-circuit interne/externe, surcharge, surdécharge, écrasement, surchauffe) avec calcul de la **criticité** (Severity × Occurrence × Detection). Les modes de défaillance avec criticité > 100 doivent être mitigés par des mécanismes de protection (PTC, CID, soupape, BMS redondant).

**Taux de défaillance cible** : < 10 FIT (Failures In Time, défaillances par milliard d'heures) pour les défaillances dangereuses non détectées. Pour une cellule, cela correspond à une probabilité de défaillance < 1 ppm (partie par million) sur la durée de vie (10 ans, 87 600 heures). Ce taux est atteint par la combinaison de la qualité de fabrication (contrôle 100% des cellules, tri A/B/C) et des mécanismes de protection (PTC, CID, soupape).

**Validation par tests** : la cellule doit passer des tests de sécurité (court-circuit, surcharge, surdécharge, écrasement, surchauffe, vibrations, chocs) selon les protocoles IEC 62133 et UL 1642. Les tests sont réalisés sur des échantillons représentatifs (minimum 50 cellules par test) et les résultats sont documentés dans le **Safety Case** (dossier de sécurité).

**Traçabilité complète** : chaque cellule est identifiée par un numéro de série unique permettant de tracer le fabricant, la date de fabrication, le lot de production et les résultats des tests. En cas de défaut détecté sur un lot, un **rappel ciblé** peut être effectué (seules les cellules du lot défectueux sont remplacées, pas l'ensemble du parc).

### GB/T 31467 : Sécurité des Batteries Lithium-ion (Chine)

La norme chinoise **GB/T 31467** (Lithium-ion traction battery pack and system for electric vehicles - Safety requirements and test methods) impose des tests de sécurité spécifiques pour le marché chinois, plus stricts que les normes internationales.

Les **tests GB/T 31467** incluent :

**Test de résistance au feu** : la cellule est exposée à une flamme de 800°C pendant 70 secondes. Critère de réussite : pas d'explosion, pas de projection de matière, pas d'emballement thermique (température < 150°C). Ce test vérifie que le boîtier en acier inoxydable résiste à la chaleur et que la soupape de sécurité évacue les gaz avant l'explosion.

**Test d'écrasement** : la cellule est écrasée entre deux plaques avec une force de 13 kN (1 300 kg). Critère de réussite : pas d'explosion, pas d'incendie, pas de fuite d'électrolyte. Ce test vérifie la résistance mécanique du boîtier et la capacité du séparateur à rester intact malgré la déformation.

**Test de surcharge** : la cellule est chargée à 1 C-rate jusqu'à 150% de sa capacité nominale (7 200 mAh au lieu de 4 800 mAh). Critère de réussite : pas d'explosion, pas d'incendie, température < 150°C. Ce test vérifie que la soupape de sécurité évacue les gaz générés par la décomposition de l'électrolyte avant que la pression n'atteigne le seuil d'explosion (2 MPa).

**Test de choc thermique** : la cellule est soumise à des cycles thermiques extrêmes (-40°C pendant 6 heures, puis +85°C pendant 6 heures, 10 cycles). Critère de réussite : capacité résiduelle > 90% après les 10 cycles, pas de fuite d'électrolyte, pas de déformation du boîtier. Ce test vérifie la robustesse des joints et des soudures face aux contraintes thermomécaniques (dilatation/contraction).

### UNECE R100 : Sécurité Électrique des Véhicules Électriques

Le règlement **UNECE R100** (Uniform provisions concerning the approval of vehicles with regard to specific requirements for the electric power train) impose des exigences de sécurité électrique pour les véhicules électriques et hybrides vendus en Europe.

Les **exigences UNECE R100** incluent :

**Isolation électrique** : la résistance d'isolation entre le pack de batterie haute tension (1 476 V) et la carrosserie (masse) doit être > 100 Ω/V, soit > 147,6 kΩ pour un pack de 1 476 V. Cette résistance est mesurée en continu par le BMS et une alerte est déclenchée si la résistance descend en dessous de 50 Ω/V (risque d'électrocution).

**Protection contre les contacts directs** : les parties sous tension (busbars, connecteurs) doivent être protégées par des capots isolants (degré de protection IPXXB, doigt d'épreuve Ø 12 mm ne peut pas toucher les parties sous tension). Les connecteurs haute tension doivent être verrouillés mécaniquement et ne peuvent être débranchés que si la tension est < 60 V (décharge préalable par résistances de bleeder).

**Comportement en cas de crash** : lors d'un crash frontal, latéral ou arrière (tests ECE R100), le pack de batterie ne doit pas présenter de fuite d'électrolyte (> 5 L), pas de court-circuit (tension entre pôles < 60 V après crash), pas d'incendie pendant 30 minutes après le crash. Le pack est protégé par une cage en aluminium (épaisseur 5 mm) et des zones de déformation programmée qui absorbent l'énergie du choc.

**Déconnexion automatique** : en cas de crash détecté par les accéléromètres (décélération > 5 g), le BMS doit déconnecter automatiquement le pack de batterie en ouvrant les contacteurs haute tension (relais pyrotechniques) en moins de 100 ms. Cette déconnexion prévient les courts-circuits et les arcs électriques qui pourraient déclencher un incendie.

### FMVSS 305 : Sécurité Électrique des Véhicules Électriques (États-Unis)

La norme américaine **FMVSS 305** (Federal Motor Vehicle Safety Standard 305 - Electric-powered vehicles: electrolyte spillage and electrical shock protection) impose des exigences similaires à l'UNECE R100 pour le marché américain.

Les **tests FMVSS 305** incluent :

**Test de crash frontal** : impact à 48 km/h contre une barrière rigide. Critère de réussite : fuite d'électrolyte < 5 L, tension entre pôles < 60 V après crash, pas d'incendie pendant 30 minutes.

**Test de crash latéral** : impact à 54 km/h par un chariot mobile de 1 368 kg. Critère de réussite : fuite d'électrolyte < 5 L, tension < 60 V, pas d'incendie.

**Test de crash arrière** : impact à 80 km/h contre une barrière rigide. Critère de réussite : fuite d'électrolyte < 5 L, tension < 60 V, pas d'incendie.

**Test de retournement** : le véhicule est retourné à 360° autour de l'axe longitudinal. Critère de réussite : fuite d'électrolyte < 5 L, pas de court-circuit, pas d'incendie.

### SAE J3061 : Cybersécurité des Véhicules

La norme **SAE J3061** (Cybersecurity Guidebook for Cyber-Physical Vehicle Systems) impose une approche systématique de gestion de la cybersécurité pour les systèmes électroniques automobiles. Bien que la cellule de batterie elle-même ne soit pas un système électronique, le **BMS** (Battery Management System) qui la contrôle est soumis à SAE J3061 et UNECE R155 (cybersécurité).

Les **exigences cybersécurité** pour le BMS incluent :

**Authentification des mises à jour** : les mises à jour logicielles du BMS (OTA - Over-The-Air) doivent être signées cryptographiquement (RSA 2048 bits ou ECDSA P-256) pour garantir leur authenticité. Le BMS vérifie la signature avant d'installer la mise à jour et refuse les mises à jour non signées ou signées par une clé non autorisée.

**Chiffrement des communications** : les communications entre le BMS et le calculateur central du véhicule (via CAN bus ou Ethernet) doivent être chiffrées (AES-128 ou ChaCha20) pour prévenir l'écoute et la modification des messages. Par exemple, un attaquant ne doit pas pouvoir envoyer une commande "désactiver la protection surcharge" au BMS.

**Détection d'intrusion** : le BMS doit détecter les comportements anormaux (tentatives de connexion non autorisées, commandes invalides, messages mal formés) et déclencher des alertes. En cas d'attaque détectée, le BMS passe en mode dégradé (limitation des fonctionnalités, déconnexion du réseau) pour prévenir les dommages.

### Réglementation Transport : UN 38.3

Le **règlement UN 38.3** (Recommendations on the Transport of Dangerous Goods - Manual of Tests and Criteria) impose des tests de sécurité pour le transport des batteries lithium-ion par avion, bateau, route ou rail. Les batteries sont classées **Classe 9** (matières et objets dangereux divers) et doivent être emballées selon les instructions d'emballage P903 (cellules) ou P965 (batteries).

Les **tests UN 38.3** incluent :

**Test d'altitude** (T.1) : la cellule est stockée à une pression de 11,6 kPa (altitude 15 000 m) pendant 6 heures. Critère de réussite : pas de fuite, pas de déformation, pas de perte de masse > 0,2%.

**Test thermique** (T.2) : la cellule est soumise à des cycles thermiques (-40°C pendant 6 heures, puis +75°C pendant 6 heures, 10 cycles). Critère de réussite : pas de fuite, pas de déformation.

**Test de vibration** (T.3) : la cellule est soumise à des vibrations sinusoïdales (7 Hz à 200 Hz, amplitude 8 mm, 3 heures par axe). Critère de réussite : pas de fuite, pas de déformation.

**Test de choc** (T.4) : la cellule est soumise à un choc de 150 g pendant 6 ms (demi-onde sinusoïdale). Critère de réussite : pas de fuite, pas de déformation.

**Test de court-circuit externe** (T.5) : les pôles de la cellule sont court-circuités par un fil de résistance < 0,1 Ω pendant 1 heure. Critère de réussite : température externe < 170°C, pas d'explosion, pas d'incendie.

**Test d'écrasement** (T.6) : la cellule est écrasée entre deux plaques avec une force de 13 kN. Critère de réussite : pas d'explosion, pas d'incendie.

### Directive Européenne 2006/66/CE : Recyclage des Batteries

La **directive européenne 2006/66/CE** (relative aux piles et accumulateurs ainsi qu'aux déchets de piles et d'accumulateurs) impose des obligations de collecte et de recyclage des batteries en fin de vie. Pour les batteries de véhicules électriques, le **taux de collecte** doit être > 45% et le **taux de recyclage** > 50% en masse (objectif 65% en 2025, 70% en 2030).

Les **obligations du fabricant** incluent :

**Marquage** : chaque cellule doit porter le symbole de la poubelle barrée (indiquant qu'elle ne doit pas être jetée avec les déchets ménagers) et les symboles chimiques des métaux lourds contenus (Pb, Cd, Hg). Pour une cellule Li-ion NMC 811, le marquage indique "Li-ion" et les symboles Ni, Mn, Co.

**Reprise gratuite** : le fabricant doit organiser la reprise gratuite des batteries usagées auprès des utilisateurs finaux (particuliers, flottes) et des distributeurs (concessionnaires, garages). Les batteries collectées sont acheminées vers des centres de recyclage agréés.

**Recyclage** : les batteries usagées sont démontées (séparation modules, cellules, boîtier) puis les cellules sont broyées (shredding) pour récupérer les matériaux. Le **taux de récupération** est de 95% pour le cobalt, 90% pour le nickel, 80% pour le manganèse, 50% pour le lithium. Les matériaux récupérés sont réutilisés pour fabriquer de nouvelles batteries (économie circulaire).

---

## Analyse d'Impact et Traçabilité

L'intégration de la méthodologie Fit-Form-Function dans le SST permet une **analyse d'impact automatique** tri-dimensionnelle : toute modification d'une dimension (FIT, FORM ou FUNCTION) déclenche une évaluation des impacts sur les deux autres dimensions.

### Exemple d'Impact : Changement de Chimie NMC 811 → LFP

Imaginons un changement de chimie de cathode de **NMC 811** (Nickel Manganèse Cobalt 8:1:1) à **LFP** (Lithium Fer Phosphate LiFePO₄) pour réduire le coût (LFP est 40% moins cher que NMC 811) et améliorer la sécurité (LFP est plus stable thermiquement, pas d'emballement thermique jusqu'à 270°C contre 150°C pour NMC 811).

#### Impact sur FIT (Interfaces)

**Dimensions externes** : inchangées (21 mm × 70 mm) car le boîtier est identique.

**Poids** : augmentation de 69 g à 75 g (+8,7%) car la densité du LFP (3,6 g/cm³) est supérieure à celle du NMC 811 (4,7 g/cm³) mais la masse de matériau actif est plus élevée pour compenser la capacité spécifique inférieure (170 mAh/g pour LFP vs 200 mAh/g pour NMC 811).

**Interfaces électriques** : inchangées (busbars cuivre, résistance de contact < 0,5 mΩ).

**Interfaces thermiques** : amélioration car le LFP génère moins de chaleur (meilleur rendement coulombique 99,5% vs 98% pour NMC 811). À 10 A de décharge, la puissance dissipée est de 2,5 W (contre 3 W pour NMC 811), réduisant les besoins de refroidissement.

**Conclusion FIT** : Impact mineur (poids +8,7%, thermique amélioré). Les supports de maintien et le système de refroidissement restent compatibles.

#### Impact sur FORM (Matériaux)

**Matériau actif cathode** : remplacement NMC 811 (LiNi₀.₈Mn₀.₁Co₀.₁O₂) par LFP (LiFePO₄). Le LFP a une structure olivine (orthorhombique) plus stable que la structure lamellaire du NMC, d'où sa meilleure stabilité thermique.

**Capacité spécifique** : réduction de 200 mAh/g (NMC 811) à 170 mAh/g (LFP), soit -15%. Pour maintenir la capacité de la cellule à 4 800 mAh, il faut augmenter la masse de matériau actif de 24 g à 28,2 g (+17,5%), ce qui augmente l'épaisseur de la couche de cathode de 70 µm à 82 µm (+17%).

**Tension nominale** : réduction de 3,6 V (NMC 811) à 3,2 V (LFP), soit -11%. Cette réduction de tension impacte l'énergie de la cellule : 17,28 Wh (NMC 811) vs 15,36 Wh (LFP), soit -11%. Pour maintenir l'énergie du pack à 85 kWh, il faut augmenter le nombre de cellules de 4 920 à 5 533 (+12,5%), ce qui augmente le poids du pack de 339 kg à 415 kg (+22%).

**Stabilité thermique** : amélioration car le LFP ne libère pas d'oxygène jusqu'à 270°C (contre 150°C pour NMC 811), réduisant le risque d'emballement thermique. Les tests GB/T 31467 (résistance au feu, écrasement, surcharge) sont plus faciles à passer avec LFP.

**Coût** : réduction de 8 € par cellule (NMC 811) à 5 € par cellule (LFP), soit -37,5%. Cependant, le nombre de cellules augmente de 4 920 à 5 533 (+12,5%), donc le coût total du pack passe de 39 360 € (4 920 × 8 €) à 27 665 € (5 533 × 5 €), soit -30%.

**Conclusion FORM** : Impact majeur (tension -11%, énergie -11%, poids pack +22%, coût -30%). Nécessite une refonte de l'architecture électrique du pack (plus de cellules en série pour compenser la tension inférieure).

#### Impact sur FUNCTION (Performances)

**Capacité nominale** : maintenue à 4 800 mAh en augmentant la masse de matériau actif.

**Tension nominale** : réduction de 3,6 V à 3,2 V, impactant la puissance disponible (P = U × I). À 15 A, la puissance par cellule passe de 54 W (3,6 V × 15 A) à 48 W (3,2 V × 15 A), soit -11%. Pour maintenir la puissance du pack à 600 kW, il faut augmenter le nombre de cellules en parallèle ou accepter une puissance réduite.

**Résistance interne** : augmentation de 18 mΩ (NMC 811) à 25 mΩ (LFP), soit +39%, car la conductivité électronique du LFP (10⁻⁹ S/cm) est inférieure à celle du NMC (10⁻⁴ S/cm). Cette augmentation réduit le courant de décharge maximal de 15 A à 12 A pour limiter les pertes Joule.

**Durée de vie** : amélioration de 1 500 cycles (NMC 811) à 3 000 cycles (LFP) à 80% de capacité résiduelle, car le LFP subit moins de dégradation structurelle pendant le cyclage (pas de changement de phase, pas de dissolution de métaux). Cette amélioration double la durée de vie du pack (900 000 km au lieu de 450 000 km).

**Plage de température** : amélioration car le LFP fonctionne mieux à basse température (capacité à -20°C : 4 000 mAh pour LFP vs 3 600 mAh pour NMC 811, soit +11%) grâce à sa meilleure conductivité ionique à froid.

**Sécurité** : amélioration significative car le LFP ne présente pas de risque d'emballement thermique jusqu'à 270°C (contre 150°C pour NMC 811). Les tests de sécurité (GB/T 31467, UNECE R100, FMVSS 305) sont plus faciles à passer, réduisant les coûts de certification.

**Conclusion FUNCTION** : Impact mixte (puissance -11%, durée de vie +100%, sécurité améliorée). Nécessite une revalidation des requirements REQ-BAT-001 (tension nominale 3,2 V au lieu de 3,6 V) et des tests TEST-BAT-001 (nouveaux profils thermiques LFP).

#### Synthèse de l'Analyse d'Impact

Le changement de chimie NMC 811 → LFP a des **impacts majeurs** sur les trois dimensions FIT, FORM et FUNCTION. Le SST détecte automatiquement ces impacts et génère un **rapport consolidé** en moins de 5 secondes :

**Normes impactées** : GB/T 31467 (revalidation tests thermiques avec nouveaux seuils 270°C), ISO 26262 (mise à jour FMEA avec nouveaux modes de défaillance LFP), UNECE R100 (revalidation crash tests avec nouveau poids pack +22%).

**Réglementation impactée** : UNECE R100 (homologation européenne à revalider car tension nominale pack modifiée), FMVSS 305 (homologation américaine à revalider).

**Technique impacté** : Architecture électrique pack (nombre de cellules +12,5%, tension nominale -11%, puissance -11%), système de refroidissement (puissance dissipée -17%, besoin refroidissement réduit), BMS (nouveaux algorithmes de gestion LFP, seuils de tension différents 2,0 V - 3,65 V au lieu de 2,5 V - 4,2 V).

**Coût impacté** : Coût cellules -30% (27 665 € au lieu de 39 360 €), coût certification +50 K€ (revalidation UNECE R100, FMVSS 305, GB/T 31467), coût développement BMS +100 K€ (nouveaux algorithmes LFP).

**Supply Chain impacté** : Nouveau fournisseur cellules LFP (BYD, CATL, Gotion) à qualifier (délai 6 mois, coût 200 K€), fin de contrat fournisseur NMC 811 (pénalités 500 K€).

**Délai total** : 12 mois (6 mois qualification fournisseur + 3 mois développement BMS + 3 mois revalidation normes).

**Recommandation** : Approuver le changement NMC 811 → LFP sous conditions : valider le nouveau fournisseur LFP, développer les algorithmes BMS LFP, revalider les normes UNECE R100 et FMVSS 305, accepter une réduction de puissance de 11% (600 kW → 534 kW) ou augmenter le nombre de cellules en parallèle pour compenser.

---

## Intégration dans le SST

L'intégration de la méthodologie Fit-Form-Function dans le **Single Source of Truth (SST)** se traduit par une structuration des données en trois couches complémentaires dans le PLM Windchill.

### Structure de Données F³ dans Windchill

Chaque pièce (par exemple, la cellule 21700) est représentée par un **objet Part** dans Windchill contenant trois sous-objets **FIT**, **FORM** et **FUNCTION**.

Le sous-objet **FIT** contient les attributs suivants : `dimensions_externes` (longueur, diamètre, tolérances), `poids` (masse en grammes), `interfaces_mecaniques` (supports, fixations, joints), `interfaces_electriques` (busbars, résistance de contact, polarité), `interfaces_thermiques` (coefficient de transfert, surface d'échange, température de surface). Ces attributs sont liés aux **modèles 3D CAO** (CATIA V6, Siemens NX) qui définissent la géométrie externe de la pièce.

Le sous-objet **FORM** contient les attributs suivants : `geometrie_interne` (structure jelly-roll, épaisseurs électrodes, séparateur), `materiaux` (graphite, NMC 811, électrolyte, boîtier), `procedes_fabrication` (coating, enroulement, soudure, remplissage, formation), `proprietes_mecaniques` (résistance, conductivité, densité), `proprietes_electrochimiques` (capacité spécifique, tension nominale, résistance interne). Ces attributs sont liés aux **spécifications matériaux** (datasheets fournisseurs) et aux **gammes de fabrication** (process plans).

Le sous-objet **FUNCTION** contient les attributs suivants : `requirements` (REQ-BAT-001 : capacité 4 800 mAh, tension 3,6 V, résistance < 18 mΩ), `performances` (capacité vs C-rate, capacité vs température, résistance vs température, autodécharge), `contraintes_securite` (modes de défaillance, mécanismes de protection, taux de défaillance), `normes` (ISO 26262 ASIL-D, GB/T 31467, UNECE R100, FMVSS 305, SAE J3061, UN 38.3, directive 2006/66/CE). Ces attributs sont liés aux **test cases** (TEST-BAT-001) et aux **documents de certification** (certificats ISO 26262, rapports de tests GB/T 31467).

### Traçabilité Tri-Dimensionnelle

La traçabilité dans le SST F³ est **tri-dimensionnelle** : chaque requirement (FUNCTION) est lié à une spécification matériau (FORM) qui est elle-même liée à une interface (FIT). Cette traçabilité garantit qu'une modification d'un requirement se propage automatiquement aux matériaux et aux interfaces.

Par exemple, si le requirement REQ-BAT-001 est modifié pour augmenter la capacité de 4 800 mAh à 5 000 mAh (+4,2%), le SST détecte automatiquement les impacts :

**Impact FORM** : augmentation de la masse de matériau actif de 24 g à 25 g (+4,2%), augmentation de l'épaisseur de la couche de cathode de 70 µm à 73 µm (+4,3%).

**Impact FIT** : augmentation du poids de la cellule de 69 g à 70 g (+1,4%), augmentation de la longueur de la cellule de 70,00 mm à 70,30 mm (+0,4%) pour accommoder l'épaisseur supplémentaire de cathode.

**Impact normes** : revalidation GB/T 31467 (nouveaux tests thermiques avec masse modifiée), mise à jour FMEA ISO 26262 (impact sur les modes de défaillance thermiques).

**Impact tests** : mise à jour TEST-BAT-001 (nouveaux profils de décharge pour valider la capacité 5 000 mAh).

**Impact BOM** : mise à jour de la nomenclature (masse cellule 70 g au lieu de 69 g), impact sur le poids total du pack (+ 4,9 kg pour 4 920 cellules).

**Délai** : 3 mois (1 mois développement nouvelle cathode, 1 mois validation tests, 1 mois revalidation normes).

**Coût** : + 0,50 € par cellule (matériau actif supplémentaire), soit + 2 460 € pour le pack (4 920 cellules × 0,50 €).

**Recommandation** : Approuver l'augmentation de capacité si le gain d'autonomie (+4,2%, soit 25 km supplémentaires) justifie le surcoût (+ 2 460 €) et le délai (3 mois).

### Automatisation de l'Analyse d'Impact

L'analyse d'impact F³ est **automatisée** dans le SST grâce à un **moteur de règles** (rule engine) qui encode les relations de dépendance entre les dimensions FIT, FORM et FUNCTION.

Les **règles d'impact** incluent :

**Règle 1** : Si `FORM.materiaux.cathode` change, alors impacter `FUNCTION.performances.capacite_specifique`, `FUNCTION.performances.tension_nominale`, `FUNCTION.performances.stabilite_thermique`, `FORM.proprietes_electrochimiques`, `FIT.poids`, `FIT.interfaces_thermiques`.

**Règle 2** : Si `FUNCTION.requirements.capacite_nominale` change, alors impacter `FORM.materiaux.masse_materiau_actif`, `FORM.geometrie_interne.epaisseur_cathode`, `FIT.dimensions_externes.longueur`, `FIT.poids`.

**Règle 3** : Si `FIT.dimensions_externes` change, alors impacter `FORM.geometrie_interne.volume_disponible`, `FUNCTION.performances.densite_energetique_volumetrique`, `normes.UNECE_R100` (revalidation crash tests si dimensions modifiées).

**Règle 4** : Si `FORM.procedes_fabrication` change, alors impacter `FORM.proprietes_mecaniques`, `FORM.proprietes_electrochimiques`, `FUNCTION.performances.duree_vie`, `normes.ISO_26262` (revalidation FMEA si procédé modifié).

Le moteur de règles est implémenté en **Python** et s'exécute en moins de **5 secondes** pour analyser les impacts d'une modification sur les trois dimensions F³. Les résultats sont affichés dans un **rapport d'impact** structuré (format JSON) contenant les dimensions impactées, les attributs modifiés, les normes à revalider, les tests à refaire, le coût et le délai.

---

## Conclusion

La méthodologie **Fit-Form-Function (F³)** appliquée à la cellule de batterie Li-ion 21700 démontre la puissance de l'approche tri-dimensionnelle pour garantir une traçabilité exhaustive et une analyse d'impact automatique dans le **Single Source of Truth (SST)** automobile.

En structurant chaque pièce selon les trois dimensions complémentaires **FIT** (interfaces et assemblage), **FORM** (géométrie et matériaux) et **FUNCTION** (exigences et performances), le SST permet de détecter automatiquement les impacts d'une modification sur les normes (ISO 26262, GB/T 31467, UNECE R100, FMVSS 305), la réglementation (homologations, certifications), la technique (architecture, BOM, tests), le coût (CAPEX, OPEX) et la chaîne d'approvisionnement (fournisseurs, délais).

L'exemple concret du changement de chimie **NMC 811 → LFP** illustre la complexité des impacts tri-dimensionnels : tension nominale -11% (FUNCTION), poids pack +22% (FIT), coût -30% (FORM), durée de vie +100% (FUNCTION), sécurité améliorée (FUNCTION). Le SST détecte ces impacts en moins de 5 secondes et génère un rapport consolidé de 15 pages avec recommandation argumentée (approuver sous conditions).

Cette approche F³ positionne l'industrie automobile à l'état de l'art de la traçabilité normative et de la gestion du changement, garantissant la conformité réglementaire (ISO 26262 ASIL-D, GB/T 31467, UNECE R100, FMVSS 305), la sécurité fonctionnelle (taux de défaillance < 10 FIT) et la compétitivité économique (réduction du rework de 30-50% à 5-10%, gain de productivité 200 heures/an par ingénieur).

---

**Fin du Document**

---

**Auteur** : Équipe 82 - Hackathon Capgemini Engineering

**Date** : 27 novembre 2025

**Version** : 1.0

**Statut** : Final
