import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { AutoCarousel } from "@/components/AutoCarousel";
import ImageZoom from "@/components/ImageZoom";
import { APP_TITLE, TEAM_NAME, HACKATHON_DURATION } from "@/const";
import { Link } from "wouter";
import { 
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  DollarSign,
  Users,
  Zap,
  Shield,
  Target,
  CheckCircle2
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <div className="container relative py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center space-y-8">
            <Badge variant="outline" className="px-4 py-2 text-sm font-medium">
              {TEAM_NAME} • {HACKATHON_DURATION}
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Orchestration des Requirements avec Single Source of Truth
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Comment synchroniser efficacement les exigences SYS, SW et HW pour le développement 
              de véhicules connectés électriques en 18 mois ?
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/scenarios">
                <Button size="lg" className="gap-2 group">
                  Découvrir les Scénarios
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/team">
                <Button size="lg" variant="outline" className="gap-2">
                  <Users className="w-4 h-4" />
                  Notre Équipe
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1 : PROBLÈME */}
      <section className="py-20 bg-gradient-to-b from-destructive/5 to-background">
        <div className="container">
          <div className="mx-auto max-w-5xl space-y-12">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 mb-4">
                <AlertTriangle className="w-8 h-8 text-destructive" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Le Problème</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Capgemini Engineering doit développer un véhicule connecté électrique conforme aux normes 
                internationales (ISO 26262 ASIL-C/D, UNECE R155/R156, GB/T, FMVSS) en seulement 18 mois 
                pour 5 marchés simultanés.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Carte 1 : Rework Massif */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-destructive/20 to-destructive/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <Card className="relative bg-card/80 backdrop-blur-sm border-2 border-destructive/30 hover:border-destructive/50 transition-all">
                  <CardContent className="pt-8 pb-8 space-y-4">
                    <div className="text-center space-y-2">
                      <div className="text-6xl md:text-7xl font-bold bg-gradient-to-br from-destructive to-destructive/70 bg-clip-text text-transparent">
                        30-50%
                      </div>
                      <h3 className="text-xl font-bold">Rework Massif</h3>
                    </div>
                    <p className="text-sm text-muted-foreground text-center leading-relaxed">
                      Les outils fragmentés (Codebeamer, Jira, Doors, Polarion) créent des incohérences 
                      entre exigences SYS, SW et HW, générant <strong className="text-destructive">30-50% de rework</strong>.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Carte 2 : Risque Non-Conformité */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-destructive/20 to-destructive/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <Card className="relative bg-card/80 backdrop-blur-sm border-2 border-destructive/30 hover:border-destructive/50 transition-all">
                  <CardContent className="pt-8 pb-8 space-y-4">
                    <div className="text-center space-y-2">
                      <div className="text-6xl md:text-7xl font-bold bg-gradient-to-br from-destructive to-destructive/70 bg-clip-text text-transparent">
                        5-10M€
                      </div>
                      <h3 className="text-xl font-bold">Risque Non-Conformité</h3>
                    </div>
                    <p className="text-sm text-muted-foreground text-center leading-relaxed">
                      Traçabilité manuelle des normes (15+ normes, 5 régions) avec risque de non-conformité 
                      coûtant <strong className="text-destructive">5-10 millions d'euros</strong> par marché.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Carte 3 : Perte Productivité */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-destructive/20 to-destructive/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <Card className="relative bg-card/80 backdrop-blur-sm border-2 border-destructive/30 hover:border-destructive/50 transition-all">
                  <CardContent className="pt-8 pb-8 space-y-4">
                    <div className="text-center space-y-2">
                      <div className="text-6xl md:text-7xl font-bold bg-gradient-to-br from-destructive to-destructive/70 bg-clip-text text-transparent">
                        200h
                      </div>
                      <h3 className="text-xl font-bold">Perte Productivité</h3>
                    </div>
                    <p className="text-sm text-muted-foreground text-center leading-relaxed">
                      Chaque ingénieur perd <strong className="text-destructive">200 heures/an</strong> à synchroniser manuellement les exigences 
                      entre outils, ralentissant le time-to-market.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 : SOLUTION */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container">
          <div className="mx-auto max-w-5xl space-y-12">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Lightbulb className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Notre Solution</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Une plateforme SST (Single Source of Truth) centralisée avec PLM Windchill, CDC Kafka 
                et IA générative/agentique pour orchestrer automatiquement les exigences SYS/SW/HW 
                selon la méthodologie Fit-Form-Function. L'architecture intègre les <strong>boucles de validation MiL/SiL/HiL</strong> 
                (Model/Software/Hardware-in-the-Loop), la <strong>gestion de configuration SUP.9/SUP.8/SUP.10</strong> 
                (Defect/Config/CR Management) et le <strong>management projet MAN.3</strong> pour orchestrer le développement sur 18 mois.
              </p>
            </div>

            {/* Diagramme Tool Process */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-center mb-6">Processus SST en Action</h3>
              <ImageZoom
                src="/tool_process_complete_loop.png"
                alt="Boucle complète SST : Modification requirement → Analyse impact → Normes → Synchronisation SYS/HW/SW"
                className="w-full rounded-xl border-2 border-primary/20"
              />
              <p className="text-sm text-center text-muted-foreground mt-4">
                <strong>Boucle complète</strong> : Sarah modifie REQ-BAT-001 (capacité 4850→5000 mAh) → Analyse d'impact automatique (FIT/FORM/FUNCTION) → Identification normes (ISO 26262, GB/T, UNECE) → Synchronisation CDC Kafka → Propagation vers outils métiers avec boucles parallèles <strong>MiL (Model-in-Loop)</strong>, <strong>SiL (Software-in-Loop)</strong>, <strong>HiL (Hardware-in-Loop)</strong>. 
                Le SST analyse automatiquement l'impact sur les 3 dimensions F³, identifie les normes impactées (ISO 26262, GB/T 31467, UNECE R100) 
                et synchronise en &lt;5 sec vers les 6 outils métiers (Codebeamer, Jira, GitLab, TestRail, Vector CANoe, ANSYS).
              </p>
            </div>

            {/* Diagramme Modification en Cascade */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-center mb-6">Modification en Cascade avec Dépendances</h3>
              <ImageZoom
                src="/modification_cascade_dependencies.png"
                alt="Modification REQ-BAT-001 en cascade : SYS → SW → HW avec dépendances temporelles et boucles MiL/SiL/HiL"
                className="w-full rounded-xl border-2 border-accent/20"
              />
              <p className="text-sm text-center text-muted-foreground mt-4">
                <strong>Exemple concret de dépendances</strong> : La modification REQ-BAT-001 (capacité 4850→5000 mAh) déclenche une cascade SYS → SW → HW. 
                <strong>Points critiques</strong> : SW.5 (Integration Test) est <strong>bloqué</strong> tant que HW.4 (Unit Verification) n'est pas validé. 
                De même, HW.5 attend SW.5, et SYS.4 attend SW.6 + HW.6. Tous les défauts remontent via <strong>SUP.9 (Defect Mgt)</strong> → 
                <strong>SUP.8 (Config Mgt)</strong> → <strong>SUP.10 (CR Mgt)</strong> qui propage les Change Requests vers les 3 couches. 
                <strong>MAN.3 (Project Management)</strong> orchestre l'ensemble sur 18 mois avec jalons M6/M12/M18.
              </p>
            </div>

            {/* Comparaison Architectures PLM vs ALM */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-center mb-6">Comparaison Architectures</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="bg-primary/5 border-2 border-primary/30 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-center mb-2 text-primary">Scénario 1 : Architecture Centralisée</h4>
                    <p className="text-xs text-center text-muted-foreground mb-4">
                      <strong className="text-primary">1 système</strong> PLM unique + CDC Kafka | Latence <strong className="text-primary">&lt;5 sec</strong> | Traçabilité <strong className="text-primary">100%</strong>
                    </p>
                  </div>
                  <ImageZoom
                    src="/architecture_plm_centralisee_simple.png"
                    alt="Architecture PLM Centralisée Simplifiée"
                    className="w-full rounded-xl border-2 border-primary/20"
                  />
                </div>
                <div className="space-y-4">
                  <div className="bg-accent/5 border-2 border-accent/30 rounded-lg p-4">
                    <h4 className="text-lg font-semibold text-center mb-2 text-accent">Scénario 2 : Architecture Hybride</h4>
                    <p className="text-xs text-center text-muted-foreground mb-4">
                      <strong className="text-accent">Cloud + Edge + Blockchain</strong> | Latence Edge <strong className="text-accent">&lt;1 sec</strong> | Traçabilité <strong className="text-accent">100% immutable</strong>
                    </p>
                  </div>
                  <ImageZoom
                    src="/alm_hybrid_architecture_complete.png"
                    alt="Architecture Hybride Cloud-Edge-Blockchain"
                    className="w-full rounded-xl border-2 border-accent/20"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Architecture Centralisée</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong>PLM unique Windchill</strong> avec 12 000+ requirements, 8 500+ pièces, 25 000+ tests. 
                    <strong>CDC Debezium + Kafka</strong> synchronise en temps réel (&lt;5 sec) vers Codebeamer, 
                    Jira, GitLab, TestRail, Vector CANoe. <strong>Traçabilité bidirectionnelle 100%</strong> automatique 
                    entre requirements, design, BOM, tests et normes.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">IA Générative & Agentique</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong>4 cas génératifs</strong> : décomposition requirements (-70% effort), génération tests 
                    (-60% effort), documentation normes (-80% effort), analyse conformité (-75% effort). 
                    <strong>3 cas agentiques</strong> : surveillance réglementaire 24/7, analyse d'impact automatique 
                    (&lt;5 sec), optimisation architecture multi-critères.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-8">
              <div className="flex items-start gap-4">
                <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">Méthodologie Fit-Form-Function (F³)</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Chaque pièce (ex: cellule batterie 21700) est analysée selon 3 dimensions : <strong>FIT</strong> (interfaces 
                    mécaniques/électriques/thermiques), <strong>FORM</strong> (matériaux, géométrie, procédés fabrication), 
                    <strong>FUNCTION</strong> (exigences, performances, normes ISO 26262/GB/T/UNECE). Toute modification 
                    déclenche une analyse d'impact tri-dimensionnelle automatique en &lt;5 secondes avec détection des normes 
                    impactées, tests à refaire, coût et délai.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 : POURQUOI C'EST MIEUX */}
      <section className="py-20 bg-gradient-to-b from-accent/5 to-background">
        <div className="container">
          <div className="mx-auto max-w-5xl space-y-12">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                <CheckCircle2 className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Pourquoi C'est Mieux</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Comparaison objective entre les deux scénarios viables (Centralisé vs Hybride Cloud-Edge-Blockchain) 
                sur 9 critères techniques et économiques.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-2 border-accent/20">
                <CardContent className="pt-6 space-y-3">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">20x</div>
                    <h3 className="font-semibold mb-2">Plus Rapide</h3>
                    <p className="text-sm text-muted-foreground">
                      Latence synchronisation <strong>3-5 sec</strong> (centralisé cloud) vs <strong>&lt;1 sec</strong> (hybride edge). 
                      Analyse d'impact <strong>&lt;5 sec</strong> (centralisé) vs <strong>&lt;2 sec</strong> (hybride edge).
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/20">
                <CardContent className="pt-6 space-y-3">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">100%</div>
                    <h3 className="font-semibold mb-2">Traçabilité</h3>
                    <p className="text-sm text-muted-foreground">
                      Traçabilité <strong>100% automatique</strong> bidirectionnelle (centralisé) vs <strong>100% immutable</strong> 
                      blockchain (hybride). Deux approches complémentaires pour zéro risque.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/20">
                <CardContent className="pt-6 space-y-3">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">2x</div>
                    <h3 className="font-semibold mb-2">HROI Supérieur</h3>
                    <p className="text-sm text-muted-foreground">
                      HROI <strong>4-8x</strong> sur 5 ans (centralisé) vs <strong>4-5x</strong> (hybride). 
                      Break-even <strong>18 mois</strong> (centralisé) vs <strong>20 mois</strong> (hybride).
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/20">
                <CardContent className="pt-6 space-y-3">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">99,9%</div>
                    <h3 className="font-semibold mb-2">Disponibilité</h3>
                    <p className="text-sm text-muted-foreground">
                      SLA <strong>99,9%</strong> uptime (centralisé) vs <strong>99,99%</strong> (hybride edge). 
                      Hybride : résilience edge + blockchain, pas de single point of failure.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/20">
                <CardContent className="pt-6 space-y-3">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">1</div>
                    <h3 className="font-semibold mb-2">Système Unique</h3>
                    <p className="text-sm text-muted-foreground">
                      <strong>1 PLM centralisé</strong> vs <strong>PLM distribué + Edge + Blockchain</strong> (hybride). 
                      Centralisé : simplicité. Hybride : souveraineté données + résilience.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/20">
                <CardContent className="pt-6 space-y-3">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">10K</div>
                    <h3 className="font-semibold mb-2">Événements/sec</h3>
                    <p className="text-sm text-muted-foreground">
                      Capacité <strong>10 000 events/sec</strong> (centralisé Kafka) vs <strong>15 000 events/sec</strong> (hybride distribué). 
                      Hybride : scalabilité edge + cloud combinée.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 : IMPACT BUSINESS */}
      <section className="py-20 bg-gradient-to-b from-primary/5 via-accent/5 to-background">
        <div className="container">
          <div className="mx-auto max-w-5xl space-y-12">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Impact Business</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Des bénéfices mesurables et immédiats dès la première année avec un HROI de 4-8x sur 5 ans.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Métrique 1 : Réduction Rework */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <Card className="relative bg-card/80 backdrop-blur-sm border-2 hover:border-primary/50 transition-all">
                  <CardContent className="pt-8 pb-8 text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-2">
                      <Zap className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <AnimatedCounter 
                        end={85} 
                        suffix="%" 
                        duration={2500}
                        className="text-5xl md:text-6xl font-bold text-primary"
                      />
                      <p className="text-sm text-muted-foreground mt-2">de réduction</p>
                    </div>
                    <h3 className="text-lg font-semibold">Rework Éliminé</h3>
                    <p className="text-sm text-muted-foreground">
                      Réduction du rework de 30-50% à 5-10% grâce à la traçabilité automatique 
                      et l'analyse d'impact en temps réel.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Métrique 2 : HROI */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <Card className="relative bg-card/80 backdrop-blur-sm border-2 hover:border-accent/50 transition-all">
                  <CardContent className="pt-8 pb-8 text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-2">
                      <DollarSign className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <AnimatedCounter 
                        end={5.32} 
                        suffix="x" 
                        duration={2500}
                        decimals={2}
                        className="text-5xl md:text-6xl font-bold text-accent"
                      />
                      <p className="text-sm text-muted-foreground mt-2">scénario médian</p>
                    </div>
                    <h3 className="text-lg font-semibold">HROI sur 5 Ans</h3>
                    <p className="text-sm text-muted-foreground">
                      Hypothèse de retour sur investissement entre 2,27x (pessimiste) et 12,16x (optimiste) 
                      avec break-even à 3 ans.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Métrique 3 : Gain Productivité */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <Card className="relative bg-card/80 backdrop-blur-sm border-2 hover:border-primary/50 transition-all">
                  <CardContent className="pt-8 pb-8 text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-2">
                      <TrendingUp className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <AnimatedCounter 
                        end={200} 
                        suffix="h" 
                        duration={2500}
                        className="text-5xl md:text-6xl font-bold text-primary"
                      />
                      <p className="text-sm text-muted-foreground mt-2">par ingénieur/an</p>
                    </div>
                    <h3 className="text-lg font-semibold">Gain Productivité</h3>
                    <p className="text-sm text-muted-foreground">
                      200 heures/an récupérées par ingénieur grâce à l'automatisation IA et la 
                      synchronisation temps réel.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Chiffres Clés Supplémentaires */}
            <div className="grid md:grid-cols-2 gap-6 mt-12">
              <Card className="border-2 border-primary/20">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Conformité Garantie</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong>Risque de non-conformité réduit de 5-10 M€ à &lt;500 K€</strong> grâce à la traçabilité 
                    automatique des 15+ normes (ISO 26262, UNECE R155/R156, GB/T, FMVSS, SAE J3061) sur 5 marchés. 
                    Surveillance réglementaire 24/7 par agents IA avec alertes proactives.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/20">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Target className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold">Time-to-Market Accéléré</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong>Délai de développement réduit de 24 mois à 18 mois</strong> (-25%) grâce à l'automatisation 
                    IA (décomposition requirements -70%, génération tests -60%, documentation -80%) et la synchronisation 
                    temps réel (&lt;5 sec). Livraison 6 mois plus tôt = avantage concurrentiel majeur.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Call to Action Final */}
            <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-2 border-primary/20 rounded-xl p-8 text-center space-y-6 mt-12">
              <h3 className="text-2xl md:text-3xl font-bold">Prêt à Transformer Votre Processus ?</h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Découvrez en détail nos deux scénarios d'architecture (Centralisé vs Hybride Cloud-Edge-Blockchain) avec diagrammes 
                Fit-Form-Function, analyse SWOT, modèle HROI et cas d'usage IA.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/scenarios">
                  <Button size="lg" className="gap-2 group">
                    Explorer les Scénarios
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/ai-use-cases">
                  <Button size="lg" variant="outline" className="gap-2">
                    Cas d'Usage IA
                  </Button>
                </Link>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6 pt-6 border-t border-primary/20">
                <a href="/Guide_Architecture_ALM_PLM_Complete.pdf" download className="text-sm text-primary hover:underline flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Guide Architecture ALM-PLM Complet (4.6 MB)
                </a>
                <a href="/Guide_Explicatif_Scenarios_FLT.pdf" download className="text-sm text-primary hover:underline flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Guide Explicatif Scénarios F/L/T (1.7 MB)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
