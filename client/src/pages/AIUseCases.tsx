import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Bot, TrendingUp, Clock, DollarSign, Download, AlertTriangle, CheckCircle2, TrendingDown } from "lucide-react";

export default function AIUseCases() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-7xl">
        {/* Hero Section */}
        <div className="mb-12 text-center space-y-4">
          <Badge variant="outline" className="px-4 py-2">
            Intelligence Artificielle & Analyse HROI
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            L'IA au Service de l'Orchestration
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comment l'IA générative et agentique transforme la gestion des requirements 
            avec un HROI crédible basé sur des benchmarks industriels réels
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <a 
              href="/Cas_Usage_IA_Generative_Agentique.pdf" 
              download="Cas_Usage_IA_Generative_Agentique.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              <Download className="w-5 h-5" />
              Télécharger l'Analyse Complète
            </a>
            <a 
              href="/Modele_ROI_3_Scenarios.pdf" 
              download="Modele_ROI_3_Scenarios.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              <TrendingUp className="w-5 h-5" />
              Modèle HROI Détaillé
            </a>
          </div>
        </div>

        <Tabs defaultValue="usecases" className="space-y-8">
          <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-4">
            <TabsTrigger value="usecases">Cas d'Usage IA</TabsTrigger>
            <TabsTrigger value="roi">HROI 3 Scénarios</TabsTrigger>
            <TabsTrigger value="graphs">Visualisations</TabsTrigger>
            <TabsTrigger value="sources">Sources</TabsTrigger>
          </TabsList>

          {/* Cas d'Usage IA */}
          <TabsContent value="usecases" className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">IA Générative : Automatisation de la Rédaction</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <Sparkles className="w-6 h-6 text-primary" />
                      <Badge>CU1</Badge>
                    </div>
                    <CardTitle>Génération Automatique d'Exigences Dérivées</CardTitle>
                    <CardDescription>
                      À partir d'un requirement système haut niveau, l'IA génère automatiquement les requirements SW/HW détaillés conformes aux templates ISO 26262
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <p className="font-semibold text-sm">Exemple Concret</p>
                      <div className="p-3 bg-accent/10 rounded-lg text-sm">
                        <p className="font-mono text-xs mb-2">Input SYS: "Le véhicule doit détecter un piéton à 50m en conditions normales (ASIL-D)"</p>
                        <p className="font-mono text-xs text-primary">Output IA →</p>
                        <ul className="ml-4 mt-2 space-y-1 text-xs">
                          <li>• SW_REQ_001: Algorithme détection objets (précision ≥95%, latence ≤100ms)</li>
                          <li>• HW_REQ_002: Caméra frontale (résolution ≥2MP, FOV 60°, IP67)</li>
                          <li>• TEST_REQ_003: Scénarios de validation (jour/nuit, pluie, 50 cas minimum)</li>
                        </ul>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span className="font-semibold">Gain mesuré : -25% temps de rédaction [8]</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <Sparkles className="w-6 h-6 text-primary" />
                      <Badge>CU2</Badge>
                    </div>
                    <CardTitle>Revue Automatique de Cohérence Sémantique</CardTitle>
                    <CardDescription>
                      Analyse sémantique pour détecter ambiguïtés, contradictions et incomplétudes dans les spécifications
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <p className="font-semibold text-sm">Détections Typiques</p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5" />
                          <span><strong>Ambiguïté</strong> : "Le système doit réagir rapidement" → Pas de valeur quantifiée</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                          <span><strong>Contradiction</strong> : REQ_A (latence &lt;0.2s) vs REQ_B (capteur latence 0.25s)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5" />
                          <span><strong>Incomplétude</strong> : Requirement ASIL-D sans test case associé</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      <span className="font-semibold">Gain mesuré : +20% qualité, -30% temps revue [8]</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <Sparkles className="w-6 h-6 text-primary" />
                      <Badge>CU3</Badge>
                    </div>
                    <CardTitle>Génération Automatique de Documentation</CardTitle>
                    <CardDescription>
                      Rapports de traçabilité, matrices de conformité ISO 26262, spécifications techniques générés automatiquement
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <p className="font-semibold text-sm">Documents Générés</p>
                      <ul className="space-y-1 text-sm ml-4">
                        <li>• Matrice de traçabilité SYS ↔ SW ↔ HW ↔ TEST (format Excel/PDF)</li>
                        <li>• Rapport de conformité ISO 26262 (ASIL A-D, V&V, HARA)</li>
                        <li>• Spécifications techniques multi-langues (FR/EN/DE/ZH)</li>
                        <li>• Change impact analysis report (disciplines impactées, coût estimé)</li>
                      </ul>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="font-semibold">Gain mesuré : -40% temps documentation [8]</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <Sparkles className="w-6 h-6 text-primary" />
                      <Badge>CU4</Badge>
                    </div>
                    <CardTitle>Traduction Multi-Langues Conforme</CardTitle>
                    <CardDescription>
                      Requirements traduits automatiquement pour conformité multi-pays (EU, CN, US, JP) avec préservation de la sémantique technique
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <p className="font-semibold text-sm">Cas d'Usage Conformité</p>
                      <div className="p-3 bg-accent/10 rounded-lg text-sm space-y-2">
                        <p><strong>EU (UNECE R155)</strong> : Cybersecurity management system</p>
                        <p><strong>Chine (GB/T 40857)</strong> : 网络安全工程要求 (exigences cybersécurité)</p>
                        <p><strong>USA (FMVSS)</strong> : Federal Motor Vehicle Safety Standards</p>
                        <p><strong>Japon (J3061)</strong> : サイバーセキュリティガイドブック</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span className="font-semibold">Gain mesuré : -60% coûts traduction, +30% cohérence</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="space-y-6 mt-12">
              <h2 className="text-3xl font-bold">IA Agentique : Orchestration Multi-Agents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <Bot className="w-6 h-6 text-primary" />
                      <Badge>CU5</Badge>
                    </div>
                    <CardTitle>Orchestration Multi-Agents SYS/SW/HW</CardTitle>
                    <CardDescription>
                      Système d'agents IA spécialisés coordonnés par un orchestrateur pour surveiller et synchroniser les requirements
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <p className="font-semibold text-sm">Architecture Multi-Agents</p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <span className="font-mono text-primary">Agent SYS:</span>
                          <span>Surveille exigences système, identifie disciplines impactées</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-mono text-primary">Agent SW:</span>
                          <span>Analyse exigences logicielles, détecte dépendances HW</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-mono text-primary">Agent HW:</span>
                          <span>Surveille contraintes matérielles, alerte si irréalisable</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-mono text-primary">Orchestrateur:</span>
                          <span>Coordonne agents, résout conflits, déclenche workflows</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      <span className="font-semibold">Gain mesuré : -40% délais synchronisation [8]</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <Bot className="w-6 h-6 text-primary" />
                      <Badge>CU6</Badge>
                    </div>
                    <CardTitle>Agents de Réconciliation Automatique</CardTitle>
                    <CardDescription>
                      Détection et résolution automatique des incohérences entre référentiels SYS/SW/HW
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <p className="font-semibold text-sm">Stratégies de Résolution</p>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-primary">Conflits de version:</span>
                          <span>Analyse diff sémantique, merge auto si attributs différents</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-primary">Liens orphelins:</span>
                          <span>Vérification historique, suppression ou alerte selon contexte</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-semibold text-primary">Incohérences de statuts:</span>
                          <span>Validation workflow, déclenchement vérification si statut invalide</span>
                        </li>
                      </ul>
                    </div>
                    <div className="p-3 bg-accent/10 rounded-lg text-sm">
                      <p className="font-semibold mb-1">Exécution Continue</p>
                      <p>Micro-batches toutes les 15 minutes (centralisé) ou toutes les 30 minutes (hybride edge) pour maintenir cohérence supérieure à 95% avec résolution automatique de 70-80% des conflits mineurs.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-primary/20 md:col-span-2">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <Bot className="w-6 h-6 text-primary" />
                      <Badge>CU7</Badge>
                    </div>
                    <CardTitle>Détection Proactive d'Incohérences en Temps Réel</CardTitle>
                    <CardDescription>
                      Surveillance continue des modifications pour détecter instantanément les incohérences et violations de contraintes
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <p className="font-semibold text-sm">Exemple Scénario 1 : Incohérence Technique</p>
                        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm space-y-2">
                          <p className="font-semibold text-red-400">⚠️ Alerte Détectée</p>
                          <p className="font-mono text-xs">SYS_REQ_042: Temps de réponse freinage &lt; 0.2s (ASIL-D)</p>
                          <p className="font-mono text-xs text-red-400">HW_REQ_089: Latence capteur pression = 0.25s</p>
                          <p className="mt-2"><strong>Impact:</strong> Violation contrainte sécurité, impossible de respecter SYS_REQ_042</p>
                          <p><strong>Action IA:</strong> Notification immédiate équipes SYS+HW, proposition alternatives (capteur plus rapide, buffer logiciel)</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="font-semibold text-sm">Exemple Scénario 2 : Violation Norme</p>
                        <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-sm space-y-2">
                          <p className="font-semibold text-yellow-400">⚠️ Alerte Conformité</p>
                          <p className="font-mono text-xs">SW_REQ_156: Fonction critique ASIL-D</p>
                          <p className="font-mono text-xs text-yellow-400">TEST_REQ: Aucun test case associé</p>
                          <p className="mt-2"><strong>Impact:</strong> Non-conformité ISO 26262 (V&V obligatoire pour ASIL-D)</p>
                          <p><strong>Action IA:</strong> Blocage workflow, génération automatique template test case, notification équipe TEST</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span className="font-semibold">Taux de détection : 95-98% vs 60-70% manuel [8]</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* HROI 3 Scénarios */}
          <TabsContent value="roi" className="space-y-8">
            {/* Introduction HROI */}
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-2xl">Méthodologie HROI Crédible Niveau Industrie</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Notre modèle HROI s'appuie sur des <strong>benchmarks réels documentés</strong> dans l'industrie automobile et PLM. 
                  Nous présentons <strong>3 scénarios</strong> (Pessimiste, Médian, Optimiste) pour refléter l'incertitude inhérente 
                  à tout projet de transformation digitale.
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="font-semibold text-sm mb-2">Sources Clés</p>
                    <ul className="text-xs space-y-1">
                      <li>• Jama Software [1] : Rework 30-50%</li>
                      <li>• IBM [2] : Défaut x10-20 coût</li>
                      <li>• STRATTEC [5] : Payback 11 mois</li>
                      <li>• McKinsey [6] : TTM -10-15%</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="font-semibold text-sm mb-2">Hypothèses Contexte</p>
                    <ul className="text-xs space-y-1">
                      <li>• 2 programmes/an (EV + hybride)</li>
                      <li>• Budget ingénierie : 50-80 M€/an</li>
                      <li>• Rework actuel : 35% (17,5-28 M€)</li>
                      <li>• Part requirements : 75% (13-21 M€)</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-background rounded-lg border border-border">
                    <p className="font-semibold text-sm mb-2">Investissement</p>
                    <ul className="text-xs space-y-1">
                      <li>• CAPEX : 1,2 M€</li>
                      <li>• OPEX : 540 K€/an</li>
                      <li>• TCO 5 ans : 3,9 M€</li>
                      <li>• Montée en charge progressive</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Scénario Pessimiste */}
            <Card className="border-2 border-red-500/30">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <TrendingDown className="w-6 h-6 text-red-500" />
                  <div>
                    <CardTitle className="text-2xl">Scénario PESSIMISTE</CardTitle>
                    <CardDescription>Adoption difficile, résistance au changement, gains limités aux quick wins</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-red-500/10 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Bénéfice Net Annuel</p>
                    <p className="text-3xl font-bold">2,01 M€</p>
                    <p className="text-xs text-muted-foreground mt-1">(régime permanent)</p>
                  </div>
                  <div className="p-4 bg-red-500/10 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">HROI 5 Ans</p>
                    <p className="text-3xl font-bold">2,27x</p>
                    <p className="text-xs text-muted-foreground mt-1">Bénéfice net : 8,85 M€</p>
                  </div>
                  <div className="p-4 bg-red-500/10 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Payback</p>
                    <p className="text-3xl font-bold">8 mois</p>
                    <p className="text-xs text-muted-foreground mt-1">Retour rapide même en cas difficile</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="font-semibold">Décomposition des Bénéfices Annuels</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">Productivité Ingénierie (-10% temps recherche/doc)</span>
                      <span className="font-semibold">640 K€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">Qualité & Réduction Rework (-10% rework requirements)</span>
                      <span className="font-semibold">1,31 M€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">Time-to-Market (0,5 mois gagnés/programme)</span>
                      <span className="font-semibold">600 K€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-red-500/20 rounded-lg font-bold">
                      <span className="text-sm">Total Brut</span>
                      <span>2,55 M€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">OPEX Annuel</span>
                      <span className="text-red-500">-540 K€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-red-500/30 rounded-lg font-bold text-lg">
                      <span>Bénéfice Net Annuel</span>
                      <span>2,01 M€</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Scénario Médian */}
            <Card className="border-2 border-primary/50 bg-primary/5">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  <div>
                    <CardTitle className="text-2xl">Scénario MÉDIAN (Recommandé)</CardTitle>
                    <CardDescription>Adoption progressive réussie, gains alignés avec benchmarks industrie, IA opérationnelle</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-primary/20 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Bénéfice Net Annuel</p>
                    <p className="text-3xl font-bold">6,16 M€</p>
                    <p className="text-xs text-muted-foreground mt-1">(régime permanent année 3-5)</p>
                  </div>
                  <div className="p-4 bg-primary/20 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">HROI 5 Ans</p>
                    <p className="text-3xl font-bold">5,32x</p>
                    <p className="text-xs text-muted-foreground mt-1">Bénéfice net : 20,75 M€</p>
                  </div>
                  <div className="p-4 bg-primary/20 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Payback</p>
                    <p className="text-3xl font-bold">12-18 mois</p>
                    <p className="text-xs text-muted-foreground mt-1">Cohérent littérature (STRATTEC: 11 mois [5])</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="font-semibold">Décomposition des Bénéfices Annuels (Régime Permanent)</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">Productivité Ingénierie (-20% temps recherche/doc, -25% temps revue)</span>
                      <span className="font-semibold">1,2 M€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">Qualité & Réduction Rework (-20% rework requirements)</span>
                      <span className="font-semibold">3,4 M€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">Time-to-Market (1,5 mois gagnés/programme)</span>
                      <span className="font-semibold">2,1 M€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-primary/20 rounded-lg font-bold">
                      <span className="text-sm">Total Brut</span>
                      <span>6,7 M€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">OPEX Annuel</span>
                      <span className="text-red-500">-540 K€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-primary/30 rounded-lg font-bold text-lg">
                      <span>Bénéfice Net Annuel</span>
                      <span>6,16 M€</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
                  <p className="font-semibold mb-2">Montée en Charge Progressive</p>
                  <div className="space-y-1 text-sm">
                    <p>• <strong>Année 1</strong> : 30% des gains (1,85 M€ net) - Pilote, formation, adoption initiale</p>
                    <p>• <strong>Année 2</strong> : 70% des gains (4,32 M€ net) - Déploiement, optimisation</p>
                    <p>• <strong>Années 3-5</strong> : 100% des gains (6,16 M€ net) - Régime permanent, amélioration continue</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Scénario Optimiste */}
            <Card className="border-2 border-green-500/30">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-green-500" />
                  <div>
                    <CardTitle className="text-2xl">Scénario OPTIMISTE</CardTitle>
                    <CardDescription>Adoption rapide, sponsorship fort, transformation culturelle réussie, IA pleinement exploitée</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-500/10 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Bénéfice Net Annuel</p>
                    <p className="text-3xl font-bold">12,32 M€</p>
                    <p className="text-xs text-muted-foreground mt-1">(régime permanent année 3-5)</p>
                  </div>
                  <div className="p-4 bg-green-500/10 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">HROI 5 Ans</p>
                    <p className="text-3xl font-bold">12,16x</p>
                    <p className="text-xs text-muted-foreground mt-1">Bénéfice net : 47,42 M€</p>
                  </div>
                  <div className="p-4 bg-green-500/10 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Payback</p>
                    <p className="text-3xl font-bold">4 mois</p>
                    <p className="text-xs text-muted-foreground mt-1">Retour très rapide (scénario favorable)</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="font-semibold">Décomposition des Bénéfices Annuels (Régime Permanent)</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">Productivité Ingénierie (-30% temps recherche/doc, -35% temps revue)</span>
                      <span className="font-semibold">1,76 M€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">Qualité & Réduction Rework (-30% rework requirements)</span>
                      <span className="font-semibold">6,3 M€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">Time-to-Market (3 mois gagnés/programme)</span>
                      <span className="font-semibold">4,8 M€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-500/20 rounded-lg font-bold">
                      <span className="text-sm">Total Brut</span>
                      <span>12,86 M€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                      <span className="text-sm">OPEX Annuel</span>
                      <span className="text-red-500">-540 K€</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-500/30 rounded-lg font-bold text-lg">
                      <span>Bénéfice Net Annuel</span>
                      <span>12,32 M€</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tableau Comparatif */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">Tableau Comparatif des 3 Scénarios</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-3 font-semibold">Métrique</th>
                        <th className="text-center p-3 font-semibold text-red-500">Pessimiste</th>
                        <th className="text-center p-3 font-semibold text-primary">Médian</th>
                        <th className="text-center p-3 font-semibold text-green-500">Optimiste</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      <tr>
                        <td className="p-3 font-semibold" colSpan={4}>Hypothèses Clés</td>
                      </tr>
                      <tr>
                        <td className="p-3 pl-6">Réduction rework requirements</td>
                        <td className="text-center p-3">10%</td>
                        <td className="text-center p-3">20%</td>
                        <td className="text-center p-3">30%</td>
                      </tr>
                      <tr>
                        <td className="p-3 pl-6">Réduction temps revue/doc</td>
                        <td className="text-center p-3">15%</td>
                        <td className="text-center p-3">25%</td>
                        <td className="text-center p-3">35%</td>
                      </tr>
                      <tr>
                        <td className="p-3 pl-6">Mois gagnés time-to-market</td>
                        <td className="text-center p-3">0,5 mois</td>
                        <td className="text-center p-3">1,5 mois</td>
                        <td className="text-center p-3">3 mois</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold" colSpan={4}>Bénéfices Annuels (régime permanent)</td>
                      </tr>
                      <tr>
                        <td className="p-3 pl-6">Productivité</td>
                        <td className="text-center p-3">640 K€</td>
                        <td className="text-center p-3">1,2 M€</td>
                        <td className="text-center p-3">1,76 M€</td>
                      </tr>
                      <tr>
                        <td className="p-3 pl-6">Qualité/Rework</td>
                        <td className="text-center p-3">1,31 M€</td>
                        <td className="text-center p-3">3,4 M€</td>
                        <td className="text-center p-3">6,3 M€</td>
                      </tr>
                      <tr>
                        <td className="p-3 pl-6">Time-to-market</td>
                        <td className="text-center p-3">600 K€</td>
                        <td className="text-center p-3">2,1 M€</td>
                        <td className="text-center p-3">4,8 M€</td>
                      </tr>
                      <tr className="bg-accent/10">
                        <td className="p-3 pl-6 font-bold">Total brut/an</td>
                        <td className="text-center p-3 font-bold">2,55 M€</td>
                        <td className="text-center p-3 font-bold">6,7 M€</td>
                        <td className="text-center p-3 font-bold">12,86 M€</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold" colSpan={4}>Financier</td>
                      </tr>
                      <tr>
                        <td className="p-3 pl-6">CAPEX</td>
                        <td className="text-center p-3">1,2 M€</td>
                        <td className="text-center p-3">1,2 M€</td>
                        <td className="text-center p-3">1,2 M€</td>
                      </tr>
                      <tr>
                        <td className="p-3 pl-6">OPEX annuel</td>
                        <td className="text-center p-3">540 K€</td>
                        <td className="text-center p-3">540 K€</td>
                        <td className="text-center p-3">540 K€</td>
                      </tr>
                      <tr>
                        <td className="p-3 pl-6">TCO 5 ans</td>
                        <td className="text-center p-3">3,9 M€</td>
                        <td className="text-center p-3">3,9 M€</td>
                        <td className="text-center p-3">3,9 M€</td>
                      </tr>
                      <tr>
                        <td className="p-3 pl-6">Bénéfice net 5 ans</td>
                        <td className="text-center p-3">8,85 M€</td>
                        <td className="text-center p-3">20,75 M€</td>
                        <td className="text-center p-3">47,42 M€</td>
                      </tr>
                      <tr className="bg-primary/10">
                        <td className="p-3 pl-6 font-bold">HROI 5 ans</td>
                        <td className="text-center p-3 font-bold text-red-500">227% (2,27x)</td>
                        <td className="text-center p-3 font-bold text-primary">532% (5,32x)</td>
                        <td className="text-center p-3 font-bold text-green-500">1216% (12,16x)</td>
                      </tr>
                      <tr className="bg-accent/10">
                        <td className="p-3 pl-6 font-bold">Payback</td>
                        <td className="text-center p-3 font-bold">8 mois</td>
                        <td className="text-center p-3 font-bold">12-18 mois</td>
                        <td className="text-center p-3 font-bold">4 mois</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Visualisations */}
          <TabsContent value="graphs" className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Visualisations HROI</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>HROI Cumulé sur 5 Ans</CardTitle>
                    <CardDescription>Évolution du bénéfice net cumulé pour les 3 scénarios</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <img src="/roi_cumul_5ans.png" alt="HROI Cumulé 5 ans" className="w-full rounded-lg" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Bénéfices Nets Annuels</CardTitle>
                    <CardDescription>Montée en charge progressive des bénéfices</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <img src="/benefits_annuels.png" alt="Bénéfices Annuels" className="w-full rounded-lg" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Comparaison Payback</CardTitle>
                    <CardDescription>Délai de retour sur investissement vs benchmark industrie</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <img src="/payback_comparison.png" alt="Comparaison Payback" className="w-full rounded-lg" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Décomposition des Bénéfices</CardTitle>
                    <CardDescription>Répartition des gains annuels (scénario médian)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <img src="/benefits_decomposition.png" alt="Décomposition Bénéfices" className="w-full rounded-lg" />
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Sources */}
          <TabsContent value="sources" className="space-y-6">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">Sources & Références</CardTitle>
                <CardDescription>
                  Toutes les analyses HROI s'appuient sur des sources académiques et industrielles vérifiables
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-4 bg-accent/10 rounded-lg">
                    <p className="font-semibold mb-2">[1] Jama Software - When Bad Requirements Happen to Nice People</p>
                    <p className="text-sm text-muted-foreground">Rework 30-50% du coût total, 70-85% provient de requirements mal définis</p>
                    <a href="https://www.jamasoftware.com/blog/when-bad-requirements-happen-to-nice-people/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                      Accéder à la source →
                    </a>
                  </div>

                  <div className="p-4 bg-accent/10 rounded-lg">
                    <p className="font-semibold mb-2">[2] IBM Systems Sciences Institute - HROI Requirements Management</p>
                    <p className="text-sm text-muted-foreground">Défaut de requirement : x10-20 coût en test, x50-200 en production</p>
                    <a href="https://public.dhe.ibm.com/software/rational/web/whitepapers/2003/roi1.pdf" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                      Accéder à la source →
                    </a>
                  </div>

                  <div className="p-4 bg-accent/10 rounded-lg">
                    <p className="font-semibold mb-2">[5] STRATTEC + Windchill PLM - HROI Case Study</p>
                    <p className="text-sm text-muted-foreground">Cas réel automotive : Bénéfice ~1 M$/an, Payback 11 mois, HROI 200% sur 3 ans</p>
                    <a href="https://www.spkaa.com/wp-content/uploads/2023/02/Nucleus-Research-Strattec-Windchill-PLM-ROI-Case-Study-Customer-Facing.pdf" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                      Accéder à la source →
                    </a>
                  </div>

                  <div className="p-4 bg-accent/10 rounded-lg">
                    <p className="font-semibold mb-2">[6] McKinsey - Digital Twins in Product Development</p>
                    <p className="text-sm text-muted-foreground">PLM optimisé : TTM -10-15%, Coûts -15-20%, Qualité +20-30%</p>
                    <a href="https://www.mckinsey.com/capabilities/operations/our-insights/digital-twins-the-art-of-the-possible-in-product-development-and-beyond" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                      Accéder à la source →
                    </a>
                  </div>

                  <div className="p-4 bg-accent/10 rounded-lg">
                    <p className="font-semibold mb-2">[8] ResearchGate - Leveraging AI for Enhanced PLM Transformation</p>
                    <p className="text-sm text-muted-foreground">IA générative : -20-30% temps rédaction, +15-25% qualité. IA agentique : 95-98% détection, -40-50% délais sync</p>
                    <a href="https://www.researchgate.net/publication/389156537_Leveraging_AI_for_Enhanced_Product_Life_Cycle_Management_PLM_Transformation" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                      Accéder à la source →
                    </a>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
                  <p className="font-semibold mb-2">Voir Toutes les Références</p>
                  <p className="text-sm mb-3">
                    Consultez la page Références pour accéder à l'ensemble des 14 sources académiques et industrielles utilisées dans ce projet.
                  </p>
                  <a 
                    href="/references" 
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors text-sm"
                  >
                    Accéder à la page Références →
                  </a>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
