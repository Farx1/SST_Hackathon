import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Target, Briefcase, TrendingUp, Download } from "lucide-react";

export default function BusinessModel() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-7xl">
        <div className="mb-12 text-center space-y-4">
          <Badge variant="outline" className="px-4 py-2">
            Stratégie & Pitch Exécutif
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            Business Model Canvas & Pitch CxO
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Modèle économique complet et argumentaire stratégique pour convaincre 
            la direction d'investir dans le scénario optimal
          </p>
          <div className="flex justify-center mt-6">
            <a 
              href="/Business_Model_Canvas_Pitch_CxO.pdf" 
              download="Business_Model_Canvas_Pitch_CxO.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              <Download className="w-5 h-5" />
              Télécharger Business Model & Pitch Complet
            </a>
          </div>
        </div>

        <Tabs defaultValue="canvas" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="canvas">Business Model Canvas</TabsTrigger>
            <TabsTrigger value="pitch">Pitch CxO</TabsTrigger>
          </TabsList>

          {/* Business Model Canvas */}
          <TabsContent value="canvas" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Business Model Canvas</CardTitle>
                <CardDescription>
                  Scénario recommandé : Architecture Centralisée avec IA Générative et Agentique
                </CardDescription>
              </CardHeader>
              <CardContent>
                <img 
                  src="/diagrams/business_model_canvas.png" 
                  alt="Business Model Canvas" 
                  className="w-full rounded-lg border"
                />
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Partenaires Clés</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Dassault Systèmes (3DExperience)</li>
                    <li>• PTC (Codebeamer)</li>
                    <li>• Cloud Providers (AWS/Azure)</li>
                    <li>• OpenAI / Anthropic (IA)</li>
                    <li>• Tier 1 Suppliers</li>
                    <li>• Organismes de Certification</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-accent/5 border-accent/20">
                <CardHeader>
                  <CardTitle className="text-lg">Activités Clés</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Implémentation PLM centralisé</li>
                    <li>• Développement adaptateurs</li>
                    <li>• Fine-tuning modèles IA</li>
                    <li>• Déploiement agents IA</li>
                    <li>• Gouvernance et formation</li>
                    <li>• Amélioration continue</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Ressources Clés</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Infrastructure Cloud scalable</li>
                    <li>• Licences PLM (200-300)</li>
                    <li>• Infrastructure GPU pour IA</li>
                    <li>• Équipe DevOps (3-5 pers.)</li>
                    <li>• Data Scientists (2-3 pers.)</li>
                    <li>• Corpus historique 50k+ req</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-card/50">
                <CardHeader>
                  <CardTitle className="text-lg">Structure de Coûts</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-3">
                  <div>
                    <h4 className="font-semibold mb-2">CAPEX (Investissement Initial)</h4>
                    <div className="space-y-1 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Infrastructure Cloud</span>
                        <span>200k€</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Licences PLM</span>
                        <span>400k€</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Développement Adaptateurs</span>
                        <span>150k€</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Développement IA</span>
                        <span>300k€</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Formation</span>
                        <span>150k€</span>
                      </div>
                      <div className="flex justify-between border-t pt-1 mt-1 font-bold">
                        <span>Total CAPEX</span>
                        <span className="text-primary">1.2M€</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">OPEX (Coûts Annuels)</h4>
                    <div className="space-y-1 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Infrastructure + Licences</span>
                        <span>140k€/an</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Équipe DevOps/Support</span>
                        <span>300k€/an</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Maintenance IA</span>
                        <span>80k€/an</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Formation Continue</span>
                        <span>20k€/an</span>
                      </div>
                      <div className="flex justify-between border-t pt-1 mt-1 font-bold">
                        <span>Total OPEX</span>
                        <span className="text-primary">540k€/an</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50">
                <CardHeader>
                  <CardTitle className="text-lg">Flux de Revenus (Bénéfices)</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-3">
                  <div>
                    <h4 className="font-semibold mb-2">Gains de Productivité</h4>
                    <div className="space-y-1 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Réduction temps décomposition</span>
                        <span>720k€</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Réduction effort de test</span>
                        <span>200k€</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Augmentation réutilisation</span>
                        <span>375k€</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Réduction Défauts et Risques</h4>
                    <div className="space-y-1 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Réduction défauts tardifs</span>
                        <span>2.5M€</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Réduction retards projet</span>
                        <span>300k€</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Optimisation Opérationnelle</h4>
                    <div className="space-y-1 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Réduction réconciliation</span>
                        <span>100k€</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Simplification audits</span>
                        <span>50k€</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between border-t pt-2 mt-2 font-bold text-base">
                    <span>Total Bénéfices Annuels</span>
                    <span className="text-accent">8.2M€/an</span>
                  </div>
                  <p className="text-xs text-muted-foreground italic">
                    (Pour 2 projets/an × 4.1M€/projet)
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Pitch CxO */}
          <TabsContent value="pitch" className="space-y-6">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Target className="w-6 h-6 text-primary" />
                  <Badge>Slide 1</Badge>
                </div>
                <CardTitle className="text-xl">Le Défi</CardTitle>
                <CardDescription>
                  Développer des Véhicules Connectés en 18 Mois : Un Défi Impossible ?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p className="text-foreground/90">
                  Votre ambition est claire : lancer de nouveaux véhicules connectés à motorisation électrique/hybride 
                  en 18 mois, avec une réutilisation maximale de composants existants. Mais la réalité du terrain est complexe :
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-destructive/10 p-3 rounded-lg">
                    <h4 className="font-semibold mb-1">Silos de données</h4>
                    <p className="text-muted-foreground">
                      Équipes SYS, SW, HW travaillent dans des outils séparés, créant des incohérences coûteuses
                    </p>
                  </div>
                  <div className="bg-destructive/10 p-3 rounded-lg">
                    <h4 className="font-semibold mb-1">Traçabilité fragmentée</h4>
                    <p className="text-muted-foreground">
                      Impossible de répondre rapidement aux audits ISO 26262 et UNECE R155
                    </p>
                  </div>
                  <div className="bg-destructive/10 p-3 rounded-lg">
                    <h4 className="font-semibold mb-1">Retards récurrents</h4>
                    <p className="text-muted-foreground">
                      30-40% des projets automotive dépassent leurs délais initiaux
                    </p>
                  </div>
                  <div className="bg-destructive/10 p-3 rounded-lg">
                    <h4 className="font-semibold mb-1">Défauts tardifs</h4>
                    <p className="text-muted-foreground">
                      60% des défauts découverts en validation/production, coûtant 10-100x plus cher
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Briefcase className="w-6 h-6 text-accent" />
                  <Badge variant="secondary">Slide 2</Badge>
                </div>
                <CardTitle className="text-xl">La Solution</CardTitle>
                <CardDescription>
                  Single Source of Truth + IA : La Combinaison Gagnante
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p className="text-foreground/90">
                  Nous recommandons une <strong className="text-accent">architecture centralisée avec référentiel PLM unique</strong> 
                  (3DExperience ou Codebeamer), augmentée par l'<strong className="text-accent">intelligence artificielle 
                  générative et agentique</strong>.
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <h4 className="font-semibold mb-1">Référentiel Central</h4>
                    <p className="text-muted-foreground">
                      Une seule version de vérité pour toutes les exigences SYS, SW, HW
                    </p>
                  </div>
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <h4 className="font-semibold mb-1">Synchronisation Temps Réel</h4>
                    <p className="text-muted-foreground">
                      Change Data Capture (CDC) pour propagation instantanée des modifications
                    </p>
                  </div>
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <h4 className="font-semibold mb-1">IA Générative</h4>
                    <p className="text-muted-foreground">
                      Génération automatique d'exigences dérivées, détection d'incohérences, suggestion de composants
                    </p>
                  </div>
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <h4 className="font-semibold mb-1">IA Agentique</h4>
                    <p className="text-muted-foreground">
                      Agents spécialisés par discipline orchestrant la synchronisation et résolvant les conflits
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  <Badge>Slide 3</Badge>
                </div>
                <CardTitle className="text-xl">Les Bénéfices</CardTitle>
                <CardDescription>
                  Des Résultats Mesurables dès la Première Année
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-primary">Impact Time-to-Market</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Réduction 10-15% du délai (18 → 15-16 mois)</li>
                      <li>• Synchronisation temps-réel vs cycles hebdomadaires</li>
                      <li>• Détection précoce de 50-60% des défauts</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-primary">Impact Coûts</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Réduction 15-20% des coûts de développement</li>
                      <li>• Économie 2.5M€ par projet (défauts évités)</li>
                      <li>• Optimisation 15-20% allocation ressources</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-primary">Impact Qualité</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Réduction 30-40% taux défauts échappés</li>
                      <li>• Conformité réglementaire garantie</li>
                      <li>• Audits simplifiés (minutes vs semaines)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardHeader>
                <CardTitle className="text-xl">Le HROI</CardTitle>
                <CardDescription>
                  Un Investissement Rentable en Moins de 15 Mois
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="text-xs text-muted-foreground mb-1">Investissement Initial</div>
                    <div className="text-3xl font-bold text-foreground">1.2M€</div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Infrastructure, PLM, IA, formation
                    </p>
                  </div>
                  <div className="bg-accent/10 p-4 rounded-lg">
                    <div className="text-xs text-muted-foreground mb-1">Bénéfices Annuels</div>
                    <div className="text-3xl font-bold text-accent">8.2M€</div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Pour 2 projets/an × 4.1M€
                    </p>
                  </div>
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <div className="text-xs text-muted-foreground mb-1">HROI sur 5 Ans</div>
                    <div className="text-3xl font-bold text-primary">+38.75M€</div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Break-even en 12-15 mois
                    </p>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-4 rounded-lg">
                  <p className="text-center font-semibold">
                    <span className="text-primary">Ratio HROI : 32x sur 5 ans</span> (38.75M€ / 1.2M€)
                  </p>
                  <p className="text-center text-xs text-muted-foreground mt-2">
                    Ne rien faire coûte 41M€ en opportunités manquées sur 5 ans
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-2">
              <CardHeader>
                <CardTitle className="text-xl">L'Appel à l'Action</CardTitle>
                <CardDescription>
                  Investissez Aujourd'hui pour Dominer Demain
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">Le Contexte Compétitif</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• <strong>Tesla</strong> utilise déjà l'IA (réduction 30% temps de design)</li>
                    <li>• <strong>Volvo</strong> a adopté 3DExperience pour véhicules électriques</li>
                    <li>• <strong>BMW</strong> investit 500M€ dans l'IA générative automotive</li>
                    <li>• <strong>Vos concurrents n'attendent pas</strong> : chaque mois de retard creuse l'écart</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">La Demande</h4>
                  <div className="bg-card/50 p-3 rounded-lg space-y-2">
                    <p>Nous sollicitons votre approbation pour :</p>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>1. <strong>Budget de 1.2M€</strong> pour l'implémentation complète (CAPEX)</li>
                      <li>2. <strong>Lancement immédiat de la Phase 1</strong> (pilote sur 4 mois)</li>
                      <li>3. <strong>Engagement de la Direction</strong> : sponsorship exécutif, communication, ressources</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-primary/10 p-4 rounded-lg text-center">
                  <p className="font-semibold text-lg">
                    Transformons ensemble l'ambition en réalité.
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Avec votre soutien, nous livrerons des véhicules connectés de classe mondiale 
                    en 15-16 mois, avec une qualité supérieure et des coûts maîtrisés.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
