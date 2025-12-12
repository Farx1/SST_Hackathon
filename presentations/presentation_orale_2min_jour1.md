# Présentation Orale Équipe 82 - Jour 1 du Hackathon

## Durée : 2 minutes (sans slides)

---

## 🎯 Partie 1 : Notre Compréhension de la Problématique (40 secondes)

Bonjour à tous. Nous sommes l'équipe 82, et nous avons travaillé sur la problématique de Capgemini Engineering concernant l'orchestration des requirements pour le développement de véhicules connectés électriques.

Nous avons compris que le défi central est la **fragmentation des outils** : aujourd'hui, les équipes SYS, SW et HW utilisent des référentiels séparés - CATIA Magic pour le système, Codebeamer pour le logiciel, et d'autres outils pour le hardware. Cette fragmentation génère **30 à 50% de rework** selon les études IBM et Jama Software, car les modifications dans un domaine ne sont pas immédiatement visibles dans les autres. Avec des contraintes critiques comme le niveau ASIL-C et ASIL-D de l'ISO 26262, et un délai de 18 mois pour livrer sur 5 marchés internationaux, cette incohérence représente un risque de **5 à 10 millions d'euros** en cas de non-conformité.

Notre mission était donc de proposer une architecture qui garantisse une **Single Source of Truth** - une source unique de vérité - pour synchroniser efficacement ces trois disciplines tout en respectant les normes internationales.

---

## 🔨 Partie 2 : Ce Que Nous Avons Fait Aujourd'hui (60 secondes)

Aujourd'hui, nous avons adopté une approche méthodique en trois étapes.

**Premièrement**, nous avons mené une **recherche documentaire exhaustive**. Nous avons analysé 15 normes internationales - ISO 26262 pour la sécurité fonctionnelle, UNECE R155 et R156 pour la cybersécurité, GB/T pour le marché chinois, FMVSS pour les États-Unis, et SAE J3061. Nous avons également étudié l'impact financier de la conformité : entre 500 000 et 2 millions d'euros par marché pour les tests d'homologation.

**Deuxièmement**, nous avons analysé **5 cas industriels réels** : Tesla avec son approche verticalement intégrée, Volvo Cars qui utilise Siemens Teamcenter et a atteint plus de 95% de conformité aux audits ISO 26262, BMW avec son architecture SOA, l'alliance Renault-Nissan-Mitsubishi qui a réduit ses délais de 40%, et Toyota avec son système de traçabilité end-to-end. Ces cas nous ont permis d'identifier les meilleures pratiques et les pièges à éviter.

**Troisièmement**, nous avons conçu **deux scénarios d'architecture** détaillés. Le scénario 1 est une architecture centralisée avec un PLM unique - PTC Windchill - et une synchronisation temps-réel via Change Data Capture utilisant Debezium et Apache Kafka. Le scénario 2 est une architecture fédérée qui conserve les 5 référentiels existants et les interconnecte via un ESB MuleSoft, une plateforme de Data Virtualization Denodo et un Master Data Management Informatica.

Pour chaque scénario, nous avons créé des **diagrammes d'architecture à trois niveaux** : fonctionnel, logique et technique. Nous avons également cadré un **modèle HROI préliminaire** avec trois scénarios - pessimiste, médian et optimiste - montrant des retours sur investissement allant de 2,27x à 12,16x sur 5 ans.

---

## 🚀 Partie 3 : Ce Que Nous Prévoyons de Faire Demain (20 secondes)

Demain, nous allons finaliser notre analyse et créer les livrables concrets.

Nous commencerons par une **analyse SWOT complète** des deux scénarios avec une matrice de décision multicritère pour recommander objectivement la meilleure solution. Nous affinerons le **modèle HROI** avec des calculs détaillés de CAPEX, OPEX, et des graphiques de payback et de sensibilité.

Nous documenterons **7 cas d'usage IA** - 4 génératifs pour l'auto-génération de requirements et de tests, et 3 agentiques pour l'orchestration intelligente et l'analyse d'impact prédictive. Nous créerons également un **Business Model Canvas** et un pitch exécutif pour les CxO.

Enfin, nous développerons un **site web interactif** de 9 pages présentant notre solution de manière professionnelle, avec tous les rapports téléchargeables en PDF.

Notre objectif est de livrer une recommandation claire, chiffrée et actionnable pour Capgemini Engineering.

Merci de votre attention !

---

## ⏱️ Timing Détaillé

- **Partie 1 (Problématique)** : 40 secondes
  - Introduction équipe : 5 sec
  - Contexte fragmentation : 15 sec
  - Impact chiffré : 10 sec
  - Mission SST : 10 sec

- **Partie 2 (Jour 1)** : 60 secondes
  - Recherche normes : 20 sec
  - Cas industriels : 20 sec
  - Scénarios + HROI : 20 sec

- **Partie 3 (Jour 2)** : 20 secondes
  - SWOT + HROI : 8 sec
  - IA + Business Model : 7 sec
  - Site web : 5 sec

**Total** : 120 secondes (2 minutes exactes)

---

## 💡 Conseils de Présentation

### Ton et Rythme

- **Ton** : Professionnel mais accessible, enthousiaste sans être excessif

- **Rythme** : 150 mots/minute (rythme naturel de conversation)

- **Pauses** : Marquer des pauses de 1-2 secondes entre les 3 parties pour laisser respirer

### Langage Corporel

- **Contact visuel** : Balayer l'audience régulièrement

- **Posture** : Debout, ouvert, mains visibles (éviter bras croisés ou mains dans les poches)

- **Gestes** : Utiliser les mains pour souligner les chiffres clés (30-50%, 5-10M€, 2 scénarios)

### Emphases Vocales

- **Mots-clés à accentuer** :
  - "Single Source of Truth"
  - "30 à 50% de rework"
  - "5 à 10 millions d'euros"
  - "95% de conformité" (cas Volvo)
  - "2,27x à 12,16x HROI"

### Gestion du Temps

- **Si en avance** (1 min 50 sec) : Ajouter un exemple concret de cas industriel (Tesla ou Volvo)

- **Si en retard** (2 min 10 sec) : Réduire la partie cas industriels à "5 cas analysés dont Tesla, Volvo et BMW"

### Transition entre Parties

- **Partie 1 → 2** : "Fort de cette compréhension, voici ce que nous avons accompli aujourd'hui..."

- **Partie 2 → 3** : "Avec ces fondations solides, demain nous allons..."

---

## 🎭 Variante : Présentation à Plusieurs Voix

Si l'équipe préfère se répartir la présentation (recommandé pour dynamiser) :

### **Personne 1 (Julien)** - Partie 1 : Problématique (40 sec)

- Présente le contexte et la mission

### **Personne 2 (Mehdi)** - Partie 2A : Recherche (30 sec)

- Présente les normes et cas industriels

### **Personne 3 (Léonard)** - Partie 2B : Scénarios (30 sec)

- Présente les 2 architectures et le HROI

### **Personne 4 (Jules)** - Partie 3 : Jour 2 (20 sec)

- Présente le plan de demain et conclut

**Avantage** : Plus dynamique, chaque personne a 20-40 secondes à mémoriser**Inconvénient** : Nécessite coordination et transitions fluides

---

## 📝 Version Condensée (si besoin de réduire à 1 min 30)

### Problématique (25 sec)

"Nous sommes l'équipe 82. Nous avons travaillé sur la fragmentation des outils de requirements SYS/SW/HW chez Capgemini Engineering. Cette fragmentation génère 30 à 50% de rework et représente un risque de 5 à 10 millions d'euros en cas de non-conformité ISO 26262. Notre mission : proposer une Single Source of Truth."

### Jour 1 (45 sec)

"Aujourd'hui, nous avons analysé 15 normes internationales, étudié 5 cas industriels dont Volvo qui atteint 95% de conformité avec Teamcenter, et conçu 2 scénarios d'architecture : un centralisé avec PLM unique et CDC temps-réel, un fédéré avec ESB. Nous avons cadré un HROI de 2,27x à 12,16x sur 5 ans."

### Jour 2 (20 sec)

"Demain, nous finalisons avec une analyse SWOT, un modèle HROI détaillé, 7 cas d'usage IA, un Business Model Canvas et un site web interactif. Objectif : une recommandation claire et actionnable. Merci !"

**Total** : 90 secondes (1 min 30)

