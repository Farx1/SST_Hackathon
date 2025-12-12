import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Building2, CheckCircle2, Download, TrendingUp, Zap, Target, Users, Cog } from "lucide-react";

export default function IndustrialCases() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <Badge variant="outline" className="mb-4">
            <Building2 className="w-4 h-4 mr-2" />
            Cas d'Usage Industriels
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            Benchmarks Constructeurs Automobiles
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Analyse comparative des approches réelles de 5 constructeurs majeurs en matière d'orchestration des requirements avec statistiques mesurables et HROI documentés.
          </p>
        </div>

        {/* Download Button */}
        <div className="flex justify-center gap-4">
          <Button asChild size="lg" className="gap-2">
            <a href="/industrial_cases_comparative_stats.md" download>
              <Download className="w-5 h-5" />
              Télécharger l'Analyse Complète
            </a>
          </Button>
        </div>

        {/* Graphiques Comparatifs */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-center">Visualisations Comparatives</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>HROI vs Payback Period</CardTitle>
                <CardDescription>Positionnement des constructeurs sur performance financière</CardDescription>
              </CardHeader>
              <CardContent>
                <img 
                  src="/oem_roi_payback.png" 
                  alt="HROI vs Payback Period" 
                  className="w-full h-auto rounded-lg border border-border"
                />
                <p className="text-sm text-muted-foreground mt-4">
                  Zone optimale (vert) : Payback &lt; 18 mois et HROI &gt; 4x. Taille des bulles = Réduction rework %.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Comparaison Multi-Critères</CardTitle>
                <CardDescription>Radar chart normalisé sur 6 dimensions clés</CardDescription>
              </CardHeader>
              <CardContent>
                <img 
                  src="/oem_radar_comparison.png" 
                  alt="Radar Comparatif" 
                  className="w-full h-auto rounded-lg border border-border"
                />
                <p className="text-sm text-muted-foreground mt-4">
                  Scores normalisés 0-100 : HROI, Payback, Time-to-Market, Rework, Conformité, Overhead.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Métriques Clés par Constructeur</CardTitle>
              <CardDescription>Comparaison détaillée des 4 indicateurs majeurs</CardDescription>
            </CardHeader>
            <CardContent>
              <img 
                src="/oem_metrics_bars.png" 
                alt="Métriques Clés" 
                className="w-full h-auto rounded-lg border border-border"
              />
              <p className="text-sm text-muted-foreground mt-4">
                Ligne rouge pointillée = Notre scénario médian (HROI 5,32x, Payback 15 mois).
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tableau Comparatif Synthétique */}
        <Card>
          <CardHeader>
            <CardTitle>Tableau Comparatif Synthétique</CardTitle>
            <CardDescription>Vue d'ensemble des approches et résultats mesurés</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-3 font-bold">Critère</th>
                    <th className="text-left p-3 font-bold">Volvo<br/><span className="text-xs font-normal text-muted-foreground">(Centralisé)</span></th>
                    <th className="text-left p-3 font-bold">BMW<br/><span className="text-xs font-normal text-muted-foreground">(Digital Twin)</span></th>
                    <th className="text-left p-3 font-bold">Renault-Nissan<br/><span className="text-xs font-normal text-muted-foreground">(Fédéré)</span></th>
                    <th className="text-left p-3 font-bold">Toyota<br/><span className="text-xs font-normal text-muted-foreground">(Lean SBCE)</span></th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="p-3 font-semibold">Type Architecture</td>
                    <td className="p-3">Centralisée PLM</td>
                    <td className="p-3">Hybride transition</td>
                    <td className="p-3">Fédérée multi-PLM</td>
                    <td className="p-3">Décentralisée lean</td>
                  </tr>
                  <tr className="border-b border-border/50 bg-accent/5">
                    <td className="p-3 font-semibold">HROI (5 ans)</td>
                    <td className="p-3 text-green-600 font-bold">4-6x</td>
                    <td className="p-3 text-green-600 font-bold">6-8x</td>
                    <td className="p-3 text-yellow-600 font-bold">3-4x</td>
                    <td className="p-3 text-green-600 font-bold">5-7x</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-3 font-semibold">Payback Period</td>
                    <td className="p-3">14-18 mois</td>
                    <td className="p-3">18-24 mois</td>
                    <td className="p-3 text-green-600">12-15 mois</td>
                    <td className="p-3 text-green-600">10-14 mois</td>
                  </tr>
                  <tr className="border-b border-border/50 bg-accent/5">
                    <td className="p-3 font-semibold">Réduction Time-to-Market</td>
                    <td className="p-3">-15%</td>
                    <td className="p-3 text-green-600">-20%</td>
                    <td className="p-3 text-yellow-600">Neutre</td>
                    <td className="p-3">-10%</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-3 font-semibold">Réduction Rework</td>
                    <td className="p-3">-40%</td>
                    <td className="p-3">-35%</td>
                    <td className="p-3 text-yellow-600">-25%</td>
                    <td className="p-3 text-green-600">-50%</td>
                  </tr>
                  <tr className="border-b border-border/50 bg-accent/5">
                    <td className="p-3 font-semibold">Conformité ISO 26262</td>
                    <td className="p-3 text-green-600">&gt;95%</td>
                    <td className="p-3">90-95%</td>
                    <td className="p-3 text-yellow-600">85-90%</td>
                    <td className="p-3 text-green-600">92-97%</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-3 font-semibold">Overhead Coordination</td>
                    <td className="p-3 text-green-600">5-10%</td>
                    <td className="p-3">10-15%</td>
                    <td className="p-3 text-red-600">15-20%</td>
                    <td className="p-3 text-green-600">5-10%</td>
                  </tr>
                  <tr className="border-b border-border/50 bg-accent/5">
                    <td className="p-3 font-semibold">Coût Implémentation</td>
                    <td className="p-3">8-12M€</td>
                    <td className="p-3 text-red-600">15-25M€</td>
                    <td className="p-3 text-green-600">5-8M€ /marque</td>
                    <td className="p-3 text-green-600">3-5M€</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-3 font-semibold">Scalabilité</td>
                    <td className="p-3 text-green-600">Excellente</td>
                    <td className="p-3 text-green-600">Excellente</td>
                    <td className="p-3 text-yellow-600">Limitée</td>
                    <td className="p-3">Bonne</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Cas d'Usage Détaillés */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-center">Analyses Détaillées par Constructeur</h2>

          {/* Volvo */}
          <Card className="border-blue-500/20">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-6 h-6 text-blue-500" />
                  Volvo Group : PLM Centralisé et Excellence Conformité
                </CardTitle>
                <Badge variant="outline" className="bg-blue-500/10">Architecture Centralisée</Badge>
              </div>
              <CardDescription>
                PTC Windchill PLM + ShareAspace cloud synchronization + MES Model Examiner ISO 26262
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">&gt;95%</div>
                  <div className="text-sm text-muted-foreground">Taux conformité audits ISO 26262 + ASPICE</div>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">-25%</div>
                  <div className="text-sm text-muted-foreground">Réduction cycle développement (réutilisation composants)</div>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">-30%</div>
                  <div className="text-sm text-muted-foreground">Coût de non-qualité (détection précoce défauts)</div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Bénéfices Architecture Centralisée
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Traçabilité bidirectionnelle complète</strong> : Requirements → Design → Tests → Validation avec audit trail complet</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Synchronisation temps réel</strong> : Volvo Cars (Suède) ↔ CEVT (Chine) via ShareAspace cloud</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Réduction overhead administratif</strong> : -25% grâce à processus standardisés</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Standardisation multi-marques</strong> : Volvo Trucks, Volvo CE, Volvo Cars sur même PLM</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                <p className="text-sm">
                  <strong>Insight clé</strong> : L'approche centralisée de Volvo démontre qu'un PLM unique peut gérer efficacement 
                  la complexité multi-sites et multi-marques tout en maintenant un taux de conformité exceptionnel (&gt;95%). 
                  Le HROI de 4-6x sur 5 ans est cohérent avec notre scénario médian (5,32x).
                </p>
              </div>
            </CardContent>
          </Card>

          {/* BMW */}
          <Card className="border-orange-500/20">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <CardTitle className="flex items-center gap-2">
                  <Cog className="w-6 h-6 text-orange-500" />
                  BMW Group : Digital Twin et Transformation PLM
                </CardTitle>
                <Badge variant="outline" className="bg-orange-500/10">Digital Twin + Hybride</Badge>
              </div>
              <CardDescription>
                Migration SAP PLM → Dassault 3DEXPERIENCE + BMW iFACTORY digital twins complets
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">-30%</div>
                  <div className="text-sm text-muted-foreground">Réduction cycle développement (digital twins)</div>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">-40%</div>
                  <div className="text-sm text-muted-foreground">Prototypage physique (simulation virtuelle)</div>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">+25%</div>
                  <div className="text-sm text-muted-foreground">Amélioration qualité produit</div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Bénéfices Digital Twin
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Détection défauts avant production</strong> : 50-60% des défauts identifiés en phase virtuelle</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Optimisation layout usine</strong> : -15% surface nécessaire grâce à simulation 3D</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Réduction coûts prototypage</strong> : 3-5M€ économisés par nouveau modèle</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Synchronisation parfaite</strong> : Engineering ↔ Manufacturing via digital twin unique</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-orange-500/5 border border-orange-500/20 rounded-lg">
                <p className="text-sm">
                  <strong>Insight clé</strong> : BMW démontre que l'investissement dans le digital twin (15-25M€ CAPEX) génère 
                  le HROI le plus élevé (6-8x) grâce à la réduction massive du prototypage physique. Cependant, le payback est 
                  plus long (18-24 mois) que notre scénario médian (15 mois).
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Renault-Nissan */}
          <Card className="border-green-500/20">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-6 h-6 text-green-600" />
                  Renault-Nissan Alliance : Architecture Fédérée CMF
                </CardTitle>
                <Badge variant="outline" className="bg-green-500/10">Architecture Fédérée</Badge>
              </div>
              <CardDescription>
                Aras PLM (Renault) + Siemens Teamcenter (Nissan) + ShareAspace middleware + CMF modules
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">1.5-2 Mds€</div>
                  <div className="text-sm text-muted-foreground">Économies annuelles (partage composants CMF)</div>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">+15-20%</div>
                  <div className="text-sm text-muted-foreground">Overhead coordination inter-marques</div>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">+40%</div>
                  <div className="text-sm text-muted-foreground">Diversité catalogue (même base technique)</div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  Défis Architecture Fédérée
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span><strong>Complexité gouvernance</strong> : 3 PLM différents (Aras, Teamcenter, legacy) à synchroniser</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span><strong>Risque incohérences</strong> : 5-8% des changes nécessitent reconciliation manuelle</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span><strong>Coût middleware</strong> : 2-3M€/an pour ShareAspace + maintenance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span><strong>Latence décisions</strong> : +2-3 semaines pour changes impactant multiple marques</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-green-500/5 border border-green-500/20 rounded-lg">
                <p className="text-sm">
                  <strong>Insight clé</strong> : L'approche fédérée de Renault-Nissan génère des économies d'échelle massives 
                  (1.5-2 Mds€/an) mais au prix d'un overhead coordination élevé (+15-20%). Le HROI (3-4x) est inférieur à notre 
                  scénario médian (5,32x), confirmant que la centralisation est plus efficace pour la synchronisation.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Toyota */}
          <Card className="border-red-500/20">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-6 h-6 text-red-600" />
                  Toyota Motor : Lean & Set-Based Concurrent Engineering
                </CardTitle>
                <Badge variant="outline" className="bg-red-500/10">Lean SBCE</Badge>
              </div>
              <CardDescription>
                Toyota Production System (TPS) + Set-Based Concurrent Engineering + Kaizen continuous
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">-50%</div>
                  <div className="text-sm text-muted-foreground">Réduction rework (set-based approach)</div>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">10-14 mois</div>
                  <div className="text-sm text-muted-foreground">Payback period (le plus rapide)</div>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">90%</div>
                  <div className="text-sm text-muted-foreground">Lessons learned documentées</div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Bénéfices Approche Lean
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Flexibilité maximale</strong> : Exploration 2-3 solutions parallèles jusqu'à convergence tardive (70% plus tard)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Réduction rework exceptionnelle</strong> : -50% vs 30-40% industrie grâce à set-based design</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Quality at launch</strong> : 40-50% moins de défauts que moyenne industrie</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span><strong>Knowledge capture</strong> : 90% lessons learned documentées (vs 30-40% industrie)</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-lg">
                <p className="text-sm">
                  <strong>Insight clé</strong> : Toyota démontre que l'approche lean peut générer un HROI élevé (5-7x) avec 
                  le payback le plus rapide (10-14 mois). Cependant, cette approche nécessite une culture lean mature (5-10 ans) 
                  et est moins adaptée aux contraintes réglementaires strictes (ISO 26262 ASIL-C/D).
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recommandation Finale */}
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              Recommandation Basée sur Benchmarks
            </CardTitle>
            <CardDescription>
              Scénario optimal pour véhicules connectés électriques 18 mois avec conformité ISO 26262 + UNECE R155
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-6 bg-background rounded-lg border-2 border-primary/30">
              <h3 className="text-xl font-bold mb-4">Architecture Centralisée + IA (Type Volvo + BMW)</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Justification Statistique</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span><strong>Time-to-market</strong> : -15-20% compatible avec contrainte 18 mois</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span><strong>Conformité</strong> : &gt;95% taux succès audits (critique automotive)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span><strong>HROI</strong> : 4-8x sur 5 ans (médian 5,32x cohérent benchmark)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span><strong>Payback</strong> : 12-18 mois (BMW 18-24, Volvo 14-18, notre médian 15)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span><strong>Réutilisation</strong> : +35-40% taux réutilisation composants</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Différenciateur IA</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <Zap className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>Volvo/BMW n'ont pas encore intégré IA agentique à grande échelle</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Zap className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>Opportunité de réduire overhead coordination de 15-20% → 5-10%</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Zap className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>Détection incohérences automatique : 70-80% vs 50-60% manuel</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Zap className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>Génération requirements dérivés : -70% effort vs approche traditionnelle</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button asChild size="lg" className="gap-2">
                <a href="/business-model">
                  <TrendingUp className="w-5 h-5" />
                  Voir le Business Model Complet
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Sources et Références</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li>• PTC Case Studies (Volvo CE, BMW Group PLM transformations)</li>
              <li>• Dassault Systèmes (BMW 3DEXPERIENCE migration 2024)</li>
              <li>• Eurostep ShareAspace (Renault-Nissan collaboration efficiency)</li>
              <li>• MIT Sloan Review (Toyota SBCE principles, Sobek et al. 1999)</li>
              <li>• Dart AI (BMW project management digital transformation 2025)</li>
              <li>• Engineering.com (BMW/Volvo PLM re-platforming analyses)</li>
              <li>• Automotive Manufacturing Solutions (Toyota 2025 lean manufacturing system)</li>
              <li>• Siemens Teamcenter (Nissan Motor Corporation case study)</li>
              <li>• Aras PLM Platform (Renault full lifecycle traceability 2019)</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
