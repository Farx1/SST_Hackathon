# Diagrammes d'Architecture F/L/T - Single Source of Truth Automobile

## Vue d'Ensemble

Ce document présente **6 diagrammes d'architecture détaillés** pour les 2 scénarios (Centralisé et Fédéré) selon le modèle **Fonctionnel / Logique / Technique (F/L/T)**.

### Objectifs des Diagrammes

1. **Couverture complète** : Véhicule → Systèmes → Sous-systèmes HW/SW → Pièces critiques
2. **Analyse d'impact intégrée** : Normes, réglementation, usinage pour chaque modification
3. **Exemples concrets SST** : Démonstration Single Source of Truth pour 3 pièces critiques
4. **Comparaison architecturale** : Avantages et limitations de chaque scénario

---

## Scénario 1 : Architecture Centralisée

### 1.1 Diagramme Fonctionnel (F) - Scénario 1

**Fichier** : `scenario1_fonctionnel.png` (525 KB)

**Contenu** :
- **Véhicule complet** : Véhicule Électrique Autonome
- **5 Systèmes principaux** : Propulsion, ADAS/Autonomie, Châssis & Sécurité, Carrosserie & Confort, Infotainment & Connectivité
- **20 Sous-systèmes critiques** : Batterie HV 800V, Moteur 350kW, LiDAR, Radar, Freinage régénératif, Direction électrique, etc.
- **3 Exemples de pièces critiques avec SST** :
  1. **Cellule Batterie Li-ion 21700** : REQ-BAT-001 → ISO 26262 ASIL-D + GB/T 31467 → TEST-BAT-001 → Impact (Chimie → Sécurité → Certification)
  2. **ECU Fusion NVIDIA Orin 254 TOPS** : REQ-ADAS-015 → ISO 26262 ASIL-D + UNECE R155 → TEST-ADAS-015 → Impact (Perf → Algo → Homologation)
  3. **Étrier Frein Aluminium Forgé** : REQ-BRAKE-003 → ISO 26262 ASIL-C + FMVSS 135 → TEST-BRAKE-003 → Impact (Matériau → Usinage → Validation)

**Analyse d'Impact** :
- Moteur centralisé avec 5 dimensions : Normes, Réglementation, Faisabilité Technique, Coût & Délai, Chaîne Approvisionnement
- Rapport automatique généré pour chaque modification

**Traçabilité** :
- Matrice complète bidirectionnelle : Requirements ↔ Design ↔ Tests ↔ Normes ↔ Pièces

---

### 1.2 Diagramme Logique (L) - Scénario 1

**Fichier** : `scenario1_logique.png` (513 KB)

**Contenu** :
- **PLM Central** : PTC Windchill comme Single Source of Truth
  - 6 modules : Requirements, Design, BOM, Change, Documents, Quality
  - Données : 12 000+ requirements, 8 500+ pièces, 25 000+ test cases
- **Change Data Capture (CDC)** : Debezium + Kafka pour synchronisation temps-réel (<5 sec)
- **Outils métiers** : Codebeamer ALM, Jira, GitLab, Jenkins, TestRail, Vector CANoe, ANSYS, MATLAB/Simulink
- **APIs bidirectionnelles** : REST, GraphQL, Webhooks avec OAuth 2.0 + JWT

**Workflow Modification - Exemple Concret** :
1. Ingénieur propose changement chimie batterie (LFP → NMC 811)
2. PLM déclenche analyse d'impact automatique
3. Impact Normes : GB/T 31467 OK, ISO 26262 ASIL-D OK
4. Impact Réglementaire : UNECE R100 validation requise
5. Impact Technique : Densité +35%, Refroidissement à revoir
6. Impact Coût : +2 500€/véhicule, Lead time +6 mois
7. Rapport consolidé → Comité Décision
8. Décision : Approuvé avec conditions
9. PLM propage changements : BOM, Requirements, Tests
10. **CDC synchronise tous outils en <5 secondes**

**Traçabilité & Audit Trail** :
- Matrice N-to-N complète
- Audit trail : Qui, Quand, Quoi, Pourquoi avec justification

---

### 1.3 Diagramme Technique (T) - Scénario 1

**Fichier** : `scenario1_technique.png` (239 KB)

**Contenu** :
- **Infrastructure Kubernetes** : 3 nodes (64 vCPU, 256 GB RAM chacun)
- **PLM Stack** : Windchill 12.1, Tomcat 9.0, Redis 7.0, Elasticsearch 8.x
- **Base de données** : PostgreSQL 15 Primary + 2 Replicas, Backup Veeam quotidien
- **Stockage** : NetApp FAS9000 (500 TB, 250K IOPS)
- **CDC Stack** : Debezium 2.4, Kafka 3.6 (3 brokers 32 vCPU, 128 GB), 5 topics Kafka
- **Connecteurs** : Codebeamer, Jira, TestRail, GitLab avec sync 2-way

**Sécurité** :
- IAM : Keycloak 23.x + LDAP + SSO SAML 2.0 + MFA Duo
- Cybersécurité : Firewall Palo Alto, WAF Cloudflare, IDS/IPS Suricata, SIEM Splunk
- Chiffrement : TLS 1.3 End-to-End, HashiCorp Vault

**Monitoring** :
- Métriques : Prometheus + Alertmanager
- Logs : ELK Stack (Elasticsearch 500 GB)
- Tracing : Jaeger Distributed Tracing
- Dashboards : Grafana (Performance, Business KPIs, Security)

**Exemple Concret - Flux Technique** :
1. Ingénieur modifie REQ-BAT-001 dans PLM
2. PostgreSQL WAL capture INSERT
3. Debezium publie event Kafka
4. Topic plm.requirements reçoit message
5. Kafka Streams transforme event
6. Routing vers Codebeamer + Jira + TestRail
7. Connecteurs écrivent dans MySQL/PostgreSQL
8. **Latence totale : 3,2 secondes**
9. Audit trail complet dans Elasticsearch

**Performances & SLA** :
- SLA : 99,9% Uptime
- Latence CDC : <5 sec
- Throughput : 10K events/sec
- Utilisateurs concurrents : 500

---

## Scénario 2 : Architecture Fédérée

### 2.1 Diagramme Fonctionnel (F) - Scénario 2

**Fichier** : `scenario2_fonctionnel.png` (433 KB)

**Contenu** :
- **Même couverture véhicule** que Scénario 1 (véhicule, systèmes, sous-systèmes, pièces)
- **3 Exemples de pièces critiques avec SST distribué** :
  1. **Cellule Batterie** : Source = Windchill PLM
  2. **ECU Fusion** : Source = Codebeamer ALM
  3. **Étrier Frein** : Source = Siemens Teamcenter

**Analyse d'Impact - Fédérée via ESB** :
- Agrégation multi-sources requise
- **Latence : 15-30 sec** vs 3-5 sec centralisé (x5-10 plus lent)

**Traçabilité - Via Couche Intégration** :
- Matrice virtuelle avec latence
- Synchronisation différée
- **Risque de conflits** de synchronisation

**Différences vs Centralisé** :
- ✓ Même couverture fonctionnelle
- ✗ Traçabilité partielle (dépend connecteurs)
- ✗ Latence analyse impact x5-10
- ✗ Risque incohérences multi-sources
- ✓ Équipes conservent outils familiers
- ✗ Complexité maintenance connecteurs

---

### 2.2 Diagramme Logique (L) - Scénario 2

**Fichier** : `scenario2_logique.png` (584 KB)

**Contenu** :
- **5 Référentiels métiers conservés** :
  1. Windchill PLM (150 ingénieurs produit)
  2. Codebeamer ALM (80 développeurs SW)
  3. Siemens Teamcenter (100 concepteurs CAO)
  4. Jira + GitLab (120 développeurs)
  5. TestRail (50 testeurs)

- **ESB - MuleSoft Anypoint Platform** :
  - 5 connecteurs bidirectionnels
  - Transformation & Mapping (DataWeave)
  - Orchestration workflows avec résolution conflits

- **Data Virtualization - Denodo 9.0** :
  - Vues virtuelles unifiées
  - Cache intelligent
  - 4 vues métiers : Requirements, BOM, Tests, Traçabilité

- **MDM - Informatica MDM 10.5** :
  - Golden Records
  - Matching & Deduplication
  - 4 données maîtres : Pièces, Requirements, Fournisseurs, Normes

**Workflow Modification - Exemple Concret Fédéré** :
1. Ingénieur modifie dans Windchill PLM
2. ESB détecte changement via **polling 30 sec**
3. Collecte données liées : Codebeamer REQ + Teamcenter CAO (**Latence 10 sec**)
4. Agrégation données
5. Analyse Impact Multi-Sources (**Latence 15 sec**)
6-9. Impacts Normes, Réglementaire, Technique, Coût (identiques)
10. Rapport consolidé → Comité Décision
11. Décision : Approuvé
12. ESB propage changements vers 5 systèmes
13-16. Synchronisations : Codebeamer (8 sec), Teamcenter (12 sec), Jira (5 sec), TestRail (10 sec)
17. **Latence totale : 60-90 sec** vs 3-5 sec centralisé
18. **Risque : Conflit si modification simultanée**

**Limitations vs Centralisé** :
- ✗ Latence x10-20 synchronisation
- ✗ Risque conflits concurrence
- ✗ Traçabilité partielle
- ✗ Complexité maintenance 5 connecteurs
- ✗ Coût licences ESB + MDM + Denodo
- ✓ Adoption facilitée - Outils conservés

---

### 2.3 Diagramme Technique (T) - Scénario 2

**Fichier** : `scenario2_technique.png` (794 KB)

**Contenu** :
- **5 Infrastructures séparées** :
  1. Windchill PLM : K8s 2 nodes (32 vCPU, 128 GB), PostgreSQL 200 GB, NetApp 150 TB
  2. Codebeamer ALM : K8s 2 nodes (24 vCPU, 96 GB), MySQL 150 GB, SSD 50 TB
  3. Teamcenter PDM : K8s 2 nodes (32 vCPU, 128 GB), Oracle 250 GB, NetApp 200 TB
  4. Jira Cloud + GitLab : PostgreSQL Cloud 80 GB + PostgreSQL 100 GB, Ceph 100 TB
  5. TestRail : MySQL 60 GB, SSD 20 TB

- **ESB - MuleSoft Anypoint** :
  - K8s 3 nodes (48 vCPU, 192 GB RAM chacun)
  - 5 Mule Applications (connecteurs)
  - Anypoint MQ avec 5 topics
  - API Gateway avec Rate Limiting, Caching, Transformation

- **Denodo Platform** :
  - K8s 2 nodes (32 vCPU, 128 GB)
  - Redis Cache 64 GB
  - Metadata Repository PostgreSQL

- **Informatica MDM** :
  - K8s 2 nodes (24 vCPU, 96 GB)
  - PostgreSQL 100 GB
  - Matching Engine

**Exemple Concret - Flux Technique Fédéré** :
1. Ingénieur modifie REQ-BAT-001 dans Windchill
2. Windchill écrit dans PostgreSQL
3. Mule Connector **polling 30 sec** détecte changement
4. Mule publie event dans Anypoint MQ
5. Topic plm.sync reçoit message
6. Mule Transformation Layer traite event
7. Routing vers Codebeamer + Teamcenter + Jira + TestRail
8-11. Connecteurs écrivent : Codebeamer (8 sec), Teamcenter (12 sec), Jira (5 sec), TestRail (10 sec)
12. **Latence totale : 60-90 sec** vs 3-5 sec centralisé
13. Denodo rafraîchit cache vues virtuelles (15 sec)
14. MDM détecte conflit potentiel → **Résolution manuelle**
15. Audit trail **distribué dans 5 systèmes**

**Performances & SLA - Dégradées** :
- SLA : 99,5% Uptime (vs 99,9% centralisé)
- Latence Sync : **60-90 sec** (vs 3-5 sec)
- Throughput : 2K events/sec (vs 10K)
- Stockage Total : **770 TB** (vs 500 TB)
- **Coût Infrastructure : +60%** vs centralisé
- **Complexité Maintenance : 5 systèmes** vs 1

**Points de Défaillance Multiples** :
- Risque : Panne ESB → Synchronisation bloquée
- Risque : Panne Denodo → Vues indisponibles
- Risque : Panne MDM → Conflits non résolus
- Risque : Connecteur défaillant → Incohérence
- Risque : Latence réseau → Timeout

---

## Comparaison Globale des 2 Scénarios

| Critère | Scénario 1 Centralisé | Scénario 2 Fédéré |
|---------|----------------------|-------------------|
| **Latence Synchronisation** | 3-5 sec | 60-90 sec |
| **Traçabilité** | 100% automatique | Partielle (dépend connecteurs) |
| **Analyse d'Impact** | Temps-réel (<5 sec) | Agrégation multi-sources (15-30 sec) |
| **Risque Conflits** | Faible (source unique) | Élevé (modifications simultanées) |
| **Complexité Maintenance** | 1 système | 5 systèmes + ESB + MDM + Denodo |
| **Coût Infrastructure** | Baseline | +60% |
| **SLA Uptime** | 99,9% | 99,5% |
| **Adoption Équipes** | Difficile (changement radical) | Facilitée (outils conservés) |
| **HROI 5 ans** | 4-8x | 2-4x |

---

## Utilisation des Diagrammes

### Dans les Présentations PowerPoint

Les diagrammes sont intégrés dans les slides :
- **Slide 10** : Scénario 1 Centralisé avec diagrammes F/L/T
- **Slide 11** : Scénario 2 Fédéré avec diagrammes F/L/T
- **Slide 12** : Comparaison avec tableau récapitulatif

### Dans la Documentation

Les diagrammes sont disponibles dans :
- `/diagrams/architecture_flt/*.png` (images PNG haute résolution)
- `/diagrams/architecture_flt/*.mmd` (fichiers sources Mermaid modifiables)
- Site web : `/client/public/scenario*.png`

### Formats Disponibles

- **PNG** : Haute résolution pour présentations et impressions
- **Mermaid (.mmd)** : Source modifiable pour évolutions futures

---

## Métadonnées Techniques

| Diagramme | Taille | Nœuds | Relations | Complexité |
|-----------|--------|-------|-----------|------------|
| Scénario 1 Fonctionnel | 525 KB | 45+ | 60+ | Élevée |
| Scénario 1 Logique | 513 KB | 50+ | 70+ | Très élevée |
| Scénario 1 Technique | 239 KB | 40+ | 55+ | Élevée |
| Scénario 2 Fonctionnel | 433 KB | 48+ | 65+ | Élevée |
| Scénario 2 Logique | 584 KB | 55+ | 80+ | Très élevée |
| Scénario 2 Technique | 794 KB | 60+ | 90+ | Extrêmement élevée |

**Total** : 3,1 MB pour 6 diagrammes professionnels

---

## Conclusion

Ces 6 diagrammes d'architecture F/L/T fournissent une **vision complète et technique** des 2 scénarios Single Source of Truth pour l'industrie automobile. Ils démontrent :

1. **Couverture exhaustive** : Du véhicule complet jusqu'aux pièces critiques individuelles
2. **Analyse d'impact intégrée** : Normes, réglementation, technique, coût pour chaque modification
3. **Exemples concrets** : 3 pièces critiques avec workflow complet de modification
4. **Comparaison objective** : Avantages et limitations mesurables de chaque approche

**Recommandation** : Le **Scénario 1 Centralisé** est fortement recommandé pour sa traçabilité 100%, sa latence 20x inférieure, son HROI 2x supérieur et sa simplicité de maintenance.
