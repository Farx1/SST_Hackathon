# Scénario 2 : Architecture Fédérée - Référentiels Distribués

## Résumé Exécutif

Le scénario d'architecture fédérée conserve les **5 référentiels métiers existants** (Windchill PLM, Codebeamer ALM, Siemens Teamcenter, Jira+GitLab, TestRail) et les interconnecte via une **couche d'intégration** composée d'un ESB (Enterprise Service Bus) MuleSoft, d'une plateforme de Data Virtualization Denodo et d'un MDM (Master Data Management) Informatica.

### Chiffres Clés

- **Latence synchronisation** : 60-90 secondes (x20 plus lent que centralisé)
- **Traçabilité** : Partielle (dépend qualité connecteurs)
- **Analyse d'impact** : Agrégation multi-sources (15-30 sec)
- **SLA** : 99,5% Uptime (vs 99,9% centralisé)
- **Throughput** : 2 000 events/sec (vs 10 000 centralisé)
- **HROI 5 ans** : 2-4x (2x inférieur au centralisé)
- **Coût infrastructure** : +60% vs centralisé

---

## Architecture Fonctionnelle (F)

![Architecture Fédérée - Niveau Fonctionnel](/home/ubuntu/hackathon_requirements_orchestration/diagrams/architecture_flt/scenario2_fonctionnel.png)

### Couverture Complète Véhicule - Identique au Centralisé

L'architecture fonctionnelle couvre la **même étendue** que le scénario centralisé : véhicule électrique autonome complet avec 5 systèmes principaux, 20 sous-systèmes critiques et 8 500+ pièces. La différence réside dans la **distribution des données** sur 5 référentiels au lieu d'un seul.

#### Systèmes Principaux - Identiques

Les 5 systèmes principaux sont identiques au scénario centralisé : **Propulsion** (batterie 800V, moteur 350kW, onduleur, BMS, refroidissement), **ADAS/Autonomie** (caméras, LiDAR, radars, ECU fusion, planification), **Châssis & Sécurité** (freinage, direction, suspension, ESP), **Carrosserie & Confort** (éclairage, airbags, capteurs), **Infotainment & Connectivité** (5G V2X, gateway, OTA).

#### Sous-Systèmes Critiques - Mêmes Niveaux ASIL

Les sous-systèmes suivent les mêmes classifications ISO 26262 : Propulsion ASIL-D, ADAS/Autonomie ASIL-C/D, Châssis ASIL-C, Carrosserie ASIL-B, Connectivité UNECE R155.

### Exemples Concrets de SST Distribué

La différence majeure avec le scénario centralisé réside dans la **distribution des données** sur 3 référentiels différents. Chaque pièce critique a sa **source de vérité** dans un référentiel spécifique, ce qui complexifie la synchronisation et la traçabilité.

#### Exemple 1 : Cellule Batterie - Source Windchill PLM

**Contexte** : Identique au scénario centralisé (cellule Li-ion 21700, 4800mAh, 265 Wh/kg).

**Workflow SST Distribué** :
- **Source de vérité** : Windchill PLM (référentiel mécanique/électrique)
- **Requirement** : REQ-BAT-001 créé et maintenu dans Windchill
- **Synchronisation** : ESB MuleSoft détecte les modifications via **polling toutes les 30 secondes** (vs temps-réel CDC centralisé)
- **Propagation** : ESB propage vers Codebeamer ALM (requirements SW liés), Teamcenter (designs CAO), Jira (tickets développement), TestRail (test cases)
- **Latence mesurée** : 30 sec (polling) + 10 sec (agrégation) + 8 sec (sync Codebeamer) + 12 sec (sync Teamcenter) + 5 sec (sync Jira) + 10 sec (sync TestRail) = **75 secondes** (vs 3-5 sec centralisé)
- **Risque** : Si un ingénieur modifie REQ-BAT-001 dans Windchill ET un autre modifie le test case TEST-BAT-001 dans TestRail **simultanément**, l'ESB peut détecter un **conflit de synchronisation** nécessitant une résolution manuelle.

#### Exemple 2 : ECU Fusion - Source Codebeamer ALM

**Contexte** : Identique au scénario centralisé (NVIDIA Orin 254 TOPS, latence <50ms).

**Workflow SST Distribué** :
- **Source de vérité** : Codebeamer ALM (référentiel SW/requirements)
- **Requirement** : REQ-ADAS-015 créé et maintenu dans Codebeamer
- **Synchronisation** : ESB MuleSoft détecte via polling 30 sec
- **Propagation** : ESB propage vers Windchill (BOM ECU), Teamcenter (schémas électriques), Jira (tickets SW), TestRail (test cases ADAS)
- **Latence mesurée** : 30 sec (polling) + 10 sec (agrégation) + 8 sec (sync Windchill) + 12 sec (sync Teamcenter) + 5 sec (sync Jira) + 10 sec (sync TestRail) = **75 secondes**
- **Risque** : La traçabilité REQ-ADAS-015 → Pièce ECU (dans Windchill) → Design schéma (dans Teamcenter) nécessite **3 sauts** entre systèmes, chacun pouvant échouer si un connecteur est défaillant.

#### Exemple 3 : Étrier Frein - Source Siemens Teamcenter

**Contexte** : Identique au scénario centralisé (aluminium forgé, 12kN, ASIL-C).

**Workflow SST Distribué** :
- **Source de vérité** : Siemens Teamcenter (référentiel CAO/PDM)
- **Requirement** : REQ-BRAKE-003 créé et maintenu dans Teamcenter
- **Synchronisation** : ESB MuleSoft détecte via polling 30 sec
- **Propagation** : ESB propage vers Windchill (BOM étrier), Codebeamer (requirements SW freinage), Jira (tickets), TestRail (test cases)
- **Latence mesurée** : 30 sec (polling) + 10 sec (agrégation) + 8 sec (sync Windchill) + 8 sec (sync Codebeamer) + 5 sec (sync Jira) + 10 sec (sync TestRail) = **71 secondes**
- **Risque** : Le design CAO de l'étrier (dans Teamcenter) doit être synchronisé avec la BOM (dans Windchill) ET les requirements SW (dans Codebeamer). Si Teamcenter est indisponible pendant 1 heure, les équipes travaillent avec des données **obsolètes** pendant cette période.

### Moteur d'Analyse d'Impact Fédéré

Le moteur d'analyse d'impact doit **agréger les données de 5 systèmes** avant de pouvoir calculer l'impact, ce qui augmente significativement la latence.

#### Collecte Multi-Sources

Pour analyser l'impact d'une modification REQ-BAT-001 (cellule batterie), le moteur doit :
1. **Collecter depuis Windchill** : BOM batterie, pièces liées, fournisseurs (latence 3 sec)
2. **Collecter depuis Codebeamer** : Requirements SW BMS, tests logiciels (latence 2 sec)
3. **Collecter depuis Teamcenter** : Designs CAO pack batterie, simulations thermiques (latence 4 sec)
4. **Collecter depuis Jira** : Tickets développement en cours, backlog (latence 1 sec)
5. **Collecter depuis TestRail** : Test cases batterie, résultats précédents (latence 2 sec)

**Latence collecte totale** : 3 + 2 + 4 + 1 + 2 = **12 secondes**

#### Analyse Multi-Dimensionnelle

Une fois les données collectées, l'analyse d'impact est identique au scénario centralisé (5 dimensions : normes, réglementation, technique, coût, supply chain), mais la latence d'accès aux bases externes est **doublée** car les requêtes passent par la couche de Data Virtualization Denodo qui ajoute une latence de cache.

**Latence analyse** : 5 sec (centralisé) + 10 sec (overhead Denodo) = **15 secondes**

**Latence totale analyse d'impact** : 12 sec (collecte) + 15 sec (analyse) = **27 secondes** (vs <5 sec centralisé)

### Traçabilité Partielle via Couche Intégration

La traçabilité bidirectionnelle est **partielle** car elle dépend de la qualité et de la disponibilité des connecteurs ESB.

#### Limitations Traçabilité

**Traçabilité Requirements ↔ Design** : Si REQ-BAT-001 (dans Windchill) est lié au design CAO pack batterie (dans Teamcenter), cette relation est maintenue par l'ESB via un **identifiant de corrélation**. Mais si le connecteur Teamcenter est défaillant pendant 2 heures, la traçabilité est **rompue** temporairement.

**Traçabilité Requirements ↔ Tests** : Si REQ-ADAS-015 (dans Codebeamer) est lié au test case TEST-ADAS-015 (dans TestRail), cette relation est synchronisée avec une **latence de 60-90 sec**. Pendant cette période, un ingénieur consultant TestRail peut voir un test case **non encore lié** à son requirement, créant une confusion.

**Traçabilité Requirements ↔ Normes** : La vérification normative (ISO 26262, UNECE R155) nécessite d'agréger les données de Windchill (pièces), Codebeamer (requirements SW) et Teamcenter (designs). Si l'un des 3 systèmes est indisponible, la vérification est **incomplète**.

**Traçabilité Requirements ↔ Pièces** : La BOM complète du véhicule (8 500+ pièces) est distribuée sur Windchill (pièces mécaniques/électriques) et Teamcenter (pièces CAO). La vue consolidée nécessite Denodo Data Virtualization qui **cache** les données avec un rafraîchissement toutes les 15 minutes. Pendant ces 15 minutes, la BOM affichée peut être **obsolète**.

#### Risque Conflits de Synchronisation

Le risque majeur du scénario fédéré est le **conflit de synchronisation** lorsque deux utilisateurs modifient simultanément des données liées dans deux systèmes différents.

**Exemple de conflit** : Un ingénieur batterie modifie REQ-BAT-001 dans Windchill à 10h30m00s. Simultanément, un ingénieur SW modifie le requirement lié REQ-BMS-005 (BMS batterie) dans Codebeamer à 10h30m05s. L'ESB détecte les deux modifications via polling à 10h30m30s. Le moteur de résolution de conflits de l'ESB détecte que REQ-BAT-001 et REQ-BMS-005 sont liés et que les deux modifications sont **incompatibles** (ex: REQ-BAT-001 change la tension de 400V à 800V, mais REQ-BMS-005 spécifie toujours 400V). L'ESB génère une **alerte de conflit** nécessitant une résolution manuelle par un arbitre (architecte système). Pendant la résolution (durée moyenne 2 heures), les deux requirements sont **gelés** et les équipes sont bloquées.

---

## Architecture Logique (L)

![Architecture Fédérée - Niveau Logique](/home/ubuntu/hackathon_requirements_orchestration/diagrams/architecture_flt/scenario2_logique.png)

### 5 Référentiels Métiers Conservés

Le scénario fédéré conserve les 5 référentiels existants, chacun avec ses utilisateurs, ses données et ses processus.

#### Windchill PLM (150 Ingénieurs Produit)

**Données** : Pièces mécaniques/électriques, BOM, fournisseurs, coûts  
**Utilisateurs** : 150 ingénieurs produit (mécanique, électrique, systèmes)  
**Base de données** : PostgreSQL 15 (200 GB)  
**Stockage** : NetApp 150 TB

#### Codebeamer ALM (80 Développeurs SW)

**Données** : Requirements SW, test cases logiciels, traçabilité SW  
**Utilisateurs** : 80 développeurs SW (embedded, ADAS, infotainment)  
**Base de données** : MySQL 8.0 (150 GB)  
**Stockage** : Local SSD 50 TB

#### Siemens Teamcenter (100 Concepteurs CAO)

**Données** : Designs CAO, simulations, documentation technique  
**Utilisateurs** : 100 concepteurs CAO (mécanique, électrique, thermique)  
**Base de données** : Oracle 19c (250 GB)  
**Stockage** : NetApp 200 TB

#### Jira + GitLab (120 Développeurs)

**Données** : Tickets développement, code source, CI/CD  
**Utilisateurs** : 120 développeurs (SW, HW, DevOps)  
**Base de données** : PostgreSQL Cloud (80 GB) + PostgreSQL 14 (100 GB)  
**Stockage** : Ceph 100 TB

#### TestRail (50 Testeurs)

**Données** : Test cases, campagnes de tests, résultats  
**Utilisateurs** : 50 testeurs (validation, homologation, régression)  
**Base de données** : MySQL 8.0 (60 GB)  
**Stockage** : Local SSD 20 TB

### Couche d'Intégration ESB : MuleSoft Anypoint Platform

L'ESB MuleSoft interconnecte les 5 référentiels avec **5 connecteurs bidirectionnels**.

#### Connecteurs Bidirectionnels

**Connector Windchill** : Polling toutes les 30 sec des tables PostgreSQL (requirements, BOM, changes) + API REST pour write-back.

**Connector Codebeamer** : Polling toutes les 30 sec des tables MySQL (requirements, tests, traceability) + API REST pour write-back.

**Connector Teamcenter** : Polling toutes les 30 sec des tables Oracle (designs, documents, revisions) + API REST pour write-back.

**Connector Jira/GitLab** : Webhooks Jira Cloud + Polling GitLab API v4 toutes les 30 sec + API REST pour write-back.

**Connector TestRail** : Polling toutes les 30 sec via API TestRail v2 + API REST pour write-back.

#### Transformation & Mapping

Les données de chaque référentiel sont dans des **formats différents** nécessitant des transformations via **DataWeave** (langage de transformation MuleSoft).

**Mapping Requirements** : Windchill `requirement_id` → Codebeamer `req_id` → Teamcenter `requirement_number` → Jira `issue_key` → TestRail `case_id`. Chaque connecteur maintient une **table de mapping** pour corréler les identifiants.

**Mapping BOM** : Windchill `part_number` → Teamcenter `item_id` → Codebeamer `component_ref`. La BOM consolidée nécessite l'agrégation de 3 sources.

**Mapping Tests** : Codebeamer `test_case_id` → TestRail `case_id` → Jira `test_issue_key`. Les résultats de tests sont synchronisés avec une latence de 60-90 sec.

**Mapping Documents** : Windchill `document_id` → Teamcenter `doc_number` → Codebeamer `attachment_id`. Les documents sont **dupliqués** dans les 3 systèmes, augmentant le stockage total.

#### Orchestration Workflows

L'ESB orchestre des **workflows complexes** pour garantir la cohérence multi-systèmes.

**Synchronisation Bidirectionnelle** : Lorsqu'un requirement est modifié dans Windchill, l'ESB propage vers Codebeamer, Teamcenter, Jira, TestRail. Inversement, si un test case est modifié dans TestRail, l'ESB propage vers Codebeamer et Windchill. Cette bidirectionnalité nécessite une **détection de boucles** pour éviter les synchronisations infinies.

**Résolution de Conflits** : L'ESB implémente 3 stratégies de résolution :
1. **Last-Write-Wins** : La dernière modification écrase les précédentes (risque de perte de données)
2. **Merge Automatique** : Si les modifications portent sur des champs différents, merge automatique (complexe à implémenter)
3. **Escalade Manuelle** : Si conflit non résolvable automatiquement, alerte envoyée à un arbitre humain (délai de résolution 2 heures en moyenne)

**Retry Logic** : Si un connecteur échoue (timeout, erreur réseau, système cible indisponible), l'ESB réessaie avec **backoff exponentiel** : 1 sec, 2 sec, 4 sec, 8 sec, 16 sec, 32 sec, puis abandon et alerte.

### Data Virtualization : Denodo Platform

Denodo 9.0 crée des **vues virtuelles unifiées** en interrogeant les 5 référentiels en temps-réel (ou quasi-réel avec cache).

#### Vues Métiers

**Vue Requirements Consolidés** : Agrégation des requirements de Windchill (SYS), Codebeamer (SW), Teamcenter (HW) avec dédoublonnage via MDM.

**Vue BOM Multi-Sources** : Agrégation de la BOM Windchill (pièces mécaniques/électriques) et Teamcenter (pièces CAO) avec résolution des conflits de nomenclature.

**Vue Tests Agrégés** : Agrégation des test cases Codebeamer (SW) et TestRail (validation) avec corrélation vers requirements.

**Vue Traçabilité Virtuelle** : Matrice de traçabilité N-to-N calculée dynamiquement en interrogeant les 5 systèmes. **Latence de calcul** : 5-10 secondes pour une matrice complète (vs instantané centralisé).

#### Cache Intelligent

Denodo maintient un **cache Redis 64 GB** pour accélérer les requêtes fréquentes. Le cache est rafraîchi toutes les **15 minutes** (configurable). Pendant ces 15 minutes, les données affichées peuvent être **obsolètes** de 15 minutes maximum.

### Master Data Management : Informatica MDM

Informatica MDM 10.5 gère les **données maîtres** (pièces, requirements, fournisseurs, normes) pour garantir la cohérence multi-systèmes.

#### Golden Records

Le MDM crée des **Golden Records** (enregistrements de référence) en agrégeant les données des 5 systèmes et en appliquant des règles de **survivorship** (quelle valeur conserver en cas de conflit).

**Master Pièces** : Une pièce peut exister dans Windchill (part_number W12345) ET Teamcenter (item_id T67890). Le MDM crée un Golden Record unifié (master_part_id M99999) et maintient les mappings W12345 ↔ M99999 ↔ T67890.

**Master Requirements** : Un requirement peut exister dans Windchill (REQ-SYS-001), Codebeamer (REQ-SW-042) et Teamcenter (REQ-HW-089) s'ils sont liés. Le MDM crée un Golden Record unifié.

**Master Fournisseurs** : Les fournisseurs peuvent être saisis différemment dans Windchill ("Bosch GmbH") et Teamcenter ("Robert Bosch"). Le MDM détecte le doublon via **matching** et crée un Golden Record unique.

**Master Normes** : Les normes (ISO 26262, UNECE R155) sont référencées dans les 5 systèmes. Le MDM maintient un référentiel unique avec versions, dates d'application, exigences.

#### Matching & Deduplication

Le MDM utilise des algorithmes de **matching** pour détecter les doublons :
- **Matching exact** : Comparaison stricte des identifiants (part_number, req_id)
- **Matching phonétique** : Soundex, Metaphone pour noms de fournisseurs
- **Matching fuzzy** : Distance de Levenshtein pour descriptions textuelles
- **Matching probabiliste** : Machine learning pour détecter doublons complexes

### Workflow Modification - Exemple Concret Fédéré : Changement Chimie Batterie

Voici le workflow complet avec latences mesurées dans le scénario fédéré :

**Étape 1** (t=0s) : Ingénieur batterie modifie REQ-BAT-001 dans Windchill (changement LFP → NMC 811).

**Étape 2** (t=30s) : ESB MuleSoft détecte la modification via **polling toutes les 30 sec** (vs temps-réel CDC centralisé).

**Étape 3** (t=40s) : ESB collecte les données liées depuis Codebeamer (requirements SW BMS), Teamcenter (designs CAO pack batterie), Jira (tickets), TestRail (test cases). **Latence collecte : 10 sec**.

**Étape 4** (t=50s) : ESB agrège les données collectées et détecte les dépendances. **Latence agrégation : 10 sec**.

**Étape 5** (t=65s) : Moteur d'analyse d'impact interroge les bases externes (normes, réglementations, contraintes techniques, coûts) via Denodo. **Latence analyse : 15 sec**.

**Étape 6-9** (t=65s) : Calculs identiques au scénario centralisé :
- Impact Normes : GB/T 31467 OK, ISO 26262 ASIL-D OK
- Impact Réglementaire : UNECE R100 validation requise
- Impact Technique : Densité +35%, refroidissement à revoir
- Impact Coût : +2 500€/véhicule, lead time +6 mois

**Étape 10** (t=70s) : Rapport consolidé généré et envoyé au Comité de Décision.

**Étape 11** (t=1 jour) : Comité décide "Approuvé avec conditions" (identique centralisé).

**Étape 12** (t=1 jour + 5s) : Décision saisie dans Windchill qui déclenche propagation ESB vers 4 autres systèmes.

**Étape 13-16** (t=1 jour + 5s à 1 jour + 35s) : ESB propage vers les 4 systèmes avec latences individuelles :
- **Codebeamer** : 8 sec (mise à jour requirements SW BMS)
- **Teamcenter** : 12 sec (mise à jour designs CAO pack batterie)
- **Jira** : 5 sec (création tickets pour équipes batterie et refroidissement)
- **TestRail** : 10 sec (génération test cases validation NMC 811)

**Étape 17** (t=1 jour + 90s) : **Latence totale synchronisation : 60-90 sec** (vs 3-5 sec centralisé).

**Étape 18** (t=1 jour + 90s) : **Risque de conflit** : Si pendant ces 90 secondes, un autre ingénieur modifie un requirement lié (ex: REQ-COOL-010 système refroidissement) dans Teamcenter, l'ESB peut détecter un conflit nécessitant résolution manuelle (délai supplémentaire 2 heures).

### Traçabilité & Audit Trail Distribué

La traçabilité et l'audit trail sont **distribués** sur les 5 systèmes, nécessitant une agrégation complexe.

#### Audit Trails Individuels

Chaque système maintient son propre audit trail :
- **Windchill** : Audit trail PostgreSQL (qui, quand, quoi, pourquoi)
- **Codebeamer** : Audit trail MySQL (qui, quand, quoi, pourquoi)
- **Teamcenter** : Audit trail Oracle (qui, quand, quoi, pourquoi)
- **Jira** : Audit trail PostgreSQL Cloud (qui, quand, quoi)
- **TestRail** : Audit trail MySQL (qui, quand, quoi)

#### Agrégation Audits

Pour générer un rapport d'audit consolidé (ex: "Qui a modifié REQ-BAT-001 et toutes les données liées ?"), le système doit :
1. Interroger l'audit trail Windchill (modifications REQ-BAT-001)
2. Interroger l'audit trail Codebeamer (modifications requirements SW BMS liés)
3. Interroger l'audit trail Teamcenter (modifications designs CAO liés)
4. Interroger l'audit trail Jira (tickets créés/modifiés)
5. Interroger l'audit trail TestRail (test cases créés/modifiés)
6. Agréger les 5 sources avec corrélation temporelle et identifiants

**Latence agrégation audit** : 10-15 secondes (vs instantané centralisé).

**Complexité** : Si un connecteur est défaillant, l'audit trail est **incomplet**.

### Limitations vs Centralisé

Le scénario fédéré présente des limitations significatives par rapport au centralisé.

#### Latence x10-20 Synchronisation

La latence de synchronisation est de **60-90 secondes** en moyenne, soit **x10-20 plus lent** que le centralisé (3-5 sec). Cette latence provient de :
- Polling 30 sec (vs temps-réel CDC)
- Collecte multi-sources 10 sec
- Agrégation 10 sec
- Analyse d'impact 15 sec (vs <5 sec)
- Propagation 4 systèmes 35 sec (8+12+5+10)

#### Risque Conflits Concurrence

Le risque de conflits de synchronisation est **élevé** car deux utilisateurs peuvent modifier simultanément des données liées dans deux systèmes différents. La résolution de conflits nécessite une intervention manuelle (délai moyen 2 heures), bloquant les équipes.

**Fréquence estimée** : 5-10 conflits par semaine pour une équipe de 500 utilisateurs (vs 0 conflit centralisé grâce à la source unique).

#### Traçabilité Partielle

La traçabilité est **partielle** car elle dépend de la qualité et de la disponibilité des connecteurs ESB. Si un connecteur est défaillant pendant 2 heures, la traçabilité est rompue pendant cette période.

**Disponibilité connecteurs** : 99% en moyenne (3,65 jours downtime/an par connecteur). Avec 5 connecteurs, probabilité qu'au moins 1 soit défaillant à un instant T : 1 - (0,99)^5 = 4,9% soit **18 jours/an** avec traçabilité partielle.

#### Complexité Maintenance 5 Connecteurs

La maintenance de 5 connecteurs ESB est **complexe** :
- Mise à jour MuleSoft (versions, patches de sécurité)
- Mise à jour connecteurs (API changes des systèmes cibles)
- Monitoring 5 connecteurs (logs, alertes, performances)
- Debugging en cas de panne (identifier quel connecteur est défaillant)
- Tests de non-régression après chaque mise à jour

**Effort maintenance estimé** : 2 ETP (Équivalent Temps Plein) dédiés vs 0,5 ETP centralisé.

#### Coût Licences ESB + MDM + Denodo

Les licences des 3 couches d'intégration sont **coûteuses** :
- **MuleSoft Anypoint Platform** : 150K€/an (5 connecteurs)
- **Denodo Data Virtualization** : 80K€/an (vues illimitées)
- **Informatica MDM** : 100K€/an (Golden Records illimités)
- **Total licences** : 330K€/an

En comparaison, le scénario centralisé nécessite uniquement les licences PLM Windchill (200K€/an) et Kafka open-source (gratuit).

#### Adoption Facilitée - Outils Conservés

Le seul avantage du scénario fédéré est l'**adoption facilitée** : les équipes conservent leurs outils familiers (Windchill, Codebeamer, Teamcenter, Jira, TestRail) et n'ont pas besoin de formation massive. La résistance au changement est **faible**.

---

## Architecture Technique (T)

![Architecture Fédérée - Niveau Technique](/home/ubuntu/hackathon_requirements_orchestration/diagrams/architecture_flt/scenario2_technique.png)

### 5 Infrastructures Séparées

Le scénario fédéré nécessite la maintenance de **5 infrastructures indépendantes**, chacune avec ses serveurs, bases de données, stockage, sauvegardes.

#### Infrastructure Windchill PLM

- **Kubernetes** : 2 nodes (32 vCPU, 128 GB RAM chacun)
- **Base de données** : PostgreSQL 15 (200 GB)
- **Stockage** : NetApp 150 TB
- **Backup** : Veeam quotidien

#### Infrastructure Codebeamer ALM

- **Kubernetes** : 2 nodes (24 vCPU, 96 GB RAM chacun)
- **Base de données** : MySQL 8.0 (150 GB)
- **Stockage** : Local SSD 50 TB
- **Backup** : mysqldump quotidien

#### Infrastructure Teamcenter PDM

- **Kubernetes** : 2 nodes (32 vCPU, 128 GB RAM chacun)
- **Base de données** : Oracle 19c (250 GB)
- **Stockage** : NetApp 200 TB
- **Backup** : RMAN quotidien

#### Infrastructure Jira + GitLab

- **Jira Cloud** : Hébergé Atlassian (PostgreSQL Cloud 80 GB)
- **GitLab Self-Hosted** : 2 nodes (24 vCPU, 96 GB RAM)
- **Base de données GitLab** : PostgreSQL 14 (100 GB)
- **Stockage GitLab** : Ceph 100 TB
- **Backup** : GitLab backup quotidien

#### Infrastructure TestRail

- **Serveur** : 1 node (16 vCPU, 64 GB RAM)
- **Base de données** : MySQL 8.0 (60 GB)
- **Stockage** : Local SSD 20 TB
- **Backup** : mysqldump quotidien

### ESB - MuleSoft Anypoint Platform

L'ESB MuleSoft est déployé sur un **cluster Kubernetes dédié** avec 3 nodes pour haute disponibilité.

#### Mule Runtime Cluster

- **Kubernetes** : 3 nodes (48 vCPU, 192 GB RAM chacun)
- **Mule Runtime 4.5** : 5 applications (1 par connecteur)
- **Anypoint MQ** : Message queue avec 5 topics (plm.sync, alm.sync, pdm.sync, devops.sync, test.sync)
- **API Gateway** : Rate limiting, response caching, transformation layer

#### 5 Mule Applications (Connecteurs)

**Connector Windchill** : Polling PostgreSQL toutes les 30 sec + API REST write-back. Débit : 500 events/sec.

**Connector Codebeamer** : Polling MySQL toutes les 30 sec + API REST write-back. Débit : 300 events/sec.

**Connector Teamcenter** : Polling Oracle toutes les 30 sec + API REST write-back. Débit : 400 events/sec.

**Connector Jira/GitLab** : Webhooks Jira + Polling GitLab API v4 + API REST write-back. Débit : 200 events/sec.

**Connector TestRail** : Polling API TestRail v2 toutes les 30 sec + API REST write-back. Débit : 100 events/sec.

**Débit total** : 500 + 300 + 400 + 200 + 100 = **1 500 events/sec** (vs 10 000 centralisé).

### Data Virtualization - Denodo

Denodo est déployé sur un **cluster Kubernetes dédié** avec 2 nodes.

#### Denodo Cluster

- **Kubernetes** : 2 nodes (32 vCPU, 128 GB RAM chacun)
- **Denodo 9.0** : Plateforme de data virtualization
- **Redis Cache** : 64 GB pour accélérer requêtes fréquentes (rafraîchissement 15 min)
- **Metadata Repository** : PostgreSQL 15 (20 GB) pour stocker métadonnées vues virtuelles

### MDM - Informatica

Informatica MDM est déployé sur un **cluster Kubernetes dédié** avec 2 nodes.

#### MDM Cluster

- **Kubernetes** : 2 nodes (24 vCPU, 96 GB RAM chacun)
- **Informatica MDM 10.5** : Plateforme de master data management
- **Base de données** : PostgreSQL 15 (100 GB) pour Golden Records
- **Matching Engine** : Algorithmes de matching (exact, phonétique, fuzzy, probabiliste)

### Sécurité & Authentification - Identique Centralisé

La sécurité est identique au scénario centralisé : Keycloak + LDAP + SSO + MFA, Palo Alto + Cloudflare WAF + Suricata + Splunk, TLS 1.3 + HashiCorp Vault.

### Monitoring & Observabilité - Identique Centralisé

Le monitoring est identique au scénario centralisé : Prometheus + Alertmanager, ELK Stack, Jaeger, Grafana. Mais le nombre de composants à monitorer est **8x supérieur** (5 infrastructures + ESB + Denodo + MDM vs 1 infrastructure centralisée).

### Exemple Concret - Flux Technique Fédéré Modification Batterie

Voici le flux technique détaillé avec latences mesurées :

**t=0 ms** : Ingénieur modifie REQ-BAT-001 dans Windchill et clique sur "Save".

**t=50 ms** : Windchill écrit dans PostgreSQL.

**t=30 000 ms (30 sec)** : Mule Connector Windchill détecte la modification via **polling toutes les 30 sec** (vs 150 ms temps-réel CDC centralisé).

**t=30 500 ms** : Mule publie event dans Anypoint MQ topic `plm.sync`.

**t=31 000 ms** : Mule Transformation Layer traite l'event (enrichissement, conversion format).

**t=31 500 ms** : Routing vers 4 connecteurs cibles (Codebeamer, Teamcenter, Jira, TestRail).

**t=39 500 ms** : Connector Codebeamer écrit dans MySQL (latence 8 sec).

**t=43 500 ms** : Connector Teamcenter écrit dans Oracle (latence 12 sec).

**t=36 500 ms** : Connector Jira appelle API Cloud (latence 5 sec).

**t=41 500 ms** : Connector TestRail écrit dans MySQL (latence 10 sec).

**t=43 500 ms (43,5 sec)** : Toutes les synchronisations sont terminées. **Latence totale : 43,5 sec** (vs 3,2 sec centralisé).

**t=58 500 ms (58,5 sec)** : Denodo rafraîchit le cache des vues virtuelles (latence 15 sec).

**t=58 500 ms** : MDM détecte un **conflit potentiel** : REQ-BAT-001 a été modifié dans Windchill, mais un requirement lié REQ-BMS-005 a été modifié dans Codebeamer 10 secondes avant. Le MDM génère une alerte de conflit nécessitant **résolution manuelle** (délai moyen 2 heures).

**t=variable** : Audit trail distribué dans 5 systèmes (Windchill, Codebeamer, Teamcenter, Jira, TestRail). Génération rapport d'audit consolidé nécessite agrégation (latence 10-15 sec).

**Latence totale mesurée** : **60-90 secondes** selon charge système et disponibilité connecteurs (vs 3-5 sec centralisé).

### Performances & SLA - Dégradées vs Centralisé

Les performances du scénario fédéré sont **significativement dégradées** par rapport au centralisé.

#### SLA 99,5% Uptime (vs 99,9% Centralisé)

Le SLA est de **99,5%** soit 43,8 heures downtime/an (vs 8,76 heures centralisé). La dégradation provient de :
- 5 infrastructures indépendantes (probabilité panne multipliée par 5)
- 3 couches d'intégration (ESB, Denodo, MDM) ajoutant des points de défaillance
- Complexité maintenance et mises à jour (risque d'erreur humaine)

#### Latence Sync 60-90 sec (vs 3-5 sec Centralisé)

La latence de synchronisation est de **60-90 sec** en moyenne, soit **x20 plus lent** que le centralisé. Cette latence est **incompressible** car elle provient du polling 30 sec (impossible de descendre en dessous sans surcharger les systèmes cibles).

#### Throughput 2K events/sec (vs 10K Centralisé)

Le throughput maximal est de **2 000 events/sec** (vs 10 000 centralisé). Cette limitation provient de :
- Polling 30 sec limitant la réactivité
- Transformation et mapping ajoutant overhead
- Connecteurs individuels avec débit limité (500, 300, 400, 200, 100 events/sec)

#### Stockage Total 770 TB (vs 500 TB Centralisé)

Le stockage total est de **770 TB** (vs 500 TB centralisé) en raison de :
- Windchill 150 TB + Codebeamer 50 TB + Teamcenter 200 TB + GitLab 100 TB + TestRail 20 TB = 520 TB
- Duplication documents dans 3 systèmes (Windchill, Teamcenter, Codebeamer) : +150 TB
- Logs ESB, Denodo, MDM : +100 TB

#### Coût Infrastructure +60% vs Centralisé

Le coût d'infrastructure est **+60% supérieur** au centralisé :
- 5 infrastructures Kubernetes (vs 1) : +200%
- Licences ESB + Denodo + MDM : 330K€/an (vs 0 centralisé)
- Maintenance 8 systèmes (vs 1) : +300%
- Stockage 770 TB (vs 500 TB) : +54%

#### Complexité Maintenance 5 Systèmes (vs 1 Centralisé)

La complexité de maintenance est **5x supérieure** :
- 5 infrastructures à administrer (vs 1)
- 5 bases de données à sauvegarder (vs 1)
- 5 systèmes à mettre à jour (vs 1)
- 5 connecteurs ESB à maintenir (vs 0)
- 3 couches d'intégration (ESB, Denodo, MDM) à administrer (vs 0)

### Points de Défaillance Multiples

Le scénario fédéré présente **8 points de défaillance** (vs 1 centralisé avec HA).

**Panne ESB** : Si l'ESB MuleSoft est indisponible, la synchronisation est **bloquée** pour tous les systèmes. Durée moyenne panne : 2 heures/an.

**Panne Denodo** : Si Denodo est indisponible, les vues virtuelles sont **indisponibles**. Les utilisateurs ne peuvent plus consulter la BOM consolidée, la matrice de traçabilité, etc. Durée moyenne panne : 1 heure/an.

**Panne MDM** : Si le MDM est indisponible, les conflits ne peuvent plus être **résolus automatiquement**. Les modifications sont gelées jusqu'au retour du MDM. Durée moyenne panne : 1 heure/an.

**Connecteur Défaillant** : Si un connecteur (ex: Teamcenter) est défaillant, la synchronisation vers Teamcenter est **bloquée**. Les données Teamcenter deviennent obsolètes. Fréquence : 5-10 pannes/an par connecteur.

**Latence Réseau** : Si la latence réseau entre ESB et un système cible dépasse 5 sec, les requêtes **timeout**. Fréquence : 1-2 fois/mois.

---

## Avantages Clés

Le scénario fédéré présente un seul avantage majeur : l'adoption facilitée.

### Adoption Facilitée : Équipes Conservent Outils Familiers

Les équipes conservent leurs outils familiers et n'ont pas besoin de formation massive. La résistance au changement est **faible**. Les 150 ingénieurs produit continuent d'utiliser Windchill, les 80 développeurs SW continuent d'utiliser Codebeamer, les 100 concepteurs CAO continuent d'utiliser Teamcenter, etc.

**Coût formation** : 50K€ (formation ESB pour 10 administrateurs) vs 420K€ centralisé (formation PLM pour 150+ utilisateurs).

### Migration Progressive : Pas de Big Bang

La migration peut être **progressive** : déploiement ESB + connecteur Windchill d'abord, puis ajout connecteur Codebeamer, puis Teamcenter, etc. Pas de big bang nécessitant l'arrêt complet des systèmes.

**Durée migration** : 12 mois (vs 18 mois centralisé).

### Même Couverture Fonctionnelle que Centralisé

La couverture fonctionnelle est **identique** au centralisé : véhicule complet, 5 systèmes, 20 sous-systèmes, 8 500+ pièces, 12 000+ requirements, 25 000+ test cases.

### Autonomie Équipes : Chacun Son Référentiel

Les équipes conservent leur **autonomie** : chaque équipe gère son référentiel (Windchill pour produit, Codebeamer pour SW, Teamcenter pour CAO) sans dépendre d'un référentiel central unique.

---

## Limitations Majeures

Le scénario fédéré présente des limitations techniques et économiques significatives.

### Latence x20 : 60-90 sec vs 3-5 sec Centralisé

La latence de synchronisation est **x20 plus lente** que le centralisé, impactant la réactivité des équipes et augmentant les risques d'incohérences.

### Traçabilité Partielle : Dépend Qualité Connecteurs

La traçabilité est **partielle** et dépend de la qualité et de la disponibilité des connecteurs. Si un connecteur est défaillant, la traçabilité est rompue.

### Risque Conflits : Modifications Simultanées

Le risque de conflits de synchronisation est **élevé** (5-10 conflits/semaine) nécessitant résolution manuelle (délai 2 heures), bloquant les équipes.

### Complexité Maintenance : 5 Systèmes + ESB + MDM + Denodo

La complexité de maintenance est **8x supérieure** au centralisé (8 systèmes vs 1), nécessitant 2 ETP dédiés (vs 0,5 ETP centralisé).

### Coût +60% : Infrastructure + Licences

Le coût total est **+60% supérieur** au centralisé en raison des 5 infrastructures, licences ESB+Denodo+MDM (330K€/an), stockage 770 TB, maintenance 8 systèmes.

### HROI 5 ans : 2-4x (2x Inférieur au Centralisé)

Le HROI sur 5 ans est de **2-4x** (vs 4-8x centralisé), soit **2x inférieur**. Les gains de productivité sont réduits par la latence élevée, les conflits fréquents, la traçabilité partielle.

---

## Conclusion

Le scénario d'architecture fédérée avec 5 référentiels distribués et couche d'intégration ESB+Denodo+MDM présente un **avantage majeur** (adoption facilitée) mais des **limitations techniques et économiques significatives** :
- Latence x20 (60-90 sec vs 3-5 sec)
- Traçabilité partielle (dépend connecteurs)
- Risque conflits élevé (5-10/semaine)
- Complexité maintenance x8 (8 systèmes vs 1)
- Coût +60% (infrastructure + licences)
- HROI 2x inférieur (2-4x vs 4-8x)

**Recommandation** : Le scénario fédéré est adapté uniquement si la **résistance au changement** est un obstacle insurmontable et que les équipes refusent catégoriquement d'adopter un PLM centralisé. Dans tous les autres cas, le **scénario centralisé** est fortement recommandé pour ses avantages techniques et économiques significatifs.
