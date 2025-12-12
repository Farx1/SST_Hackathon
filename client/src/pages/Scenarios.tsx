import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, XCircle, AlertTriangle, Download, Layers, Database, Server } from "lucide-react";
import ImageZoom from "@/components/ImageZoom";

export default function Scenarios() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-7xl">
        <div className="mb-12 text-center space-y-4">
          <Badge variant="outline" className="px-4 py-2">
            Scénarios d'Architecture F/L/T
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            Deux Approches pour la Single Source of Truth
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comparaison détaillée des architectures Centralisée et Hybride Cloud-Edge-Blockchain selon le modèle 
            Fonctionnel / Logique / Technique avec couverture complète véhicule
          </p>
        </div>

        <Tabs defaultValue="centralized" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="centralized">Architecture Centralisée</TabsTrigger>
            <TabsTrigger value="federated">Architecture Hybride</TabsTrigger>
          </TabsList>

          {/* Scénario 1: Centralisé */}
          <TabsContent value="centralized" className="space-y-8">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">Scénario 1 : Architecture Centralisée</CardTitle>
                    <CardDescription>
                      PLM unique avec synchronisation temps-réel via Change Data Capture (Latence 3-5 sec)
                    </CardDescription>
                  </div>
                  <a 
                    href="/Scenario1_Architecture_Centralisee.pdf" 
                    download="Scenario1_Architecture_Centralisee.pdf"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Plan Détaillé
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                
                {/* Niveau Fonctionnel */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Layers className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Niveau Fonctionnel (F)</h3>
                      <p className="text-sm text-muted-foreground">Couverture complète : Véhicule → Systèmes → Sous-systèmes → Pièces critiques</p>
                    </div>
                  </div>
                  
                  <ImageZoom 
                    src="/scenario1_functional_enhanced.png" 
                    alt="Architecture Centralisée - Niveau Fonctionnel avec boucles MiL/SiL/HiL" 
                    className="w-full rounded-lg border shadow-lg"
                  />
                  
                  <div className="grid md:grid-cols-3 gap-4 mt-4">
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Exemple SST 1: Cellule Batterie</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p><strong>Pièce:</strong> Li-ion 21700 4800mAh</p>
                        <p><strong>REQ:</strong> REQ-BAT-001</p>
                        <p><strong>Normes:</strong> ISO 26262 ASIL-D + GB/T 31467</p>
                        <p><strong>Test:</strong> TEST-BAT-001 Cycle thermique</p>
                        <p><strong>Impact:</strong> Chimie → Sécurité → Certification</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Exemple SST 2: ECU Fusion</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p><strong>Pièce:</strong> NVIDIA Orin 254 TOPS</p>
                        <p><strong>REQ:</strong> REQ-ADAS-015 Latence &lt;50ms</p>
                        <p><strong>Normes:</strong> ISO 26262 ASIL-D + UNECE R155</p>
                        <p><strong>Test:</strong> TEST-ADAS-015 Edge cases</p>
                        <p><strong>Impact:</strong> Perf → Algo → Homologation</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Exemple SST 3: Étrier Frein</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p><strong>Pièce:</strong> Aluminium Forgé 12kN</p>
                        <p><strong>REQ:</strong> REQ-BRAKE-003</p>
                        <p><strong>Normes:</strong> ISO 26262 ASIL-C + FMVSS 135</p>
                        <p><strong>Test:</strong> TEST-BRAKE-003 1M cycles</p>
                        <p><strong>Impact:</strong> Matériau → Usinage → Validation</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                    <p className="text-sm"><strong>Analyse d'Impact Automatique:</strong> Moteur centralisé avec 5 dimensions (Normes, Réglementation, Faisabilité Technique, Coût & Délai, Chaîne Approvisionnement) + Traçabilité bidirectionnelle complète Requirements ↔ Design ↔ Tests ↔ Normes ↔ Pièces</p>
                  </div>
                </div>

                {/* Niveau Logique */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Database className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Niveau Logique (L)</h3>
                      <p className="text-sm text-muted-foreground">PLM Central + CDC Kafka + Outils métiers synchronisés</p>
                    </div>
                  </div>
                  
                  <ImageZoom 
                    src="/scenario1_logical_enhanced.png" 
                    alt="Architecture Centralisée - Niveau Logique avec CDC Kafka et flux temps réel" 
                    className="w-full rounded-lg border shadow-lg"
                  />
                  
                  <div className="bg-primary/5 p-6 rounded-lg border border-primary/20 space-y-3">
                    <h4 className="font-semibold text-sm">Workflow Modification - Exemple Concret: Changement Chimie Batterie (LFP → NMC 811)</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-xs">
                      <div className="space-y-1">
                        <p><strong>1.</strong> Ingénieur propose changement dans PLM</p>
                        <p><strong>2.</strong> PLM déclenche analyse d'impact automatique</p>
                        <p><strong>3.</strong> Impact Normes: GB/T 31467 OK, ISO 26262 ASIL-D OK</p>
                        <p><strong>4.</strong> Impact Réglementaire: UNECE R100 validation requise</p>
                        <p><strong>5.</strong> Impact Technique: Densité +35%, Refroidissement à revoir</p>
                      </div>
                      <div className="space-y-1">
                        <p><strong>6.</strong> Impact Coût: +2 500€/véhicule, Lead time +6 mois</p>
                        <p><strong>7.</strong> Rapport consolidé → Comité Décision</p>
                        <p><strong>8.</strong> Décision: Approuvé avec conditions</p>
                        <p><strong>9.</strong> PLM propage changements: BOM, Requirements, Tests</p>
                        <p className="text-primary font-semibold"><strong>10.</strong> CDC synchronise tous outils en &lt;5 secondes ✓</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">PLM Central - Windchill</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p>• 6 modules: Requirements, Design, BOM, Change, Documents, Quality</p>
                        <p>• 12 000+ requirements, 8 500+ pièces, 25 000+ test cases</p>
                        <p>• APIs bidirectionnelles: REST, GraphQL, Webhooks</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">CDC - Debezium + Kafka</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p>• Synchronisation temps-réel &lt;5 sec</p>
                        <p>• 5 topics Kafka: requirements, BOM, changes, tests, documents</p>
                        <p>• Outils: Codebeamer, Jira, GitLab, TestRail, ANSYS, MATLAB</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Niveau Technique */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Server className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Niveau Technique (T)</h3>
                      <p className="text-sm text-muted-foreground">Infrastructure Kubernetes + PostgreSQL + Kafka + Sécurité + Monitoring</p>
                    </div>
                  </div>
                  
                  <ImageZoom 
                    src="/scenario1_technical_enhanced.png" 
                    alt="Architecture Centralisée - Niveau Technique avec infrastructure cloud complète" 
                    className="w-full rounded-lg border shadow-lg"
                  />
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Infrastructure</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p>• Kubernetes 1.28: 3 nodes (64 vCPU, 256 GB RAM)</p>
                        <p>• PostgreSQL 15 Primary + 2 Replicas</p>
                        <p>• Kafka 3.6: 3 brokers (32 vCPU, 128 GB)</p>
                        <p>• NetApp FAS9000: 500 TB, 250K IOPS</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Sécurité</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p>• IAM: Keycloak + LDAP + SSO + MFA</p>
                        <p>• Firewall: Palo Alto + WAF Cloudflare</p>
                        <p>• IDS/IPS: Suricata + SIEM Splunk</p>
                        <p>• Chiffrement: TLS 1.3 + HashiCorp Vault</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Monitoring</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p>• Métriques: Prometheus + Alertmanager</p>
                        <p>• Logs: ELK Stack (Elasticsearch 500 GB)</p>
                        <p>• Tracing: Jaeger Distributed Tracing</p>
                        <p>• Dashboards: Grafana (Perf, Business, Security)</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                    <p className="text-sm"><strong>Performances & SLA:</strong> 99,9% Uptime • Latence CDC &lt;5 sec • Throughput 10K events/sec • 500 utilisateurs concurrents</p>
                  </div>
                </div>

                {/* Avantages et Défis */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        Avantages Clés
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>Traçabilité 100% automatique et temps-réel</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>Latence synchronisation 3-5 sec (cloud centralisé, vs &lt;1 sec edge hybride)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>Analyse d'impact automatique &lt;5 sec</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>Simplicité maintenance: 1 système vs 5</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>HROI 5 ans: 4-8x (légèrement supérieur au 4-5x hybride)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>Coût infrastructure: Baseline (vs +58% hybride avec edge+blockchain)</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-destructive/5 border-destructive/20">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-destructive" />
                        Défis à Considérer
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>Adoption difficile: Changement radical d'outils</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>Migration complexe: 18 mois pour déploiement complet</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>Formation équipes: 150+ utilisateurs à former</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>Résistance organisationnelle au changement</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>Point de défaillance unique (mitigé par HA)</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

              </CardContent>
            </Card>
          </TabsContent>

          {/* Scénario 2: Hybride Cloud-Edge-Blockchain */}
          <TabsContent value="federated" className="space-y-8">
            <Card className="border-2 border-accent/20">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">Scénario 2 : Architecture Hybride Cloud-Edge-Blockchain</CardTitle>
                    <CardDescription>
                      PLM Cloud Distribué + Edge Computing + Blockchain + IA Fédérée + Digital Twin Temps Réel (Latence Edge &lt;1 sec, Cloud &lt;5 sec)
                    </CardDescription>
                  </div>
                  <a 
                    href="/Guide_Scenario2_Hybride_Cloud_Edge_Blockchain.pdf" 
                    download="Guide_Scenario2_Hybride_Cloud_Edge_Blockchain.pdf"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg text-sm font-semibold hover:bg-accent/90 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Plan Détaillé
                  </a>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                
                {/* Niveau Fonctionnel */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Layers className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Niveau Fonctionnel (F)</h3>
                      <p className="text-sm text-muted-foreground">Même couverture véhicule avec IA Fédérée + Digital Twin + Blockchain</p>
                    </div>
                  </div>
                  
                  <ImageZoom 
                    src="/scenario2_hybrid_functional_wide.png" 
                    alt="Architecture Hybride - Niveau Fonctionnel avec IA Fédérée, Digital Twin et Blockchain (format large)" 
                    className="w-full rounded-lg border shadow-lg"
                  />
                  
                  <div className="grid md:grid-cols-3 gap-4 mt-4">
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Exemple SST 1: Cellule Batterie</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p><strong>Source:</strong> Windchill PLM</p>
                        <p><strong>Pièce:</strong> Li-ion 21700 4800mAh</p>
                        <p><strong>REQ:</strong> REQ-BAT-001</p>
                        <p><strong>Normes:</strong> ISO 26262 ASIL-D + GB/T 31467</p>
                        <p className="text-destructive"><strong>Sync:</strong> Via ESB polling 30 sec</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Exemple SST 2: ECU Fusion</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p><strong>Source:</strong> Codebeamer ALM</p>
                        <p><strong>Pièce:</strong> NVIDIA Orin 254 TOPS</p>
                        <p><strong>REQ:</strong> REQ-ADAS-015 Latence &lt;50ms</p>
                        <p><strong>Normes:</strong> ISO 26262 ASIL-D + UNECE R155</p>
                        <p className="text-destructive"><strong>Sync:</strong> Via ESB + MDM 8 sec</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Exemple SST 3: Étrier Frein</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p><strong>Source:</strong> Siemens Teamcenter</p>
                        <p><strong>Pièce:</strong> Aluminium Forgé 12kN</p>
                        <p><strong>REQ:</strong> REQ-BRAKE-003</p>
                        <p><strong>Normes:</strong> ISO 26262 ASIL-C + FMVSS 135</p>
                        <p className="text-destructive"><strong>Sync:</strong> Via ESB 12 sec</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="bg-destructive/5 p-4 rounded-lg border border-destructive/20">
                    <p className="text-sm"><strong>Analyse d'Impact Hybride:</strong> Edge Computing local &lt;1 sec • Blockchain audit trail immutable • IA Fédérée 95-98% précision • Digital Twin temps réel • Souveraineté données (RGPD/ITAR)</p>
                  </div>
                </div>

                {/* Niveau Logique */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Database className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Niveau Logique (L)</h3>
                      <p className="text-sm text-muted-foreground">PLM Cloud Distribué (3 régions) + Edge Computing + Blockchain Hyperledger</p>
                    </div>
                  </div>
                  
                  <ImageZoom 
                    src="/scenario2_hybrid_logical.png" 
                    alt="Architecture Hybride - Niveau Logique avec PLM Cloud Distribué + Edge Computing + Blockchain" 
                    className="w-full rounded-lg border shadow-lg"
                  />
                  
                  <div className="bg-destructive/5 p-6 rounded-lg border border-destructive/20 space-y-3">
                    <h4 className="font-semibold text-sm">Workflow Modification - Exemple Concret: Changement Chimie Batterie (LFP → NMC 811)</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-xs">
                      <div className="space-y-1">
                        <p><strong>1.</strong> Ingénieur modifie dans Windchill PLM</p>
                        <p className="text-destructive"><strong>2.</strong> ESB détecte changement via polling 30 sec</p>
                        <p className="text-destructive"><strong>3.</strong> Collecte données: Codebeamer + Teamcenter (10 sec)</p>
                        <p><strong>4.</strong> Agrégation données</p>
                        <p className="text-destructive"><strong>5.</strong> Analyse Impact Multi-Sources (15 sec)</p>
                        <p><strong>6-9.</strong> Impacts Normes, Réglementaire, Technique, Coût</p>
                      </div>
                      <div className="space-y-1">
                        <p><strong>10.</strong> Rapport consolidé → Comité Décision</p>
                        <p><strong>11.</strong> Décision: Approuvé</p>
                        <p><strong>12.</strong> ESB propage vers 5 systèmes</p>
                        <p className="text-destructive"><strong>13-16.</strong> Sync: Codebeamer (8s), Teamcenter (12s), Jira (5s), TestRail (10s)</p>
                        <p className="text-destructive font-semibold"><strong>17.</strong> Latence totale: 60-90 sec (x20 plus lent) ✗</p>
                        <p className="text-destructive font-semibold"><strong>18.</strong> Risque: Conflit si modification simultanée ✗</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">5 Référentiels Conservés</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p>• Windchill PLM (150 ingénieurs produit)</p>
                        <p>• Codebeamer ALM (80 développeurs SW)</p>
                        <p>• Siemens Teamcenter (100 concepteurs CAO)</p>
                        <p>• Jira + GitLab (120 développeurs)</p>
                        <p>• TestRail (50 testeurs)</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Couche Intégration</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p>• ESB MuleSoft: 5 connecteurs bidirectionnels</p>
                        <p>• Denodo: Data Virtualization + 4 vues métiers</p>
                        <p>• MDM Informatica: Golden Records + Matching</p>
                        <p className="text-destructive">• Complexité: 5 systèmes à maintenir vs 1</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Niveau Technique */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Server className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">Niveau Technique (T)</h3>
                      <p className="text-sm text-muted-foreground">3 Régions (EU/CN/US) + Kubernetes + Galera + CockroachDB + Blockchain</p>
                    </div>
                  </div>
                  
                  <ImageZoom 
                    src="/scenario2_hybrid_technical.png" 
                    alt="Architecture Hybride - Niveau Technique avec 3 régions (EU/CN/US) + Kubernetes + Blockchain" 
                    className="w-full rounded-lg border shadow-lg"
                  />
                  
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">5 Infrastructures</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p>• Windchill: K8s 2 nodes, PostgreSQL 200 GB, NetApp 150 TB</p>
                        <p>• Codebeamer: K8s 2 nodes, MySQL 150 GB, SSD 50 TB</p>
                        <p>• Teamcenter: K8s 2 nodes, Oracle 250 GB, NetApp 200 TB</p>
                        <p>• Jira+GitLab: PostgreSQL Cloud 80 GB + Ceph 100 TB</p>
                        <p>• TestRail: MySQL 60 GB, SSD 20 TB</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">ESB + Denodo + MDM</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p>• MuleSoft: K8s 3 nodes (48 vCPU, 192 GB)</p>
                        <p>• Denodo: K8s 2 nodes (32 vCPU, 128 GB)</p>
                        <p>• MDM: K8s 2 nodes (24 vCPU, 96 GB)</p>
                        <p className="text-destructive">• Coût licences: ESB + MDM + Denodo élevé</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-card/50">
                      <CardHeader>
                        <CardTitle className="text-sm">Points de Défaillance</CardTitle>
                      </CardHeader>
                      <CardContent className="text-xs space-y-1">
                        <p className="text-destructive">• Panne ESB → Sync bloquée</p>
                        <p className="text-destructive">• Panne Denodo → Vues indisponibles</p>
                        <p className="text-destructive">• Panne MDM → Conflits non résolus</p>
                        <p className="text-destructive">• Connecteur défaillant → Incohérence</p>
                        <p className="text-destructive">• Latence réseau → Timeout</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="bg-destructive/5 p-4 rounded-lg border border-destructive/20">
                    <p className="text-sm"><strong>Performances & SLA Dégradées:</strong> 99,5% Uptime (vs 99,9%) • Latence 60-90 sec (vs 3-5 sec) • Throughput 2K events/sec (vs 10K) • Stockage 770 TB (vs 500 TB) • Coût +60%</p>
                  </div>
                </div>

                {/* Avantages et Limitations */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        Avantages Clés
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>Adoption facilitée: Équipes conservent outils familiers</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>Migration progressive: Pas de big bang</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>Même couverture fonctionnelle que centralisé</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>Autonomie équipes: Chacun son référentiel</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-destructive/5 border-destructive/20">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-destructive" />
                        Limitations Majeures
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm space-y-2">
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>Latence x20: 60-90 sec vs 3-5 sec centralisé</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>Traçabilité partielle: Dépend qualité connecteurs</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>Risque conflits: Modifications simultanées</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>Complexité maintenance: 5 systèmes + ESB + MDM + Denodo</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>Coût +60%: Infrastructure + Licences</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <span>HROI 5 ans: 2-4x (2x inférieur au centralisé)</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Comparaison Globale */}
        <Card className="border-2 border-primary/20 mt-12">
          <CardHeader>
            <CardTitle className="text-2xl">Comparaison Globale des 2 Scénarios</CardTitle>
            <CardDescription>
              Analyse comparative chiffrée basée sur les diagrammes d'architecture F/L/T
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold">Critère</th>
                    <th className="text-left py-3 px-4 font-semibold">Scénario 1 Centralisé</th>
                    <th className="text-left py-3 px-4 font-semibold">Scénario 2 Hybride</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Latence Synchronisation</td>
                    <td className="py-3 px-4 text-primary font-semibold">3-5 sec</td>
                    <td className="py-3 px-4 text-accent font-semibold">Edge &lt;1 sec, Cloud &lt;5 sec</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Traçabilité</td>
                    <td className="py-3 px-4 text-primary font-semibold">100% automatique</td>
                    <td className="py-3 px-4 text-accent font-semibold">100% Immutable (Blockchain)</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Analyse d'Impact</td>
                    <td className="py-3 px-4 text-primary font-semibold">Temps-réel (&lt;5 sec)</td>
                    <td className="py-3 px-4 text-accent font-semibold">Edge + Digital Twin (&lt;1 sec)</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Risque Conflits</td>
                    <td className="py-3 px-4 text-primary font-semibold">Faible (source unique)</td>
                    <td className="py-3 px-4 text-accent font-semibold">Très Faible (Blockchain Consensus)</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Complexité Maintenance</td>
                    <td className="py-3 px-4 text-primary font-semibold">1 système</td>
                    <td className="py-3 px-4 text-accent font-semibold">3 régions + Kubernetes + Blockchain</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Coût Infrastructure</td>
                    <td className="py-3 px-4 text-primary font-semibold">Baseline</td>
                    <td className="py-3 px-4 text-accent font-semibold">+20% (Cloud distribué)</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">SLA Uptime</td>
                    <td className="py-3 px-4 text-primary font-semibold">99,9%</td>
                    <td className="py-3 px-4 text-accent font-semibold">99,95% (Multi-region)</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-medium">Adoption Équipes</td>
                    <td className="py-3 px-4 text-destructive">Difficile (changement radical)</td>
                    <td className="py-3 px-4 text-accent font-semibold">Modérée (formation Blockchain)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium">HROI 5 ans</td>
                    <td className="py-3 px-4 text-primary font-semibold text-lg">4-8x</td>
                    <td className="py-3 px-4 text-accent font-semibold text-lg">4-5x</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="font-semibold text-primary mb-2">Deux Scénarios Viables selon le Contexte</p>
              <p className="text-sm text-muted-foreground">
                <strong>Scénario 1 Centralisé</strong> : Recommandé pour simplicité (1 système), coûts optimisés (baseline) et latence ultra-faible (3-5 sec). Idéal pour organisations prêtes au changement radical.<br/>
                <strong>Scénario 2 Hybride</strong> : Recommandé pour souveraineté données (RGPD/ITAR), résilience multi-région (99.95% uptime), traçabilité immutable (Blockchain) et performance edge (&lt;1 sec). Idéal pour OEM/Tier1 multi-nationaux avec exigences réglementaires strictes.
              </p>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4">
              <a 
                href="/Diagrammes_Architecture_FLT_Complets.pdf" 
                download="Diagrammes_Architecture_FLT_Complets.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                <Download className="w-5 h-5" />
                Télécharger Documentation Complète des Diagrammes F/L/T
              </a>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
