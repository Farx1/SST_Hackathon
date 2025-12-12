import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, CheckCircle2, Download, Globe, Shield } from "lucide-react";

export default function Compliance() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <Badge variant="outline" className="mb-4">
            <Globe className="w-4 h-4 mr-2" />
            Conformité Internationale
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            Normes Automobiles Multi-Pays
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            L'industrie automobile est régie par des normes différentes selon les régions. Cette fragmentation réglementaire impose aux constructeurs de gérer des requirements multiples et parfois contradictoires.
          </p>
        </div>

        {/* Download Button */}
        <div className="flex justify-center">
          <Button asChild size="lg" className="gap-2">
            <a href="/international_standards_by_region.md" download>
              <Download className="w-5 h-5" />
              Télécharger l'Analyse Complète des Normes
            </a>
          </Button>
        </div>

        {/* Impact Multi-Pays */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-yellow-500" />
              Impact Conformité Multi-Pays
            </CardTitle>
            <CardDescription>
              Coûts et défis de la fragmentation réglementaire
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Coûts Directs</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-semibold">500K-2M€</span>
                    <span>Certification par marché</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-semibold">+15-25%</span>
                    <span>Augmentation coûts développement (variantes techniques)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-semibold">6-18 mois</span>
                    <span>Délais homologation par région</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-semibold">50-500M€</span>
                    <span>Coût rappel en cas de non-conformité</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Exemple Concret : Connecteurs de Recharge</h3>
                <div className="space-y-2 text-sm">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <p className="font-semibold">Europe : CCS Combo 2 (Type 2)</p>
                    <p className="text-muted-foreground">150kW @ 400A/375V</p>
                  </div>
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <p className="font-semibold">Chine : GB/T 20234 (incompatible)</p>
                    <p className="text-muted-foreground">120kW @ 250A/480V</p>
                  </div>
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <p className="font-semibold">USA : CCS Combo 1 (Type 1)</p>
                    <p className="text-muted-foreground">150kW @ 400A/375V</p>
                  </div>
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <p className="font-semibold">Japon : CHAdeMO</p>
                    <p className="text-muted-foreground">62.5kW @ 125A/500V</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground italic">
                  → 4 variantes de requirements hardware pour un même véhicule électrique
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Normes par Région */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-center">Normes par Région</h2>
          
          <Tabs defaultValue="europe" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
              <TabsTrigger value="europe">Europe</TabsTrigger>
              <TabsTrigger value="china">Chine</TabsTrigger>
              <TabsTrigger value="usa">USA</TabsTrigger>
              <TabsTrigger value="japan">Japon</TabsTrigger>
            </TabsList>

            <TabsContent value="europe" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-500" />
                    Europe & International
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold text-lg">ISO 26262 (Functional Safety)</h4>
                      <p className="text-sm text-muted-foreground mb-2">Norme internationale, obligatoire en Europe</p>
                      <ul className="space-y-1 text-sm">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Traçabilité bidirectionnelle end-to-end obligatoire
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          ASIL A-D (4 niveaux de criticité)
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          HARA (Hazard Analysis and Risk Assessment)
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Documentation V&V exhaustive
                        </li>
                      </ul>
                      <p className="text-sm text-primary mt-2 font-semibold">
                        → Favorise fortement architecture centralisée pour faciliter traçabilité
                      </p>
                    </div>

                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold text-lg">UNECE R155 (Cybersecurity)</h4>
                      <p className="text-sm text-muted-foreground mb-2">Obligatoire en Europe depuis juillet 2024</p>
                      <ul className="space-y-1 text-sm">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          CSMS (Cybersecurity Management System) certifié obligatoire
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Gestion des risques cybersécurité tout au long du cycle de vie
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Audit par tiers autorisé
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Traçabilité des mesures de sécurité
                        </li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold text-lg">UNECE R156 (Software Updates)</h4>
                      <p className="text-sm text-muted-foreground mb-2">Obligatoire en Europe depuis juillet 2024</p>
                      <ul className="space-y-1 text-sm">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          SUMS (Software Update Management System) certifié
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Traçabilité des versions logicielles
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Gestion des rollbacks
                        </li>
                      </ul>
                      <p className="text-sm text-primary mt-2 font-semibold">
                        → Nécessite architecture OTA-ready avec traçabilité versions
                      </p>
                    </div>

                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold text-lg">ASPICE (Automotive SPICE)</h4>
                      <p className="text-sm text-muted-foreground mb-2">Standard de facto, exigé par tous les OEMs européens</p>
                      <ul className="space-y-1 text-sm">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          6 niveaux de maturité
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Modèle en V obligatoire
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Traçabilité requirements ↔ implémentation
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Change impact analysis
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="china" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-red-500" />
                    Chine (GB/T Standards)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="border-l-4 border-red-500 pl-4">
                      <h4 className="font-semibold text-lg">GB/T 40857-2021 (Vehicle Gateway Cybersecurity)</h4>
                      <p className="text-sm text-muted-foreground">Exigences cybersécurité pour gateway véhicule (hardware, communication, firmware, data)</p>
                    </div>

                    <div className="border-l-4 border-red-500 pl-4">
                      <h4 className="font-semibold text-lg">GB/T 41578-2022 (EV Charging Cybersecurity)</h4>
                      <p className="text-sm text-muted-foreground">Exigences cybersécurité pour systèmes de recharge véhicules électriques</p>
                    </div>

                    <div className="border-l-4 border-red-500 pl-4">
                      <h4 className="font-semibold text-lg">GB/T 20234 (EV Charging Standards)</h4>
                      <p className="text-sm text-muted-foreground">Normes de recharge AC et DC pour véhicules électriques</p>
                      <p className="text-sm text-red-500 mt-2 font-semibold">
                        ⚠️ Protocoles incompatibles avec CCS Combo européen
                      </p>
                    </div>

                    <div className="border-l-4 border-red-500 pl-4">
                      <h4 className="font-semibold text-lg">Certification CCC (China Compulsory Certificate)</h4>
                      <p className="text-sm text-muted-foreground">Obligatoire pour tous véhicules et composants vendus en Chine</p>
                    </div>

                    <div className="bg-red-500/10 p-4 rounded-lg mt-4">
                      <h4 className="font-semibold mb-2">Particularités Chinoises</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Standards souvent incompatibles avec normes européennes/américaines</li>
                        <li>• Forte emphase sur véhicules électriques et autonomes</li>
                        <li>• Exigences de localisation des données (data sovereignty)</li>
                        <li>• Nécessite variantes de requirements spécifiques Chine</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="usa" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    États-Unis (FMVSS)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-600 pl-4">
                      <h4 className="font-semibold text-lg">FMVSS (Federal Motor Vehicle Safety Standards)</h4>
                      <p className="text-sm text-muted-foreground mb-2">Réglementations fédérales US obligatoires - NHTSA</p>
                      <p className="text-sm mb-2">Structure : 49 CFR Part 571, 3 catégories :</p>
                      <ul className="space-y-1 text-sm">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" />
                          <strong>Crash avoidance</strong> (évitement collision)
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" />
                          <strong>Crashworthiness</strong> (résistance crash)
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" />
                          <strong>Post-crash survivability</strong> (survie post-crash)
                        </li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-blue-600 pl-4">
                      <h4 className="font-semibold text-lg">Cybersécurité US</h4>
                      <p className="text-sm text-yellow-600 mb-2">⚠️ Pas encore de réglementation fédérale obligatoire (contrairement Europe)</p>
                      <ul className="space-y-1 text-sm">
                        <li>• NHTSA publie des guidelines volontaires (Best Practices)</li>
                        <li>• Approche multi-couches recommandée</li>
                        <li>• Focus sur protection systèmes de sécurité</li>
                      </ul>
                    </div>

                    <div className="bg-blue-600/10 p-4 rounded-lg mt-4">
                      <h4 className="font-semibold mb-2">Particularités US</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Approche <strong>performance-based</strong> vs prescriptive européenne</li>
                        <li>• Auto-certification vs homologation</li>
                        <li>• Responsabilité fabricant plus importante</li>
                        <li>• Litiges et class actions fréquents</li>
                        <li>• Moins d'exigences de traçabilité formelle (mais prudence juridique)</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="japan" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-red-600" />
                    Japon (J3061 & JIS)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="border-l-4 border-red-600 pl-4">
                      <h4 className="font-semibold text-lg">J3061 (Cybersecurity Guidebook)</h4>
                      <p className="text-sm text-muted-foreground mb-2">Guide SAE adopté au Japon</p>
                      <ul className="space-y-1 text-sm">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-red-600" />
                          Analyse des menaces et risques
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-red-600" />
                          Sécurité par conception (security by design)
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-red-600" />
                          Validation et vérification sécurité
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-red-600" />
                          Gestion des incidents
                        </li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-red-600 pl-4">
                      <h4 className="font-semibold text-lg">JIS Standards (Japanese Industrial Standards)</h4>
                      <p className="text-sm text-muted-foreground">Normes industrielles japonaises - Qualité, sécurité, interopérabilité</p>
                    </div>

                    <div className="bg-red-600/10 p-4 rounded-lg mt-4">
                      <h4 className="font-semibold mb-2">Particularités Japonaises</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Forte influence de <strong>Toyota Production System (TPS)</strong> et Lean</li>
                        <li>• Emphase sur qualité totale et amélioration continue (Kaizen)</li>
                        <li>• Standards souvent alignés sur ISO mais avec spécificités locales</li>
                        <li>• Approche consensuelle (nemawashi)</li>
                        <li>• CHAdeMO : Standard recharge japonais (62.5kW)</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Avantages Architecture Centralisée */}
        <Card className="border-green-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-green-500" />
              Avantages Architecture Centralisée pour Multi-Pays
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">1. Gestion Variantes Simplifiée</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Référentiel unique avec attributs "Market" (EU, CN, US, JP)</li>
                    <li>• Filtrage automatique des requirements par marché cible</li>
                    <li>• Détection conflits inter-marchés facilitée</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">2. Traçabilité Multi-Normes</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Liens multiples : Un requirement → plusieurs normes</li>
                    <li>• Démonstration conformité simplifiée lors audits</li>
                    <li>• Génération automatique matrices conformité par marché</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">3. Change Impact Analysis Global</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Modification requirement → impact immédiat sur tous marchés</li>
                    <li>• Alerte automatique si changement impacte conformité marché</li>
                    <li>• Réduction risque non-conformité involontaire</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">4. Réduction Coûts</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Réutilisation maximale : Requirements communs identifiés</li>
                    <li>• Variantes minimales (seulement différences réglementaires)</li>
                    <li>• Audits parallèles facilités (une seule source à auditer)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-500/10 rounded-lg">
              <h4 className="font-semibold mb-2 text-green-600">HROI Conformité Multi-Pays</h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-semibold">Réduction coûts conformité</p>
                  <p className="text-2xl font-bold text-green-600">25-35%</p>
                  <p className="text-muted-foreground">Économie 2-5M€ par modèle</p>
                </div>
                <div>
                  <p className="font-semibold">Accélération time-to-market</p>
                  <p className="text-2xl font-bold text-green-600">30-40%</p>
                  <p className="text-muted-foreground">Gain 3-6 mois</p>
                </div>
                <div>
                  <p className="font-semibold">Réduction risque rappels</p>
                  <p className="text-2xl font-bold text-green-600">60-70%</p>
                  <p className="text-muted-foreground">Économie potentielle &gt;50M€</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center space-y-4 p-8 bg-primary/5 rounded-lg">
          <h3 className="text-2xl font-bold">Besoin d'Analyses Plus Détaillées ?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Téléchargez le document complet sur les normes internationales avec analyses d'impact détaillées, exemples concrets et recommandations stratégiques.
          </p>
          <Button asChild size="lg" className="gap-2">
            <a href="/international_standards_by_region.md" download>
              <Download className="w-5 h-5" />
              Télécharger le Document Complet
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
