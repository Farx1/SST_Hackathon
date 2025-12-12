# Guide Explicatif Détaillé des Scénarios d'Architecture F/L/T

**Single Source of Truth pour l'Industrie Automobile**

**Document de Référence Technique**

**Équipe 82 - Hackathon Capgemini Engineering**

**Date** : 27 novembre 2025

---

## Table des Matières

1. [Introduction au Modèle F/L/T](#introduction-au-modèle-flt)
2. [Scénario 1 : Architecture Centralisée](#scénario-1--architecture-centralisée)
   - [Niveau Fonctionnel (F)](#niveau-fonctionnel-f---scénario-1)
   - [Niveau Logique (L)](#niveau-logique-l---scénario-1)
   - [Niveau Technique (T)](#niveau-technique-t---scénario-1)
3. [Scénario 2 : Architecture Fédérée](#scénario-2--architecture-fédérée)
   - [Niveau Fonctionnel (F)](#niveau-fonctionnel-f---scénario-2)
   - [Niveau Logique (L)](#niveau-logique-l---scénario-2)
   - [Niveau Technique (T)](#niveau-technique-t---scénario-2)
4. [Analyse Comparative Détaillée](#analyse-comparative-détaillée)
5. [Recommandations et Conclusion](#recommandations-et-conclusion)

---

## Introduction au Modèle F/L/T

Le modèle d'architecture **F/L/T** (Fonctionnel / Logique / Technique) est une approche structurée permettant de décrire un système d'information à trois niveaux d'abstraction complémentaires. Cette méthodologie, largement utilisée dans l'ingénierie des systèmes complexes, offre une vision holistique depuis les besoins métiers jusqu'à l'infrastructure technique.

### Les Trois Niveaux d'Architecture

Le **niveau Fonctionnel (F)** décrit **ce que le système doit faire** du point de vue métier. Il identifie les fonctions principales, les acteurs, les flux de données et les exigences fonctionnelles sans considération technique. Dans le contexte automobile, ce niveau couvre l'ensemble du véhicule, ses systèmes (propulsion, ADAS, châssis, etc.), les sous-systèmes critiques et les pièces individuelles avec leur traçabilité normative.

Le **niveau Logique (L)** définit **comment le système est organisé** en termes de composants logiciels, de flux d'information et d'interactions entre modules. Il traduit les besoins fonctionnels en une architecture applicative cohérente, en identifiant les référentiels de données (PLM, ALM, etc.), les mécanismes de synchronisation (CDC, ESB) et les outils métiers connectés. Ce niveau reste indépendant des choix technologiques spécifiques.

Le **niveau Technique (T)** spécifie **avec quelles technologies le système est implémenté**. Il détaille l'infrastructure matérielle (serveurs, stockage, réseau), les plateformes logicielles (Kubernetes, bases de données, middleware), les mécanismes de sécurité (IAM, chiffrement, pare-feu) et les outils de monitoring. Ce niveau garantit que l'architecture logique peut être déployée de manière performante, sécurisée et maintenable.

### Pourquoi Trois Niveaux ?

Cette séparation en trois couches permet de **dissocier les préoccupations** : les décisions métiers (F) ne sont pas polluées par les contraintes techniques (T), et l'architecture logicielle (L) peut évoluer indépendamment de l'infrastructure sous-jacente. Cette approche facilite la communication entre parties prenantes (métier, architectes, développeurs, ops), simplifie la maintenance et l'évolution du système, et permet de comparer objectivement différentes solutions architecturales.

Dans le cadre de notre projet **Single Source of Truth** pour l'industrie automobile, nous avons appliqué ce modèle F/L/T à deux scénarios d'architecture distincts : **Centralisé** et **Fédéré**. Les sections suivantes détaillent chaque niveau pour chaque scénario.

---

## Scénario 1 : Architecture Centralisée

### Vue d'Ensemble de l'Architecture Complète

L'architecture centralisée repose sur un **PLM unique Windchill** comme Single Source of Truth, avec **CDC (Change Data Capture) Debezium/Kafka** pour synchronisation temps réel (<5 sec) vers 6 outils métiers. Cette architecture intègre les **boucles de validation MiL/SiL/HiL** (Model/Software/Hardware-in-the-Loop), la **gestion de configuration SUP.9/SUP.8/SUP.10** (Defect/Config/CR Management) et le **management projet MAN.3** pour orchestrer le développement sur 18 mois.

![Architecture PLM Centralisée Complète](../diagrams/alm_plm_architecture_complete.png)

**Points clés de l'architecture complète** :

- **Boucles MiL/SiL/HiL** : Validation itérative à 3 niveaux (Système, Software, Hardware) avec feedback automatique <5 sec
- **Gestion Configuration** : SUP.9 (Defect Mgt) → SUP.8 (Config Mgt) → SUP.10 (CR Mgt) avec traçabilité 100% automatique
- **Management Projet** : MAN.3 orchestre SYS/SW/HW sur 18 mois avec jalons M6/M12/M18
- **Modification en Cascade** : REQ-BAT-001 (4850→5000 mAh) déclenche cascade SYS→SW→HW avec dépendances temporelles (SWE.5 attend HWE.4, HWE.5 attend SWE.5, SYS.4 attend SWE.6+HWE.6)

L'architecture centralisée repose sur un **PLM unique** (Product Lifecycle Management) comme source de vérité centrale pour tous les artefacts du cycle de vie produit (requirements, design, BOM, tests, documents). Cette approche privilégie la **cohérence globale** et la **traçabilité automatique** au prix d'une migration plus complexe.

### Niveau Fonctionnel (F) - Scénario 1

#### Couverture Complète du Véhicule

Le niveau fonctionnel du scénario centralisé couvre l'intégralité du véhicule électrique connecté, structuré en **5 systèmes principaux** et **20 sous-systèmes critiques** représentant environ **8 500 pièces** traçables. Cette couverture exhaustive garantit qu'aucun élément du véhicule n'échappe à la traçabilité normative.

Les **cinq systèmes principaux** sont :

**Système de Propulsion Électrique** : Ce système regroupe la batterie haute tension (cellules, modules, BMS), le moteur électrique (rotor, stator, refroidissement), l'onduleur de puissance (IGBT, contrôleur) et le système de charge (chargeur embarqué, connecteur CCS2). Chaque composant est lié à des exigences de sécurité fonctionnelle (ISO 26262 ASIL-D pour la batterie et l'onduleur) et à des normes de performance énergétique (WLTP, EPA).

**Système ADAS (Advanced Driver Assistance Systems)** : Ce système inclut les capteurs de perception (caméras, radars, lidars), l'ECU de fusion (NVIDIA Orin ou équivalent), les algorithmes de décision (détection piétons, freinage d'urgence, maintien de voie) et les actionneurs (freinage, direction). La traçabilité couvre les exigences de cybersécurité (UNECE R155) et de mises à jour logicielles (UNECE R156).

**Système de Châssis et Freinage** : Ce système comprend la suspension (amortisseurs, ressorts, bras de suspension), le système de freinage (étriers, disques, ABS, ESP), la direction assistée électrique et les roues/pneus. Les exigences de sécurité passive (FMVSS 135 pour le freinage) et de tenue de route sont traçables jusqu'aux pièces individuelles.

**Système d'Infodivertissement et Connectivité** : Ce système regroupe l'écran central tactile, le système d'exploitation embarqué (Android Automotive, Linux), les modules de connectivité (4G/5G, Wi-Fi, Bluetooth) et les services cloud (navigation, OTA). La traçabilité couvre les exigences de protection des données personnelles (RGPD) et de cybersécurité.

**Système de Carrosserie et Sécurité Passive** : Ce système inclut la structure monocoque (acier, aluminium), les airbags (frontaux, latéraux, rideaux), les ceintures de sécurité et les zones de déformation programmée. Les exigences de crash-test (Euro NCAP 5 étoiles, IIHS Top Safety Pick) sont traçables jusqu'aux matériaux et procédés de fabrication.

#### Trois Exemples Concrets de Single Source of Truth

Pour illustrer concrètement le fonctionnement du SST centralisé, nous détaillons trois exemples de pièces critiques avec leur traçabilité complète.

**Exemple SST 1 : Cellule de Batterie Li-ion 21700**

La cellule de batterie lithium-ion au format 21700 (21 mm de diamètre, 70 mm de longueur) avec une capacité de 4 800 mAh est un composant critique du système de propulsion. Dans le PLM central, cette pièce est identifiée par le **requirement REQ-BAT-001** qui spécifie les caractéristiques électrochimiques (tension nominale 3,6 V, capacité minimale 4 800 mAh, résistance interne < 18 mΩ), les performances thermiques (plage de fonctionnement -20°C à +60°C) et les exigences de durée de vie (80% de capacité après 1 500 cycles).

Cette cellule est soumise à deux normes principales : **ISO 26262 ASIL-D** (sécurité fonctionnelle automobile) qui impose une analyse FMEA détaillée des modes de défaillance (court-circuit interne, emballement thermique) et des mécanismes de protection (BMS, fusibles thermiques), et **GB/T 31467** (norme chinoise de sécurité des batteries) qui exige des tests de résistance au feu, à l'écrasement et à la surcharge. Le **test TEST-BAT-001** valide le comportement de la cellule lors de cycles thermiques extrêmes (-40°C à +85°C, 100 cycles) pour garantir sa fiabilité en conditions réelles.

L'**analyse d'impact automatique** dans le PLM central permet de tracer les conséquences d'une modification de la chimie de la cellule (par exemple, passage de LFP à NMC 811 pour augmenter la densité énergétique). Le système identifie automatiquement les impacts sur la sécurité (risque thermique accru nécessitant un refroidissement renforcé), la certification (revalidation GB/T 31467 et ISO 26262), le coût (+ 2 500 € par véhicule) et la chaîne d'approvisionnement (nouveau fournisseur qualifié requis).

**Exemple SST 2 : ECU de Fusion NVIDIA Orin**

L'ECU (Electronic Control Unit) de fusion basé sur le processeur NVIDIA Orin offre une puissance de calcul de 254 TOPS (Tera Operations Per Second) pour traiter en temps réel les flux de données des capteurs ADAS (caméras, radars, lidars) et exécuter les algorithmes de perception et de décision. Dans le PLM central, ce composant est défini par le **requirement REQ-ADAS-015** qui impose une latence maximale de 50 ms entre la détection d'un obstacle et la commande de freinage d'urgence, une disponibilité de 99,999% (downtime < 5 minutes par an) et une résistance aux interférences électromagnétiques (ISO 11452).

Cet ECU est soumis à **ISO 26262 ASIL-D** (niveau de sécurité fonctionnelle le plus élevé) qui exige une architecture redondante (dual-core lockstep), des mécanismes de détection d'erreurs (ECC RAM, watchdog) et une validation exhaustive par simulation et tests HIL (Hardware-in-the-Loop). La norme **UNECE R155** (cybersécurité) impose un système de détection d'intrusion (IDS), un chiffrement des communications (TLS 1.3) et un mécanisme de mise à jour sécurisée (OTA avec signature cryptographique).

Le **test TEST-ADAS-015** valide le comportement de l'ECU dans des scénarios edge cases (piéton surgissant derrière un véhicule stationné, cycliste coupant la trajectoire de nuit, animal traversant en conditions de brouillard). Ces tests sont réalisés en simulation (CARLA, LGSVL) puis en conditions réelles sur piste d'essai. L'**analyse d'impact** permet de tracer les conséquences d'une montée de version du firmware (par exemple, amélioration de l'algorithme de détection piétons) : impact sur les performances (latence réduite de 50 ms à 42 ms), sur l'homologation (revalidation partielle UNECE R155) et sur le planning (6 semaines de tests de régression).

**Exemple SST 3 : Étrier de Frein en Aluminium Forgé**

L'étrier de frein en aluminium forgé (alliage 6061-T6) est dimensionné pour supporter une force de serrage de 12 kN (1 200 kg) sans déformation plastique. Dans le PLM central, cette pièce est définie par le **requirement REQ-BRAKE-003** qui spécifie les dimensions géométriques (tolérance ± 0,1 mm), les propriétés mécaniques (résistance à la traction > 310 MPa, limite élastique > 275 MPa) et les exigences de traitement de surface (anodisation dure 50 µm pour résistance à la corrosion).

Cet étrier est soumis à **ISO 26262 ASIL-C** (sécurité fonctionnelle) qui impose une analyse de fatigue (méthode des éléments finis) et des tests de durabilité, ainsi qu'à **FMVSS 135** (norme américaine de freinage) qui exige un test de freinage répété (100 freinages consécutifs à 100 km/h) sans dégradation des performances. Le **test TEST-BRAKE-003** valide la tenue en fatigue de l'étrier sur 1 million de cycles de serrage/desserrage, simulant 200 000 km de conduite urbaine.

L'**analyse d'impact** permet de tracer les conséquences d'un changement de matériau (par exemple, passage d'aluminium forgé à fonte GG25 pour réduire le coût) : impact sur le matériau (masse + 1,2 kg par étrier, résistance thermique améliorée), sur l'usinage (procédé de moulage différent, outillage à renouveler), sur la validation (nouveaux tests de fatigue et de corrosion) et sur le coût (- 15 € par étrier mais + 50 K€ d'outillage).

#### Analyse d'Impact Automatique et Traçabilité Bidirectionnelle

Le PLM central intègre un **moteur d'analyse d'impact automatique** qui évalue en temps réel les conséquences de toute modification sur cinq dimensions critiques.

La dimension **Normes** identifie automatiquement les normes impactées par une modification (ISO 26262, UNECE R155/R156, GB/T, FMVSS, SAE J3061) et génère une liste des chapitres à revalider. Par exemple, un changement de la chimie de batterie déclenche une alerte sur GB/T 31467 (tests thermiques à refaire) et ISO 26262 (FMEA à mettre à jour).

La dimension **Réglementation** vérifie la conformité aux réglementations locales (homologation européenne, chinoise, américaine) et identifie les procédures de revalidation nécessaires. Par exemple, une modification du logiciel ADAS déclenche une alerte UNECE R156 (procédure de validation OTA à suivre).

La dimension **Faisabilité Technique** évalue l'impact sur les performances du véhicule (autonomie, accélération, freinage, consommation) et sur les interfaces avec les autres systèmes. Par exemple, un changement de moteur électrique impacte le système de refroidissement (puissance thermique dissipée) et le système de charge (courant maximal admissible).

La dimension **Coût & Délai** estime l'impact financier (CAPEX outillage, OPEX production, coût pièce) et le délai de mise en œuvre (développement, validation, industrialisation). Par exemple, un changement de fournisseur de cellules de batterie entraîne un coût de qualification (200 K€) et un délai de 6 mois.

La dimension **Chaîne d'Approvisionnement** identifie les fournisseurs impactés, les risques de rupture d'approvisionnement et les alternatives possibles. Par exemple, un changement de matériau d'étrier de frein nécessite la qualification d'un nouveau fournisseur de fonte (délai 4 mois, coût 50 K€).

La **traçabilité bidirectionnelle** garantit que toute modification d'un élément (requirement, design, test, norme, pièce) est automatiquement propagée à tous les éléments liés. Par exemple, si le requirement REQ-BAT-001 est modifié pour augmenter la capacité minimale de 4 800 mAh à 5 000 mAh, le système identifie automatiquement les tests à refaire (TEST-BAT-001), les documents à mettre à jour (spécification technique, FMEA) et les normes à revalider (GB/T 31467).

---

### Niveau Logique (L) - Scénario 1

#### PLM Central : Windchill comme Source de Vérité Unique

Le niveau logique du scénario centralisé repose sur un **PLM unique** (PTC Windchill) qui centralise l'ensemble des artefacts du cycle de vie produit. Windchill est structuré en **six modules fonctionnels** couvrant toutes les phases du développement automobile.

Le module **Requirements Management** gère plus de **12 000 requirements** structurés selon la norme ISO 26262 (exigences système, logiciel, matériel, sécurité). Chaque requirement est tracé depuis les exigences client (autonomie > 500 km, accélération 0-100 km/h < 6 s) jusqu'aux spécifications techniques détaillées (capacité batterie 85 kWh, puissance moteur 250 kW). Les requirements sont liés aux normes applicables (ISO 26262, UNECE R155, GB/T) et aux tests de validation.

Le module **Design & CAD** centralise les modèles 3D (CATIA V6, Siemens NX) de l'ensemble du véhicule, soit environ **8 500 pièces** avec leur géométrie, leurs matériaux, leurs tolérances et leurs interfaces. Les modèles CAO sont versionnés et liés aux requirements correspondants (par exemple, le modèle 3D de l'étrier de frein est lié à REQ-BRAKE-003).

Le module **Bill of Materials (BOM)** gère la nomenclature complète du véhicule avec les variantes de configuration (motorisation, finition, options), les fournisseurs qualifiés, les coûts unitaires et les délais d'approvisionnement. La BOM est structurée en BOM Engineering (vue fonctionnelle), BOM Manufacturing (vue production) et BOM Service (vue après-vente).

Le module **Change Management** orchestre les processus de modification (ECR - Engineering Change Request, ECO - Engineering Change Order) avec workflow d'approbation multi-niveaux (ingénieur, architecte, chef de projet, qualité, achats). Chaque modification est tracée avec son impact technique, financier et planning.

Le module **Documents** centralise l'ensemble de la documentation technique (spécifications, rapports de tests, certificats de conformité, manuels utilisateur) avec gestion des versions, des traductions et des droits d'accès. Les documents sont liés aux requirements et aux pièces correspondantes.

Le module **Quality & Compliance** gère les plans de validation (DVVP - Design Verification & Validation Plan), les rapports de tests (DVVR - Design Verification & Validation Report), les non-conformités (NCR - Non-Conformance Report) et les audits qualité (IATF 16949, VDA 6.3). Les données qualité sont liées aux requirements et aux pièces pour garantir la traçabilité normative.

Windchill expose des **APIs bidirectionnelles** (REST, GraphQL, Webhooks) permettant aux outils métiers (Codebeamer, Jira, GitLab, TestRail, ANSYS, MATLAB) de lire et écrire des données dans le PLM. Par exemple, un test réalisé dans TestRail met automatiquement à jour le statut du requirement correspondant dans Windchill.

#### Change Data Capture (CDC) : Synchronisation Temps-Réel

La synchronisation entre le PLM central et les outils métiers est assurée par un mécanisme de **Change Data Capture (CDC)** basé sur **Debezium** et **Apache Kafka**. Ce mécanisme garantit une latence de synchronisation inférieure à **5 secondes** entre une modification dans Windchill et sa propagation dans tous les outils connectés.

Debezium est un connecteur open-source qui capture en temps réel les modifications dans la base de données PostgreSQL de Windchill (INSERT, UPDATE, DELETE) en lisant le journal de transactions (Write-Ahead Log). Chaque modification est transformée en événement JSON structuré contenant l'identifiant de l'objet modifié, le type de modification, les valeurs avant/après et un timestamp.

Ces événements sont publiés dans **cinq topics Kafka** correspondant aux cinq types d'artefacts principaux : **requirements** (modifications de requirements), **BOM** (modifications de nomenclature), **changes** (demandes de modification ECR/ECO), **tests** (résultats de tests), **documents** (ajout/modification de documents).

Les outils métiers consomment les événements Kafka qui les concernent et mettent à jour leurs données locales. Par exemple, Codebeamer (ALM) consomme le topic **requirements** pour synchroniser les exigences, Jira (gestion de projet) consomme le topic **changes** pour créer des tickets de modification, GitLab (gestion de code) consomme le topic **requirements** pour lier les commits aux exigences, TestRail (gestion de tests) consomme le topic **tests** pour mettre à jour les résultats, ANSYS (simulation) consomme le topic **BOM** pour récupérer les propriétés matériaux, et MATLAB/Simulink (modélisation) consomme le topic **requirements** pour générer les modèles de simulation.

Cette architecture CDC garantit une **cohérence éventuelle** (eventual consistency) : toutes les modifications sont propagées en moins de 5 secondes, mais il peut exister un décalage temporaire entre le PLM et les outils métiers. Ce décalage est acceptable car il est très court et prévisible.

#### Workflow Concret : Changement de Chimie de Batterie

Pour illustrer concrètement le fonctionnement du niveau logique centralisé, nous détaillons le workflow complet d'une modification majeure : le changement de chimie de batterie de **LFP (Lithium Fer Phosphate)** à **NMC 811 (Nickel Manganèse Cobalt 8:1:1)** pour augmenter la densité énergétique de 160 Wh/kg à 250 Wh/kg et ainsi améliorer l'autonomie du véhicule de 450 km à 600 km.

**Étape 1 : Proposition de changement (t = 0 sec)** - Un ingénieur batterie propose le changement dans Windchill en créant une ECR (Engineering Change Request) avec la justification technique (gain d'autonomie + 33%), le coût estimé (+ 2 500 € par véhicule) et le planning (6 mois de développement + validation).

**Étape 2 : Déclenchement analyse d'impact automatique (t = 2 sec)** - Le PLM déclenche automatiquement l'analyse d'impact multi-dimensionnelle en interrogeant les bases de données de requirements, BOM, tests, normes et fournisseurs.

**Étape 3 : Impact Normes (t = 3 sec)** - Le moteur d'analyse identifie que la norme **GB/T 31467** (sécurité batterie Chine) reste applicable car la chimie NMC 811 est couverte, et que **ISO 26262 ASIL-D** reste applicable mais nécessite une mise à jour de la FMEA (risque thermique accru avec NMC 811).

**Étape 4 : Impact Réglementaire (t = 3,5 sec)** - Le moteur identifie que la réglementation **UNECE R100** (sécurité électrique) nécessite une revalidation car la densité énergétique augmente de 56%, ce qui modifie le comportement en cas de crash (énergie libérée plus élevée).

**Étape 5 : Impact Technique (t = 4 sec)** - Le moteur identifie que la densité énergétique supérieure (+ 56%) entraîne une dissipation thermique accrue (+ 35% de chaleur à évacuer), nécessitant une refonte du système de refroidissement (passage de refroidissement air à refroidissement liquide avec radiateur dédié).

**Étape 6 : Impact Coût (t = 4,5 sec)** - Le moteur estime le coût additionnel à **+ 2 500 € par véhicule** (cellules NMC 811 + 1 800 €, système refroidissement liquide + 700 €) et le lead time à **+ 6 mois** (qualification nouveau fournisseur cellules 3 mois, développement système refroidissement 3 mois).

**Étape 7 : Rapport consolidé (t = 5 sec)** - Le PLM génère un rapport d'impact consolidé de 15 pages détaillant les impacts techniques, normatifs, réglementaires, financiers et planning, avec une recommandation (approuver sous conditions : valider refroidissement liquide, revalider UNECE R100, qualifier fournisseur NMC 811).

**Étape 8 : Comité de décision (t = 1 semaine)** - Le comité de décision (chef de projet, architecte système, responsable qualité, responsable achats) étudie le rapport et décide d'approuver le changement avec les conditions suivantes : développer le système de refroidissement liquide en parallèle, lancer la qualification du fournisseur de cellules NMC 811 (CATL ou LG Energy Solution), et planifier les tests de revalidation UNECE R100.

**Étape 9 : Propagation des changements dans le PLM (t = 1 semaine + 1 jour)** - L'ingénieur met à jour le PLM avec les modifications approuvées : modification du requirement REQ-BAT-001 (capacité 85 kWh, chimie NMC 811, densité 250 Wh/kg), création d'un nouveau requirement REQ-COOL-002 (refroidissement liquide batterie, débit 10 L/min, ΔT < 5°C), mise à jour de la BOM (ajout radiateur, pompe, échangeur thermique), mise à jour des tests (TEST-BAT-001 avec profil thermique NMC 811).

**Étape 10 : Synchronisation CDC (t = 1 semaine + 1 jour + 5 sec)** - Debezium capture les modifications dans la base PostgreSQL de Windchill et publie les événements dans les topics Kafka **requirements**, **BOM** et **tests**. En moins de 5 secondes, tous les outils métiers sont synchronisés : Codebeamer met à jour les exigences, Jira crée les tickets de développement (refroidissement liquide), GitLab notifie les développeurs, TestRail met à jour les plans de tests, ANSYS récupère les nouvelles propriétés thermiques NMC 811, et MATLAB/Simulink régénère les modèles de simulation thermique.

Ce workflow démontre la **puissance du PLM centralisé** : une modification complexe impactant 5 dimensions (normes, réglementation, technique, coût, supply chain) est analysée automatiquement en 5 secondes, et la décision est propagée à tous les outils métiers en moins de 5 secondes supplémentaires. La **latence totale de synchronisation** est de **3 à 5 secondes**, soit **20 fois plus rapide** que le scénario fédéré (60 à 90 secondes).

---

### Niveau Technique (T) - Scénario 1

#### Infrastructure Kubernetes Haute Disponibilité

Le niveau technique du scénario centralisé repose sur une infrastructure **Kubernetes 1.28** déployée sur **3 nodes** (nœuds) pour garantir la haute disponibilité et la résilience. Chaque node est équipé de **64 vCPU** (processeurs virtuels Intel Xeon Scalable 3ème génération) et **256 GB de RAM DDR4** pour supporter les charges de travail intensives du PLM Windchill et des outils de synchronisation.

Le cluster Kubernetes est configuré en mode **multi-master** avec 3 nœuds control plane (etcd, kube-apiserver, kube-scheduler, kube-controller-manager) pour éliminer le point de défaillance unique. Les workloads applicatifs (Windchill, Debezium, Kafka) sont déployés sur les 3 nœuds worker avec des **pod anti-affinity rules** garantissant qu'aucun pod critique n'est colocalisé sur le même nœud physique.

Le **stockage persistant** est assuré par un système **NetApp FAS9000** offrant **500 TB de capacité** (dont 300 TB pour les fichiers CAO, 100 TB pour les documents, 50 TB pour les bases de données, 50 TB pour les backups) et **250 000 IOPS** (Input/Output Operations Per Second) en lecture/écriture aléatoire. Le stockage est configuré en **RAID 6** (tolérance à 2 pannes disques simultanées) avec des disques SSD NVMe pour les données chaudes (accès fréquent) et des disques SAS pour les données froides (archivage).

La **base de données PostgreSQL 15** est déployée en mode **Primary + 2 Replicas** avec réplication synchrone (synchronous_commit = on) pour garantir la cohérence des données. Le nœud Primary gère les écritures, les 2 Replicas gèrent les lectures et peuvent être promues en Primary en cas de panne (failover automatique en moins de 30 secondes via Patroni). La base PostgreSQL stocke l'ensemble des métadonnées Windchill (requirements, BOM, documents, users, workflows) soit environ **2 TB de données** avec un taux de croissance de 20% par an.

Le **cluster Kafka 3.6** est déployé sur **3 brokers** (serveurs Kafka) avec **32 vCPU** et **128 GB de RAM** chacun, offrant une capacité de traitement de **10 000 événements par seconde** avec une latence médiane de **2 ms**. Les topics Kafka sont configurés avec un **replication factor de 3** (chaque message est répliqué sur 3 brokers) et un **min.insync.replicas de 2** (au moins 2 brokers doivent confirmer l'écriture avant de considérer le message comme persisté). Le stockage Kafka utilise des disques SSD NVMe avec une rétention de **7 jours** (168 heures) pour les événements, soit environ **5 TB de données** en régime permanent.

#### Sécurité Multi-Couches

La sécurité du scénario centralisé repose sur une approche **defense-in-depth** avec quatre couches de protection.

La couche **IAM (Identity & Access Management)** est assurée par **Keycloak** (solution open-source de gestion d'identité) intégré avec l'**Active Directory** de l'entreprise via **LDAP**. Keycloak gère l'authentification unique (**SSO - Single Sign-On**) permettant aux utilisateurs de se connecter une seule fois pour accéder à Windchill, Codebeamer, Jira, GitLab et tous les outils métiers. L'authentification est renforcée par **MFA (Multi-Factor Authentication)** obligatoire pour les comptes à privilèges (administrateurs, architectes) via TOTP (Time-based One-Time Password) ou SMS. Les droits d'accès sont gérés par **RBAC (Role-Based Access Control)** avec 12 rôles prédéfinis (ingénieur, architecte, chef de projet, qualité, achats, lecture seule, etc.) et des permissions granulaires au niveau objet (lecture, écriture, suppression, approbation).

La couche **Firewall & WAF** est assurée par des **pare-feu Palo Alto PA-5220** en mode actif/passif (haute disponibilité) filtrant le trafic réseau entrant/sortant selon des règles strictes (whitelist des IP autorisées, blocage des ports non utilisés, inspection deep packet). Un **WAF Cloudflare** protège les applications web (Windchill, Codebeamer, Jira) contre les attaques OWASP Top 10 (injection SQL, XSS, CSRF, etc.) avec des règles de détection comportementales et des listes noires d'IP malveillantes mises à jour en temps réel.

La couche **IDS/IPS & SIEM** est assurée par **Suricata** (Intrusion Detection/Prevention System open-source) analysant le trafic réseau en temps réel pour détecter les comportements suspects (scan de ports, tentatives de brute-force, exfiltration de données) et bloquer automatiquement les attaques. Les logs de sécurité (pare-feu, WAF, IDS, authentifications) sont centralisés dans un **SIEM Splunk** qui corrèle les événements, génère des alertes en cas d'incident (tentative d'intrusion, accès non autorisé) et produit des rapports de conformité (ISO 27001, SOC 2).

La couche **Chiffrement & Secrets** est assurée par **TLS 1.3** (Transport Layer Security) pour toutes les communications réseau (HTTPS, Kafka, PostgreSQL) avec des certificats X.509 émis par une PKI interne (autorité de certification privée). Les secrets (mots de passe, clés API, certificats) sont stockés dans **HashiCorp Vault** (coffre-fort de secrets) avec chiffrement AES-256, rotation automatique des secrets tous les 90 jours et audit trail de tous les accès. Les données sensibles dans PostgreSQL (données personnelles, propriété intellectuelle) sont chiffrées au repos (Transparent Data Encryption) et en transit (SSL/TLS).

#### Monitoring & Observabilité

Le monitoring du scénario centralisé repose sur une stack d'observabilité complète couvrant les métriques, les logs et les traces distribuées.

Les **métriques** sont collectées par **Prometheus** (système de monitoring open-source) qui scrape toutes les 15 secondes les endpoints `/metrics` des applications (Windchill, Kafka, PostgreSQL, Kubernetes) et stocke les time-series dans une base TSDB (Time Series Database) avec rétention de 30 jours. **Alertmanager** (composant Prometheus) génère des alertes en cas de dépassement de seuils (CPU > 80%, RAM > 90%, latence Kafka > 10 ms, erreurs HTTP 5xx > 1%) et les envoie par email, Slack ou PagerDuty aux équipes d'exploitation.

Les **logs** sont collectés par la stack **ELK (Elasticsearch, Logstash, Kibana)** avec **Filebeat** (agent de collecte) déployé sur tous les pods Kubernetes pour récupérer les logs applicatifs (stdout/stderr) et les envoyer à **Logstash** (pipeline de traitement) qui parse, enrichit et indexe les logs dans **Elasticsearch** (moteur de recherche) avec rétention de 90 jours (soit environ 500 GB de logs). **Kibana** (interface de visualisation) permet de rechercher, filtrer et analyser les logs en temps réel avec des dashboards prédéfinis (taux d'erreurs, top requêtes lentes, top utilisateurs actifs).

Les **traces distribuées** sont collectées par **Jaeger** (système de tracing open-source) qui instrumente les applications avec OpenTelemetry pour capturer les spans (unités de travail) et reconstituer les traces complètes des requêtes traversant plusieurs services (Windchill → Kafka → Debezium → PostgreSQL). Jaeger permet d'identifier les goulots d'étranglement (services lents), les erreurs de communication entre services et les dépendances entre composants.

Les **dashboards Grafana** agrègent les métriques Prometheus, les logs Elasticsearch et les traces Jaeger dans des vues unifiées couvrant trois dimensions : **Performance** (latence P50/P95/P99, throughput, taux d'erreurs), **Business** (nombre de requirements créés/modifiés, nombre de tests exécutés, nombre d'ECR/ECO approuvées) et **Security** (tentatives d'authentification échouées, accès refusés, alertes IDS).

#### Performances & SLA

Le scénario centralisé offre des performances et un SLA (Service Level Agreement) de niveau production.

Le **SLA Uptime** est de **99,9%** (three nines) soit un downtime maximal de **43 minutes par mois** ou **8,76 heures par an**. Ce SLA est garanti par l'architecture haute disponibilité (multi-master Kubernetes, PostgreSQL Primary + 2 Replicas, Kafka 3 brokers) et par les procédures de maintenance sans interruption (rolling updates, blue/green deployments).

La **latence CDC** (Change Data Capture) est inférieure à **5 secondes** entre une modification dans Windchill et sa propagation dans tous les outils métiers. Cette latence se décompose en : capture Debezium (< 1 sec), publication Kafka (< 1 sec), consommation par les outils (< 3 sec). En régime nominal, la latence médiane est de **3 secondes**.

Le **throughput** (débit) du système est de **10 000 événements par seconde** (10K events/sec) soit environ **36 millions d'événements par heure** ou **864 millions d'événements par jour**. Ce throughput couvre largement les besoins d'un projet automobile (environ 1 000 modifications par jour en phase de développement intensif).

La **capacité utilisateurs** est de **500 utilisateurs concurrents** (connectés simultanément) avec un temps de réponse moyen de **200 ms** pour les opérations courantes (consultation requirement, mise à jour BOM, création ECR) et **2 secondes** pour les opérations complexes (génération rapport d'impact, export BOM complète).

---

## Scénario 2 : Architecture Fédérée

### Vue d'Ensemble de l'Architecture Complète

L'architecture fédérée repose sur **5 repositories distincts** (Windchill, Codebeamer, Teamcenter, Jira+GitLab, TestRail) interconnectés via **ESB MuleSoft** pour synchronisation différée (60-90 sec) + **Denodo** (Data Virtualization) + **MDM Informatica** (Master Data Management). Cette architecture intègre les mêmes **boucles MiL/SiL/HiL** mais avec latence élevée, et la **gestion de configuration SUP.9/SUP.8/SUP.10** avec traçabilité partielle manuelle.

![Architecture ALM Fédérée Complète](../diagrams/alm_federated_architecture_complete.png)

**Points clés de l'architecture complète** :

- **Boucles MiL/SiL/HiL** : Validation itérative à 3 niveaux mais avec latence 60-90 sec (vs <5 sec centralisé)
- **Gestion Configuration** : SUP.9 (Defect Mgt) → SUP.8 (Config Mgt) → SUP.10 (CR Mgt) avec traçabilité 60-70% manuelle
- **Management Projet** : MAN.3 orchestre SYS/SW/HW mais avec visibilité limitée (rapports manuels hebdomadaires)
- **Modification en Cascade** : REQ-BAT-001 (4850→5000 mAh) déclenche cascade SYS→SW→HW avec latence totale 5-8 min (vs <30 sec centralisé)
- **Défis** : 5 repositories à synchroniser, traçabilité partielle, risque incohérences, complexité ESB, coûts +67%

L'architecture fédérée conserve les **outils métiers existants** (Codebeamer pour requirements, Teamcenter pour CAO, Jira pour gestion de projet, GitLab pour code, TestRail pour tests) et les interconnecte via un **ESB (Enterprise Service Bus)** et une couche de **virtualisation de données**. Cette approche privilégie la **facilité d'adoption** (pas de changement d'outils) au prix d'une complexité accrue et d'une traçabilité partielle.

### Niveau Fonctionnel (F) - Scénario 2

#### Couverture Identique du Véhicule

Le niveau fonctionnel du scénario fédéré couvre exactement le même périmètre que le scénario centralisé : **5 systèmes principaux**, **20 sous-systèmes critiques** et environ **8 500 pièces** traçables. Les exigences fonctionnelles (autonomie, performances, sécurité) et les normes applicables (ISO 26262, UNECE R155/R156, GB/T, FMVSS) sont identiques.

La différence majeure réside dans la **répartition des données** : au lieu d'être centralisées dans un PLM unique, les données sont distribuées sur **trois référentiels principaux** avec des responsabilités distinctes.

**Référentiel 1 : Codebeamer (Requirements & Tests)** - Codebeamer (ALM de PTC) gère les **12 000+ requirements** structurés selon ISO 26262 et les **25 000+ test cases** avec leur statut d'exécution (passed, failed, blocked). Codebeamer est la source de vérité pour les exigences et les tests, mais ne gère pas la BOM ni les modèles CAO.

**Référentiel 2 : Teamcenter (CAO & BOM)** - Teamcenter (PLM de Siemens) gère les **8 500+ pièces** avec leurs modèles 3D (CATIA V6, Siemens NX), leurs propriétés matériaux et la nomenclature (BOM). Teamcenter est la source de vérité pour le design et la BOM, mais ne gère pas les requirements ni les tests.

**Référentiel 3 : Jira + GitLab (Développement Logiciel)** - Jira (gestion de projet Atlassian) gère les **user stories**, les **bugs** et les **ECR/ECO** (demandes de modification). GitLab (gestion de code) gère le **code source** des ECU (C/C++, AUTOSAR), les **configurations** (YAML, JSON) et les **scripts de build** (CMake, Bazel). Jira + GitLab sont la source de vérité pour le développement logiciel, mais ne gèrent pas les requirements système ni la BOM.

Cette répartition entraîne une **fragmentation de la traçabilité** : un requirement dans Codebeamer doit être manuellement lié à une pièce dans Teamcenter et à un ticket Jira, ce qui augmente le risque d'incohérence.

#### Trois Exemples SST Distribués

Les trois mêmes exemples de pièces critiques (cellule de batterie, ECU de fusion, étrier de frein) sont gérés dans le scénario fédéré, mais avec des sources de données différentes.

**Exemple SST 1 : Cellule de Batterie Li-ion 21700 (Sources Multiples)**

Le **requirement REQ-BAT-001** est stocké dans **Codebeamer** avec les spécifications électrochimiques (tension, capacité, résistance interne) et les liens vers les normes (ISO 26262 ASIL-D, GB/T 31467). Le **test TEST-BAT-001** (cycle thermique) est également stocké dans Codebeamer avec les résultats d'exécution.

La **pièce physique** (cellule 21700) est stockée dans **Teamcenter** avec le modèle 3D (dimensions, tolérances), les propriétés matériaux (densité, conductivité thermique) et le fournisseur (CATL, LG Energy Solution). La BOM indique que chaque module de batterie contient 12 cellules 21700.

Le **lien entre requirement et pièce** est géré par un **connecteur bidirectionnel** (Codebeamer ↔ Teamcenter) qui synchronise les identifiants : REQ-BAT-001 dans Codebeamer contient un champ `teamcenter_part_id` pointant vers la cellule 21700 dans Teamcenter, et inversement la cellule dans Teamcenter contient un champ `codebeamer_req_id` pointant vers REQ-BAT-001. Ce lien est **manuel** (l'ingénieur doit le créer explicitement) et **fragile** (si l'identifiant change dans un système, le lien est rompu).

L'**analyse d'impact** d'un changement de chimie (LFP → NMC 811) nécessite d'interroger **trois systèmes** : Codebeamer pour identifier les requirements et tests impactés, Teamcenter pour identifier les pièces et la BOM impactées, et Jira pour créer les tickets de modification. Cette analyse prend **15 à 30 secondes** (contre < 5 sec en centralisé) car elle nécessite des appels API successifs entre systèmes.

**Exemple SST 2 : ECU de Fusion NVIDIA Orin (Sources Multiples)**

Le **requirement REQ-ADAS-015** (latence < 50 ms) est stocké dans **Codebeamer** avec les liens vers ISO 26262 ASIL-D et UNECE R155. Le **test TEST-ADAS-015** (edge cases) est stocké dans **TestRail** (outil spécialisé gestion de tests) avec les scénarios de test (piéton surgissant, cycliste coupant la trajectoire) et les résultats.

La **pièce physique** (ECU Orin) est stockée dans **Teamcenter** avec le modèle 3D (dimensions, connecteurs), les propriétés électriques (consommation, dissipation thermique) et le fournisseur (NVIDIA, Bosch). La BOM indique que l'ECU Orin est intégré dans le module ADAS avec les capteurs (caméras, radars, lidars).

Le **code source** du logiciel embarqué (algorithmes de perception, fusion de capteurs) est stocké dans **GitLab** avec les commits, les branches et les tags de version. Chaque commit GitLab contient un message avec l'identifiant du requirement Codebeamer (par exemple, `feat: improve pedestrian detection (REQ-ADAS-015)`), mais ce lien est **textuel** (non structuré) et **non vérifié** (rien ne garantit que REQ-ADAS-015 existe dans Codebeamer).

L'**analyse d'impact** d'une montée de version du firmware nécessite d'interroger **quatre systèmes** : Codebeamer pour les requirements, Teamcenter pour la BOM, GitLab pour le code, et TestRail pour les tests. Cette analyse prend **20 à 40 secondes** et nécessite une **corrélation manuelle** des données (l'ingénieur doit identifier manuellement quels tests TestRail correspondent à quel requirement Codebeamer).

**Exemple SST 3 : Étrier de Frein en Aluminium Forgé (Sources Multiples)**

Le **requirement REQ-BRAKE-003** (force 12 kN, matériau aluminium 6061-T6) est stocké dans **Codebeamer** avec les liens vers ISO 26262 ASIL-C et FMVSS 135. Le **test TEST-BRAKE-003** (1 million de cycles) est stocké dans **TestRail** avec les résultats de fatigue.

La **pièce physique** (étrier) est stockée dans **Teamcenter** avec le modèle 3D (géométrie, tolérances), les propriétés mécaniques (résistance à la traction, limite élastique) et le fournisseur (Brembo, Continental). La BOM indique que l'étrier est assemblé avec les plaquettes de frein, les pistons et le liquide de frein.

Le **processus de fabrication** (forgeage, usinage, anodisation) est documenté dans **Teamcenter** avec les gammes de fabrication, les paramètres machines et les contrôles qualité. Les **non-conformités** (défauts de fabrication) sont enregistrées dans **Jira** avec les photos, les analyses de cause racine et les actions correctives.

L'**analyse d'impact** d'un changement de matériau (aluminium → fonte) nécessite d'interroger **trois systèmes** : Codebeamer pour les requirements et tests, Teamcenter pour la pièce et la BOM, et Jira pour créer les tickets de modification. Cette analyse prend **15 à 30 secondes** et nécessite une **vérification manuelle** de la cohérence (l'ingénieur doit vérifier que les propriétés mécaniques de la fonte satisfont REQ-BRAKE-003).

#### Analyse d'Impact Distribuée

L'analyse d'impact dans le scénario fédéré est **distribuée** sur les trois référentiels principaux (Codebeamer, Teamcenter, Jira + GitLab) et nécessite une **agrégation manuelle** des résultats.

Le **moteur d'analyse** interroge successivement les trois référentiels via leurs APIs REST :
1. **Codebeamer** : Quels requirements et tests sont impactés par la modification ?
2. **Teamcenter** : Quelles pièces et BOM sont impactées ?
3. **Jira + GitLab** : Quels tickets et commits sont liés aux requirements impactés ?

Les résultats sont agrégés dans un **rapport consolidé** généré par l'ESB (Enterprise Service Bus) en **15 à 30 secondes** (contre < 5 sec en centralisé). Ce délai est dû aux appels API successifs (latence réseau, temps de traitement par chaque système) et à la nécessité de corréler les données (identifier les liens entre requirements Codebeamer et pièces Teamcenter).

La **traçabilité** est **partielle** car elle dépend de la qualité des connecteurs bidirectionnels : si un lien est manquant ou erroné (par exemple, un requirement Codebeamer non lié à une pièce Teamcenter), l'analyse d'impact sera incomplète. Des audits réguliers (mensuels) sont nécessaires pour vérifier la cohérence des liens.

---

### Niveau Logique (L) - Scénario 2

#### Cinq Référentiels Distribués

Le niveau logique du scénario fédéré repose sur **cinq référentiels** indépendants, chacun gérant un domaine fonctionnel spécifique.

**Référentiel 1 : Windchill (Documents & Change Management)** - Windchill (PLM de PTC) gère les **documents techniques** (spécifications, rapports, certificats) et les **processus de modification** (ECR/ECO avec workflow d'approbation). Windchill contient environ **50 000 documents** (PDF, Word, Excel) avec versioning et gestion des droits d'accès. Les ECR/ECO sont créées dans Windchill puis synchronisées vers Jira pour le suivi opérationnel.

**Référentiel 2 : Codebeamer (Requirements & Compliance)** - Codebeamer (ALM de PTC) gère les **12 000+ requirements** structurés selon ISO 26262 et les **liens vers les normes** (ISO 26262, UNECE R155/R156, GB/T, FMVSS). Codebeamer contient également les **matrices de traçabilité** (requirements ↔ tests, requirements ↔ pièces) mais ces matrices sont **partielles** car elles dépendent des liens manuels créés par les ingénieurs.

**Référentiel 3 : Teamcenter (CAO, BOM & Manufacturing)** - Teamcenter (PLM de Siemens) gère les **8 500+ pièces** avec leurs modèles 3D (CATIA V6, Siemens NX), la **BOM** (nomenclature) avec les variantes de configuration, et les **gammes de fabrication** (processus, machines, contrôles qualité). Teamcenter contient environ **300 TB de données CAO** et **100 TB de documents manufacturing**.

**Référentiel 4 : Jira + GitLab (Développement Logiciel)** - Jira (gestion de projet Atlassian) gère les **user stories** (fonctionnalités logicielles), les **bugs** et les **ECR/ECO** synchronisées depuis Windchill. GitLab (gestion de code) gère le **code source** des ECU (environ **5 millions de lignes de code** C/C++ AUTOSAR), les **configurations** (YAML, JSON) et les **pipelines CI/CD** (build, tests unitaires, tests d'intégration). GitLab contient environ **50 GB de code** avec historique complet (10 ans de commits).

**Référentiel 5 : TestRail (Gestion de Tests)** - TestRail (outil spécialisé de gestion de tests) gère les **25 000+ test cases** avec leurs scénarios, leurs données de test, leurs résultats d'exécution (passed, failed, blocked) et les **campagnes de tests** (régression, validation, homologation). TestRail est synchronisé avec Codebeamer pour lier les tests aux requirements, mais cette synchronisation est **unidirectionnelle** (TestRail → Codebeamer) et **manuelle** (déclenchée par l'ingénieur test).

#### ESB (Enterprise Service Bus) : MuleSoft

L'interconnexion entre les cinq référentiels est assurée par un **ESB MuleSoft** (Enterprise Service Bus) qui orchestre les flux de données et garantit la cohérence éventuelle.

MuleSoft expose des **APIs REST** pour chaque référentiel (Windchill, Codebeamer, Teamcenter, Jira, GitLab, TestRail) et implémente des **connecteurs bidirectionnels** permettant de synchroniser les données entre systèmes. Par exemple, le connecteur **Windchill ↔ Jira** synchronise les ECR/ECO : lorsqu'une ECR est créée dans Windchill, MuleSoft crée automatiquement un ticket Jira correspondant ; lorsque le ticket Jira est fermé, MuleSoft met à jour le statut de l'ECR dans Windchill.

MuleSoft implémente également des **transformations de données** pour adapter les formats entre systèmes. Par exemple, un requirement dans Codebeamer est structuré selon ISO 26262 (ID, titre, description, ASIL, validation) tandis qu'une user story dans Jira est structurée selon Agile (ID, titre, description, story points, sprint). MuleSoft transforme les requirements Codebeamer en user stories Jira en mappant les champs (ASIL → priorité, validation → critères d'acceptation).

La **latence de synchronisation** via MuleSoft est de **60 à 90 secondes** en moyenne (contre 3-5 sec en centralisé) car chaque modification nécessite plusieurs étapes : détection du changement dans le référentiel source (polling toutes les 30 sec), transformation des données (5-10 sec), propagation vers les référentiels cibles (appels API successifs, 20-40 sec), et vérification de cohérence (10-20 sec).

#### Virtualisation de Données : Denodo

Pour compenser la fragmentation des données, le scénario fédéré utilise une couche de **virtualisation de données Denodo** qui offre une **vue unifiée** des cinq référentiels sans dupliquer les données.

Denodo expose une **API GraphQL** permettant d'interroger simultanément les cinq référentiels avec une seule requête. Par exemple, la requête GraphQL suivante récupère un requirement Codebeamer avec la pièce Teamcenter associée, le test TestRail correspondant et les commits GitLab liés :

```graphql
query {
  requirement(id: "REQ-BAT-001") {
    id
    title
    description
    asil
    part {  # Jointure Codebeamer → Teamcenter
      id
      name
      material
      supplier
    }
    tests {  # Jointure Codebeamer → TestRail
      id
      name
      status
      results
    }
    commits {  # Jointure Codebeamer → GitLab
      id
      message
      author
      date
    }
  }
}
```

Denodo traduit cette requête GraphQL en **appels API REST** vers les cinq référentiels, récupère les données, effectue les **jointures** (basées sur les identifiants croisés) et retourne un **JSON unifié**. Cette opération prend **5 à 15 secondes** selon la complexité de la requête et la charge des systèmes.

Denodo implémente également un **cache intelligent** qui stocke les résultats des requêtes fréquentes pendant **5 minutes** pour réduire la latence et la charge sur les référentiels. Le cache est invalidé automatiquement lorsque les données sources sont modifiées (via des webhooks MuleSoft).

#### MDM (Master Data Management) : Informatica

Pour garantir la cohérence des **données de référence** (fournisseurs, matériaux, normes, utilisateurs), le scénario fédéré utilise un **MDM Informatica** (Master Data Management) qui centralise ces données et les synchronise vers les cinq référentiels.

Le MDM gère environ **5 000 fournisseurs** qualifiés (nom, adresse, contact, certifications ISO 9001/IATF 16949), **2 000 matériaux** (propriétés mécaniques, thermiques, électriques, coût), **50 normes** (ISO 26262, UNECE, GB/T, FMVSS, SAE) et **500 utilisateurs** (nom, email, rôle, droits d'accès).

Lorsqu'un fournisseur est créé ou modifié dans le MDM, Informatica propage automatiquement la modification vers Teamcenter (BOM), Windchill (documents), Codebeamer (requirements) et Jira (tickets). Cette synchronisation prend **30 à 60 secondes** et garantit que tous les référentiels utilisent les mêmes données de référence (pas de doublons, pas d'incohérences).

#### Workflow Concret : Changement de Chimie de Batterie

Le même workflow de changement de chimie de batterie (LFP → NMC 811) est plus complexe dans le scénario fédéré car il nécessite d'interagir avec **cinq systèmes** au lieu d'un seul.

**Étape 1 : Proposition de changement (t = 0 sec)** - Un ingénieur batterie crée une ECR dans **Windchill** avec la justification technique, le coût estimé et le planning.

**Étape 2 : Synchronisation ECR vers Jira (t = 30 sec)** - MuleSoft détecte la nouvelle ECR dans Windchill (polling toutes les 30 sec) et crée automatiquement un ticket Jira correspondant.

**Étape 3 : Analyse d'impact distribuée (t = 60 sec)** - Le moteur d'analyse (implémenté dans MuleSoft) interroge successivement les cinq référentiels :
- **Codebeamer** : Quels requirements sont impactés ? (REQ-BAT-001, REQ-COOL-002)
- **Teamcenter** : Quelles pièces sont impactées ? (cellule 21700, radiateur refroidissement)
- **TestRail** : Quels tests sont impactés ? (TEST-BAT-001, TEST-COOL-001)
- **GitLab** : Quels commits sont liés ? (aucun, car changement hardware)
- **MDM Informatica** : Quels fournisseurs sont impactés ? (CATL, LG Energy Solution)

**Étape 4 : Agrégation des résultats (t = 90 sec)** - MuleSoft agrège les résultats des cinq référentiels et génère un rapport d'impact consolidé de 15 pages. Ce rapport est stocké dans **Windchill** et lié à l'ECR.

**Étape 5 : Comité de décision (t = 1 semaine)** - Le comité de décision étudie le rapport et approuve le changement avec conditions.

**Étape 6 : Propagation des changements (t = 1 semaine + 3 min)** - L'ingénieur met à jour manuellement les cinq référentiels :
- **Codebeamer** : Modification de REQ-BAT-001, création de REQ-COOL-002 (30 sec)
- **Teamcenter** : Mise à jour de la BOM (ajout radiateur, pompe, échangeur), mise à jour du modèle 3D de la batterie (60 sec)
- **TestRail** : Mise à jour de TEST-BAT-001 avec nouveau profil thermique NMC 811 (30 sec)
- **Jira** : Création de tickets pour développer le refroidissement liquide (30 sec)
- **Windchill** : Mise à jour de l'ECR avec le statut "Approuvé" (30 sec)

**Étape 7 : Synchronisation ESB (t = 1 semaine + 5 min)** - MuleSoft détecte les modifications dans les cinq référentiels (polling toutes les 30 sec) et propage les changements vers les systèmes liés. La **latence totale de synchronisation** est de **60 à 90 secondes** par référentiel, soit **5 à 7,5 minutes** pour synchroniser les cinq référentiels.

Ce workflow démontre la **complexité du scénario fédéré** : une modification nécessite d'interagir avec cinq systèmes, l'analyse d'impact prend 90 secondes (contre 5 sec en centralisé), et la synchronisation complète prend 5 à 7,5 minutes (contre 5 sec en centralisé). La **latence totale** est **20 fois supérieure** au scénario centralisé.

---

### Niveau Technique (T) - Scénario 2

#### Cinq Infrastructures Séparées

Le niveau technique du scénario fédéré repose sur **cinq infrastructures indépendantes**, une pour chaque référentiel, ce qui augmente la complexité opérationnelle et le coût.

**Infrastructure 1 : Windchill** - Déployée sur **2 serveurs** (actif/passif) avec **32 vCPU** et **128 GB RAM** chacun, base de données **Oracle 19c** (2 TB), stockage **NetApp** (100 TB pour documents). Coût annuel : 200 K€ (licences Oracle + NetApp + support PTC).

**Infrastructure 2 : Codebeamer** - Déployée sur **2 serveurs** (actif/passif) avec **32 vCPU** et **128 GB RAM** chacun, base de données **PostgreSQL 15** (500 GB), stockage **local SSD** (10 TB). Coût annuel : 100 K€ (licences Codebeamer + support PTC).

**Infrastructure 3 : Teamcenter** - Déployée sur **3 serveurs** (cluster) avec **64 vCPU** et **256 GB RAM** chacun, base de données **Oracle 19c** (5 TB), stockage **NetApp** (300 TB pour CAO). Coût annuel : 500 K€ (licences Oracle + NetApp + support Siemens).

**Infrastructure 4 : Jira + GitLab** - Déployée sur **2 serveurs** (actif/passif) avec **32 vCPU** et **128 GB RAM** chacun, base de données **PostgreSQL 15** (200 GB), stockage **local SSD** (100 GB pour code). Coût annuel : 50 K€ (licences Atlassian + GitLab).

**Infrastructure 5 : TestRail** - Déployée sur **1 serveur** avec **16 vCPU** et **64 GB RAM**, base de données **MySQL 8** (100 GB), stockage **local SSD** (10 GB). Coût annuel : 30 K€ (licences TestRail + support).

**Infrastructure ESB MuleSoft** - Déployée sur **3 serveurs** (cluster) avec **32 vCPU** et **128 GB RAM** chacun, base de données **PostgreSQL 15** (50 GB pour logs), stockage **local SSD** (10 GB). Coût annuel : 300 K€ (licences MuleSoft + support).

**Infrastructure Denodo** - Déployée sur **2 serveurs** (actif/passif) avec **32 vCPU** et **128 GB RAM** chacun, cache **Redis** (50 GB), stockage **local SSD** (10 GB). Coût annuel : 150 K€ (licences Denodo + support).

**Infrastructure MDM Informatica** - Déployée sur **2 serveurs** (actif/passif) avec **16 vCPU** et **64 GB RAM** chacun, base de données **PostgreSQL 15** (20 GB), stockage **local SSD** (5 GB). Coût annuel : 100 K€ (licences Informatica + support).

Le **coût total** de l'infrastructure fédérée est de **1,43 M€ par an** (contre 900 K€ pour le centralisé), soit **+ 60%**. Ce surcoût est dû à la multiplication des licences (5 PLM/ALM au lieu d'1), des serveurs (18 serveurs au lieu de 3 nodes Kubernetes) et des équipes de support (5 éditeurs au lieu d'1).

#### Sécurité Fragmentée

La sécurité du scénario fédéré est **fragmentée** car chaque référentiel gère sa propre authentification, ses propres droits d'accès et ses propres logs de sécurité.

L'**IAM** est géré par **Keycloak** (comme en centralisé) avec SSO et MFA, mais chaque référentiel doit être configuré individuellement pour intégrer Keycloak (5 intégrations au lieu d'1). Les droits d'accès sont gérés localement dans chaque référentiel (Windchill, Codebeamer, Teamcenter, Jira, GitLab, TestRail) avec des modèles de permissions différents (RBAC dans Windchill, ACL dans Teamcenter, groupes dans Jira), ce qui complique l'administration et augmente le risque d'incohérence (un utilisateur peut avoir des droits différents dans Windchill et Teamcenter).

Le **Firewall & WAF** est géré par **Palo Alto** et **Cloudflare** (comme en centralisé), mais avec des règles plus complexes car il faut autoriser les flux entre les cinq référentiels (Windchill ↔ Codebeamer, Codebeamer ↔ Teamcenter, etc.) en plus des flux externes (utilisateurs → référentiels).

L'**IDS/IPS & SIEM** est géré par **Suricata** et **Splunk** (comme en centralisé), mais avec une corrélation plus difficile car les logs de sécurité proviennent de cinq systèmes différents avec des formats différents (Windchill logs en XML, Codebeamer logs en JSON, Teamcenter logs en texte, etc.). Splunk doit parser et normaliser les logs avant de pouvoir les corréler.

Le **Chiffrement & Secrets** est géré par **TLS 1.3** et **HashiCorp Vault** (comme en centralisé), mais avec une gestion plus complexe car chaque référentiel nécessite ses propres certificats (5 certificats au lieu d'1) et ses propres secrets (5 jeux de credentials au lieu d'1).

#### Monitoring Distribué

Le monitoring du scénario fédéré est **distribué** sur les cinq infrastructures avec une agrégation centralisée dans Grafana.

Les **métriques** sont collectées par **Prometheus** (comme en centralisé) mais avec **5 instances Prometheus** (une par infrastructure) qui scrapent les endpoints `/metrics` de chaque référentiel. Les métriques sont ensuite fédérées dans une **instance Prometheus centrale** qui agrège les time-series et génère les alertes.

Les **logs** sont collectés par la stack **ELK** (comme en centralisé) mais avec **5 instances Filebeat** (une par infrastructure) qui envoient les logs à un **Logstash central** qui parse, enrichit et indexe les logs dans **Elasticsearch**. La volumétrie de logs est plus élevée (environ 800 GB contre 500 GB en centralisé) car chaque référentiel génère ses propres logs.

Les **traces distribuées** sont collectées par **Jaeger** (comme en centralisé) mais avec une instrumentation plus complexe car les requêtes traversent jusqu'à **8 services** (utilisateur → Denodo → MuleSoft → Windchill/Codebeamer/Teamcenter/Jira/GitLab/TestRail). Les traces permettent d'identifier les goulots d'étranglement (par exemple, Teamcenter est lent à répondre) et les erreurs de communication (par exemple, MuleSoft ne parvient pas à se connecter à Codebeamer).

Les **dashboards Grafana** agrègent les métriques, logs et traces des cinq infrastructures dans des vues unifiées, mais la complexité est plus élevée car il faut corréler les données de 5 systèmes au lieu d'1.

#### Performances & SLA Dégradés

Le scénario fédéré offre des performances et un SLA inférieurs au scénario centralisé.

Le **SLA Uptime** est de **99,5%** (two and a half nines) soit un downtime maximal de **3,6 heures par mois** ou **43,8 heures par an**. Ce SLA est inférieur au centralisé (99,9%) car la disponibilité globale est le produit des disponibilités individuelles : si chaque référentiel a un SLA de 99,9%, la disponibilité globale est 0,999^5 = 99,5%. De plus, les points de défaillance sont multiples (5 infrastructures + ESB + Denodo + MDM).

La **latence de synchronisation** est de **60 à 90 secondes** (contre 3-5 sec en centralisé) car chaque modification nécessite des appels API successifs entre référentiels via MuleSoft. En régime nominal, la latence médiane est de **75 secondes**.

Le **throughput** est de **2 000 événements par seconde** (contre 10 000 en centralisé) car MuleSoft est le goulot d'étranglement : chaque événement doit être transformé et propagé vers plusieurs référentiels, ce qui limite le débit global.

La **capacité utilisateurs** est de **500 utilisateurs concurrents** (identique au centralisé) mais le temps de réponse est plus élevé : **500 ms** pour les opérations courantes (contre 200 ms en centralisé) et **5 secondes** pour les opérations complexes (contre 2 sec en centralisé) car les requêtes traversent plusieurs systèmes.

---

## Analyse Comparative Détaillée

Le tableau suivant compare les deux scénarios sur **neuf critères** techniques, économiques et organisationnels.

| **Critère** | **Scénario 1 Centralisé** | **Scénario 2 Fédéré** | **Écart** |
|-------------|---------------------------|------------------------|-----------|
| **Latence Synchronisation** | 3-5 sec | 60-90 sec | **x20 plus lent** |
| **Traçabilité** | 100% automatique | Partielle (dépend connecteurs) | **Risque incohérence** |
| **Analyse d'Impact** | Temps-réel (<5 sec) | Agrégation (15-30 sec) | **x5 plus lent** |
| **Risque Conflits** | Faible (source unique) | Élevé (modifications simultanées) | **Risque élevé** |
| **Complexité Maintenance** | 1 système | 5 systèmes + ESB + MDM + Denodo | **x8 plus complexe** |
| **Coût Infrastructure** | 900 K€/an (baseline) | 1,43 M€/an | **+60%** |
| **SLA Uptime** | 99,9% (8,76 h/an downtime) | 99,5% (43,8 h/an downtime) | **x5 plus de downtime** |
| **Adoption Équipes** | Difficile (changement radical) | Facilitée (outils conservés) | **Avantage fédéré** |
| **HROI 5 ans** | 4-8x | 2-4x | **x2 plus élevé** |

### Latence de Synchronisation

La **latence de synchronisation** est le temps nécessaire pour propager une modification d'un système source vers tous les systèmes cibles. Dans le scénario centralisé, cette latence est de **3 à 5 secondes** grâce au mécanisme CDC (Change Data Capture) basé sur Debezium et Kafka qui capture les modifications en temps réel dans le journal de transactions PostgreSQL et les publie immédiatement dans les topics Kafka. Les outils métiers consomment les événements Kafka en moins de 3 secondes.

Dans le scénario fédéré, la latence est de **60 à 90 secondes** car MuleSoft utilise un mécanisme de **polling** (interrogation périodique) toutes les 30 secondes pour détecter les modifications dans les référentiels sources. Une fois détectée, la modification doit être transformée (5-10 sec), propagée vers les référentiels cibles via des appels API successifs (20-40 sec) et vérifiée pour cohérence (10-20 sec). La latence totale est donc **20 fois supérieure** au centralisé.

Cette différence de latence a un impact direct sur la **réactivité** du système : dans le centralisé, un ingénieur voit les conséquences de sa modification en moins de 5 secondes dans tous les outils, tandis que dans le fédéré, il doit attendre 1 à 2 minutes. Cette latence peut entraîner des **conflits** si deux ingénieurs modifient simultanément le même objet dans deux référentiels différents (par exemple, un ingénieur modifie REQ-BAT-001 dans Codebeamer pendant qu'un autre modifie la cellule 21700 dans Teamcenter).

### Traçabilité

La **traçabilité** mesure la capacité du système à lier automatiquement les requirements, les designs, les tests, les normes et les pièces. Dans le scénario centralisé, la traçabilité est **100% automatique** car tous les artefacts sont stockés dans le même PLM (Windchill) avec des liens structurés (foreign keys dans la base PostgreSQL). Lorsqu'un requirement est créé, il est automatiquement lié aux tests correspondants (via le champ `requirement_id` dans la table `tests`), aux pièces correspondantes (via le champ `requirement_id` dans la table `parts`) et aux normes applicables (via la table de jointure `requirements_norms`).

Dans le scénario fédéré, la traçabilité est **partielle** car elle dépend de la qualité des **connecteurs bidirectionnels** entre référentiels. Un requirement dans Codebeamer doit être manuellement lié à une pièce dans Teamcenter en créant un champ `teamcenter_part_id` dans Codebeamer et un champ `codebeamer_req_id` dans Teamcenter. Ces liens sont **fragiles** : si l'identifiant change dans un système (par exemple, la pièce est supprimée puis recréée dans Teamcenter avec un nouvel ID), le lien est rompu et la traçabilité est perdue. Des **audits réguliers** (mensuels) sont nécessaires pour vérifier la cohérence des liens et corriger les incohérences.

La traçabilité partielle entraîne un **risque de non-conformité** : si un lien est manquant, l'analyse d'impact sera incomplète et une modification pourra être approuvée sans identifier tous les impacts normatifs, ce qui peut entraîner un échec de certification (par exemple, une modification de batterie non tracée vers ISO 26262 ASIL-D).

### Analyse d'Impact

L'**analyse d'impact** mesure le temps nécessaire pour identifier toutes les conséquences d'une modification (normes, réglementation, technique, coût, supply chain). Dans le scénario centralisé, l'analyse d'impact est **temps-réel** (< 5 sec) car le moteur d'analyse interroge directement la base PostgreSQL de Windchill avec des requêtes SQL optimisées (index, vues matérialisées). Par exemple, pour identifier les normes impactées par une modification de batterie, le moteur exécute la requête SQL suivante en moins de 1 seconde :

```sql
SELECT n.name, n.chapter, n.requirement
FROM requirements r
JOIN requirements_norms rn ON r.id = rn.requirement_id
JOIN norms n ON rn.norm_id = n.id
WHERE r.id = 'REQ-BAT-001';
```

Dans le scénario fédéré, l'analyse d'impact nécessite une **agrégation** (15-30 sec) car le moteur doit interroger successivement les cinq référentiels via leurs APIs REST, récupérer les données, effectuer les jointures (basées sur les identifiants croisés) et corréler les résultats. Par exemple, pour identifier les normes impactées, le moteur doit :
1. Interroger Codebeamer pour récupérer REQ-BAT-001 (API REST, 3 sec)
2. Extraire le champ `teamcenter_part_id` de REQ-BAT-001 (1 sec)
3. Interroger Teamcenter pour récupérer la pièce correspondante (API REST, 5 sec)
4. Interroger le MDM Informatica pour récupérer les normes applicables à la pièce (API REST, 3 sec)
5. Corréler les données et générer le rapport (3 sec)

La latence totale est de **15 secondes** (contre < 1 sec en centralisé), soit **x15 plus lent**. Cette latence peut être réduite en utilisant Denodo (virtualisation de données) qui cache les résultats des requêtes fréquentes, mais le cache doit être invalidé à chaque modification, ce qui limite son efficacité.

### Risque de Conflits

Le **risque de conflits** mesure la probabilité que deux ingénieurs modifient simultanément le même objet dans des systèmes différents, entraînant une incohérence. Dans le scénario centralisé, le risque est **faible** car il existe une **source unique de vérité** (Windchill) avec des mécanismes de verrouillage (locks) : lorsqu'un ingénieur modifie un requirement, Windchill verrouille l'objet en base de données (SELECT ... FOR UPDATE) et empêche les autres ingénieurs de le modifier simultanément. Le second ingénieur reçoit un message d'erreur "Objet verrouillé par utilisateur X" et doit attendre que le premier ingénieur termine sa modification.

Dans le scénario fédéré, le risque est **élevé** car il existe **cinq sources de vérité** (Windchill, Codebeamer, Teamcenter, Jira, GitLab) sans mécanisme de verrouillage global. Un ingénieur peut modifier REQ-BAT-001 dans Codebeamer pendant qu'un autre modifie la cellule 21700 dans Teamcenter, sans que les deux systèmes ne détectent le conflit. Lorsque MuleSoft synchronise les modifications (60-90 sec plus tard), il peut détecter une **incohérence** (par exemple, REQ-BAT-001 spécifie une capacité de 5 000 mAh mais la cellule 21700 dans Teamcenter a une capacité de 4 800 mAh). MuleSoft doit alors **résoudre le conflit** en appliquant une stratégie prédéfinie :
- **Last-Write-Wins** : La dernière modification écrase les précédentes (risque de perte de données)
- **Manual Resolution** : Un administrateur doit résoudre manuellement le conflit (délai supplémentaire)
- **Merge** : MuleSoft tente de fusionner les modifications (complexe, risque d'erreur)

Le risque de conflits entraîne un **coût de résolution** estimé à **50 heures par mois** (2 conflits par semaine x 6 heures de résolution x 4 semaines) soit **600 heures par an** ou **30 K€ par an** (coût horaire ingénieur 50 €/h).

### Complexité de Maintenance

La **complexité de maintenance** mesure l'effort nécessaire pour maintenir le système en conditions opérationnelles (mises à jour logicielles, correctifs de sécurité, monitoring, support utilisateurs). Dans le scénario centralisé, la maintenance porte sur **1 système** (Windchill) avec une équipe de **2 administrateurs** (1 ETP pour Windchill, 0,5 ETP pour Kubernetes, 0,5 ETP pour PostgreSQL/Kafka). Le coût de maintenance est de **150 K€ par an** (2 ETP x 75 K€).

Dans le scénario fédéré, la maintenance porte sur **8 systèmes** (Windchill, Codebeamer, Teamcenter, Jira, GitLab, TestRail, MuleSoft, Denodo, MDM Informatica) avec une équipe de **5 administrateurs** (1 ETP pour Windchill, 1 ETP pour Codebeamer, 1 ETP pour Teamcenter, 0,5 ETP pour Jira/GitLab/TestRail, 1 ETP pour MuleSoft/Denodo/MDM, 0,5 ETP pour monitoring). Le coût de maintenance est de **375 K€ par an** (5 ETP x 75 K€), soit **+150%** par rapport au centralisé.

La complexité est également accrue par la **coordination entre éditeurs** : chaque système a son propre éditeur (PTC pour Windchill et Codebeamer, Siemens pour Teamcenter, Atlassian pour Jira, GitLab Inc. pour GitLab, Gurock pour TestRail, MuleSoft pour ESB, Denodo pour virtualisation, Informatica pour MDM) avec des cycles de release différents, des politiques de support différentes et des roadmaps différentes. Les mises à jour doivent être coordonnées pour éviter les incompatibilités (par exemple, une mise à jour de Codebeamer peut casser le connecteur MuleSoft).

### Coût Infrastructure

Le **coût infrastructure** inclut les licences logicielles, les serveurs, le stockage, le réseau et le support éditeur. Dans le scénario centralisé, le coût est de **900 K€ par an** (baseline) décomposé comme suit :
- Licences Windchill : 300 K€
- Licences Kubernetes (Rancher) : 50 K€
- Licences PostgreSQL (support EnterpriseDB) : 50 K€
- Licences Kafka (support Confluent) : 50 K€
- Serveurs (3 nodes x 64 vCPU x 256 GB RAM) : 150 K€
- Stockage NetApp (500 TB) : 200 K€
- Support PTC : 100 K€

Dans le scénario fédéré, le coût est de **1,43 M€ par an** (+60%) décomposé comme suit :
- Licences Windchill : 200 K€
- Licences Codebeamer : 100 K€
- Licences Teamcenter : 500 K€
- Licences Jira + GitLab : 50 K€
- Licences TestRail : 30 K€
- Licences MuleSoft : 300 K€
- Licences Denodo : 150 K€
- Licences MDM Informatica : 100 K€
- Serveurs (18 serveurs) : 300 K€
- Stockage NetApp (400 TB) : 150 K€
- Support éditeurs (5 éditeurs) : 200 K€

Le surcoût de **+ 530 K€ par an** est principalement dû à la **multiplication des licences** (5 PLM/ALM au lieu d'1) et à la **complexité de l'ESB** (MuleSoft est coûteux).

### SLA Uptime

Le **SLA Uptime** mesure la disponibilité du système (pourcentage de temps où le système est opérationnel). Dans le scénario centralisé, le SLA est de **99,9%** (three nines) soit un downtime maximal de **8,76 heures par an**. Ce SLA est garanti par l'architecture haute disponibilité (multi-master Kubernetes, PostgreSQL Primary + 2 Replicas, Kafka 3 brokers) et par les procédures de maintenance sans interruption (rolling updates, blue/green deployments).

Dans le scénario fédéré, le SLA est de **99,5%** (two and a half nines) soit un downtime maximal de **43,8 heures par an**. Ce SLA est inférieur car la disponibilité globale est le **produit des disponibilités individuelles** : si chaque référentiel a un SLA de 99,9%, la disponibilité globale est 0,999^5 = 99,5%. De plus, les points de défaillance sont multiples (5 infrastructures + ESB + Denodo + MDM) : si l'un des systèmes tombe en panne, l'ensemble du système est dégradé (par exemple, si Teamcenter est indisponible, l'analyse d'impact ne peut pas récupérer les données BOM).

Le downtime supplémentaire de **35 heures par an** entraîne une **perte de productivité** estimée à **175 K€ par an** (35 heures x 500 utilisateurs x 10 €/h de coût horaire chargé).

### Adoption par les Équipes

L'**adoption par les équipes** mesure la facilité avec laquelle les utilisateurs acceptent et utilisent le nouveau système. Dans le scénario centralisé, l'adoption est **difficile** car elle nécessite un **changement radical d'outils** : les ingénieurs doivent abandonner leurs outils habituels (Codebeamer, Teamcenter, Jira, GitLab) et apprendre à utiliser Windchill pour toutes les tâches (requirements, design, BOM, tests, documents). Ce changement entraîne une **résistance organisationnelle** (les équipes préfèrent conserver leurs outils familiers) et nécessite une **formation intensive** (150+ utilisateurs x 3 jours de formation x 500 €/jour = 225 K€).

Dans le scénario fédéré, l'adoption est **facilitée** car les équipes conservent leurs outils habituels (Codebeamer pour requirements, Teamcenter pour CAO, Jira pour gestion de projet, GitLab pour code, TestRail pour tests). Seul l'ESB MuleSoft est ajouté pour synchroniser les données, mais il est **transparent** pour les utilisateurs (ils ne voient pas MuleSoft, ils continuent à travailler dans leurs outils). La formation est **minimale** (sensibilisation aux nouveaux workflows de synchronisation, 1 jour de formation x 150 utilisateurs x 200 €/jour = 30 K€).

Cependant, l'adoption facilitée du fédéré a un **coût caché** : les utilisateurs doivent **gérer manuellement la cohérence** entre les cinq référentiels (vérifier que les liens entre requirements Codebeamer et pièces Teamcenter sont corrects, résoudre les conflits de synchronisation, etc.), ce qui augmente la charge de travail et le risque d'erreur.

### HROI 5 ans

Le **HROI (Return On Investment)** mesure le rapport entre les bénéfices économiques du système et son coût total sur 5 ans. Dans le scénario centralisé, le HROI est de **4 à 8x** selon les hypothèses (scénario médian 5,32x) grâce aux gains de productivité (réduction du rework de 30-50% à 5-10%, gain de 200 heures/an par ingénieur), à la réduction des risques de non-conformité (évitement de pénalités réglementaires de 5-10 M€) et à l'accélération du time-to-market (réduction du cycle de développement de 18 mois à 15 mois, gain de 3 mois de chiffre d'affaires).

Dans le scénario fédéré, le HROI est de **2 à 4x** (scénario médian 2,89x) car les gains de productivité sont plus faibles (réduction du rework de 30-50% à 15-25%, gain de 100 heures/an par ingénieur) en raison de la latence de synchronisation élevée et de la traçabilité partielle. Le coût total est également plus élevé (+60% infrastructure, +150% maintenance) ce qui réduit le HROI.

Le **HROI du centralisé est 2x supérieur** au fédéré, ce qui justifie l'investissement initial plus élevé (migration complexe, formation intensive) par des bénéfices économiques significativement supérieurs sur 5 ans.

---

## Recommandations et Conclusion

Au terme de cette analyse détaillée des deux scénarios d'architecture F/L/T (Fonctionnel / Logique / Technique), nous formulons une **recommandation forte en faveur du Scénario 1 Centralisé** pour les raisons suivantes.

### Supériorité Technique du Centralisé

Le scénario centralisé offre des performances techniques significativement supérieures au fédéré sur tous les critères mesurables. La **latence de synchronisation** est **20 fois inférieure** (3-5 sec vs 60-90 sec), ce qui garantit une réactivité en temps réel et élimine les risques de conflits de modifications simultanées. L'**analyse d'impact** est **5 fois plus rapide** (< 5 sec vs 15-30 sec) grâce à l'interrogation directe de la base PostgreSQL unique au lieu d'appels API successifs vers cinq référentiels distribués.

La **traçabilité 100% automatique** du centralisé élimine le risque de liens manquants ou erronés entre requirements, designs, tests, normes et pièces, garantissant ainsi la conformité normative (ISO 26262, UNECE R155/R156, GB/T, FMVSS). À l'inverse, la traçabilité partielle du fédéré (dépendante de connecteurs manuels) entraîne un risque de non-conformité estimé à **5-10 M€** en cas d'échec de certification.

Le **SLA Uptime** du centralisé (99,9%) est **5 fois supérieur** au fédéré (99,5%), soit **35 heures de downtime en moins par an**, ce qui représente un gain de productivité de **175 K€ par an** (35 heures x 500 utilisateurs x 10 €/h).

### Supériorité Économique du Centralisé

Le scénario centralisé offre un **HROI 2 fois supérieur** au fédéré (4-8x vs 2-4x sur 5 ans) malgré un coût infrastructure légèrement inférieur (900 K€/an vs 1,43 M€/an, soit -37%). Le coût de maintenance est également **2,5 fois inférieur** (150 K€/an vs 375 K€/an) grâce à la simplification de l'architecture (1 système vs 8 systèmes).

Les gains de productivité du centralisé sont estimés à **200 heures par an par ingénieur** (contre 100 heures en fédéré) grâce à la réduction du rework de 30-50% à 5-10%, à l'automatisation de l'analyse d'impact et à l'élimination des tâches manuelles de gestion de la cohérence entre référentiels. Sur une équipe de **150 ingénieurs**, cela représente un gain de **30 000 heures par an** soit **1,5 M€ par an** (coût horaire chargé 50 €/h).

L'accélération du time-to-market (réduction du cycle de développement de 18 mois à 15 mois, gain de 3 mois) permet de lancer le véhicule plus tôt sur le marché, générant un **chiffre d'affaires additionnel** estimé à **50 M€** (10 000 véhicules x 5 000 € de marge par véhicule).

### Défis du Centralisé et Stratégies de Mitigation

Le principal défi du scénario centralisé est l'**adoption difficile** par les équipes qui doivent abandonner leurs outils habituels (Codebeamer, Teamcenter, Jira, GitLab) et apprendre à utiliser Windchill. Cette résistance organisationnelle peut être atténuée par plusieurs stratégies.

**Stratégie 1 : Déploiement progressif par phases** - Au lieu de migrer tous les artefacts simultanément, déployer Windchill en **3 phases** sur 18 mois : Phase 1 (mois 1-6) : Requirements & Tests (migration depuis Codebeamer), Phase 2 (mois 7-12) : CAO & BOM (migration depuis Teamcenter), Phase 3 (mois 13-18) : Documents & Change Management (migration depuis Windchill existant). Cette approche permet aux équipes de s'adapter progressivement et réduit le risque de rejet.

**Stratégie 2 : Formation intensive et accompagnement** - Former les **150+ utilisateurs** en **3 vagues** (50 utilisateurs par vague) avec **3 jours de formation** par utilisateur (1 jour théorie, 2 jours pratique sur cas réels). Désigner **10 ambassadeurs** (power users) qui accompagnent les équipes pendant les 6 premiers mois (support de proximité, résolution de problèmes, remontée de feedback). Coût total : 225 K€ (formation) + 150 K€ (ambassadeurs) = 375 K€.

**Stratégie 3 : Interfaces familières et intégrations** - Configurer Windchill pour ressembler aux outils habituels (par exemple, interface Windchill Requirements ressemble à Codebeamer, interface Windchill CAD ressemble à Teamcenter). Maintenir des **intégrations bidirectionnelles** avec Jira et GitLab pendant la période de transition (12 mois) pour permettre aux équipes de continuer à utiliser ces outils si nécessaire. Coût : 100 K€ (développement intégrations).

**Stratégie 4 : Quick wins et communication** - Identifier des **quick wins** (gains rapides) pour démontrer la valeur du centralisé dès les premières semaines (par exemple, réduction de 50% du temps de génération des rapports d'impact, élimination des conflits de synchronisation). Communiquer régulièrement sur les succès (newsletter mensuelle, démos trimestrielles) pour maintenir l'engagement des équipes.

### Conclusion Finale

Le **Scénario 1 Centralisé** est fortement recommandé pour sa **traçabilité 100% automatique**, sa **latence 20x inférieure**, son **HROI 2x supérieur** et sa **simplicité de maintenance** (1 système vs 8 systèmes). Malgré une adoption plus difficile, les bénéfices techniques et économiques sont significativement supérieurs au Scénario 2 Fédéré.

La mise en œuvre du centralisé nécessite un **investissement initial** de 1,5 M€ (migration + formation + intégrations) et un **délai de 18 mois** (déploiement progressif en 3 phases), mais le **retour sur investissement** est atteint dès la **3ème année** (break-even) et le **gain cumulé sur 5 ans** est de **12 M€** (contre 5 M€ pour le fédéré).

Le scénario centralisé positionne l'entreprise comme un **leader de l'industrie automobile** en matière de traçabilité normative, de conformité réglementaire et d'efficacité opérationnelle, garantissant ainsi la compétitivité à long terme dans un marché de plus en plus exigeant en termes de sécurité fonctionnelle, de cybersécurité et de qualité.

---

**Fin du Document**

---

**Auteur** : Équipe 82 - Hackathon Capgemini Engineering

**Date** : 27 novembre 2025

**Version** : 1.0

**Statut** : Final
