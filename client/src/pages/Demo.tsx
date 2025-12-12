import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { AlertTriangle, ArrowRight, CheckCircle2, Play, RefreshCw, Settings, Sparkles, Zap } from "lucide-react";
import { useState } from "react";

export default function Demo() {
  // Demo state
  const [activeStep, setActiveStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [detectedIssues, setDetectedIssues] = useState<string[]>([]);
  const [syncStatus, setSyncStatus] = useState<"idle" | "syncing" | "complete">("idle");

  // Customizable parameters
  const [responseTime, setResponseTime] = useState(0.2);
  const [asilLevel, setAsilLevel] = useState("ASIL-D");
  const [issueCount, setIssueCount] = useState(2);
  const [impactedDisciplines, setImpactedDisciplines] = useState<string[]>(["SW", "HW", "TEST"]);
  const [syncTime, setSyncTime] = useState(0.8);

  const getSteps = () => [
    {
      id: 0,
      title: "Modification Requirement SYS",
      description: "Un ingénieur système modifie un requirement de sécurité",
      requirement: "REQ-SYS-001 : Le système de freinage d'urgence doit s'activer en <0.3s",
      change: `Temps de réponse modifié : 0.3s → ${responseTime}s (nouvelle norme ISO 26262 ${asilLevel})`
    },
    {
      id: 1,
      title: "Détection Automatique",
      description: "Le système centralisé détecte la modification",
      action: "Analyse d'impact lancée automatiquement"
    },
    {
      id: 2,
      title: "IA Générative : Analyse Impact",
      description: "L'IA analyse les dépendances et génère les impacts",
      impacts: [
        impactedDisciplines.includes("SW") && `REQ-SW-042 : Algorithme AEB doit être optimisé pour ${responseTime}s`,
        impactedDisciplines.includes("HW") && `REQ-HW-018 : Capteur radar doit supporter latence <${(responseTime * 0.75).toFixed(2)}s`,
        impactedDisciplines.includes("TEST") && `REQ-TEST-089 : ${Math.ceil(responseTime * 15)} nouveaux cas de test requis`
      ].filter(Boolean) as string[]
    },
    {
      id: 3,
      title: "IA Agentique : Détection Incohérences",
      description: "Agents IA vérifient la cohérence multi-disciplines",
      issues: generateIssues()
    },
    {
      id: 4,
      title: "Synchronisation Multi-Disciplines",
      description: "Mise à jour automatique dans tous les référentiels",
      updates: [
        "✅ PLM (Siemens Teamcenter) : REQ-SYS-001 mis à jour",
        impactedDisciplines.includes("SW") && "✅ ALM (Codebeamer) : REQ-SW-042 créé",
        impactedDisciplines.includes("TEST") && "✅ ALM (Codebeamer) : REQ-TEST-089 créé",
        impactedDisciplines.includes("HW") && "✅ PDM (Windchill) : REQ-HW-018 marqué pour révision",
        `✅ Notifications envoyées aux équipes ${impactedDisciplines.join(", ")}`
      ].filter(Boolean) as string[]
    },
    {
      id: 5,
      title: "Traçabilité Bidirectionnelle",
      description: "Liens automatiques créés pour audit ISO 26262",
      traceability: "REQ-SYS-001 ↔ REQ-SW-042 ↔ CODE-AEB-v2.3 ↔ TEST-089 ↔ VALIDATION-REPORT-2025-Q1"
    }
  ];

  function generateIssues(): string[] {
    const allIssues = [
      `⚠️ INCOHÉRENCE : REQ-HW-018 spécifie latence <${(responseTime * 1.5).toFixed(2)}s (insuffisant pour ${responseTime}s)`,
      "⚠️ CONFLIT : REQ-SW-042 utilise librairie incompatible temps-réel",
      "⚠️ DÉPENDANCE : REQ-SYS-003 (airbag) doit être synchronisé",
      "✅ OK : REQ-TEST-089 cohérent avec nouvelle exigence",
      "✅ OK : Architecture système compatible",
      "✅ OK : Budget mémoire suffisant"
    ];

    const issues = [];
    const warningCount = Math.min(issueCount, 3);
    const okCount = Math.min(3, 6 - warningCount);

    for (let i = 0; i < warningCount; i++) {
      issues.push(allIssues[i]);
    }
    for (let i = 0; i < okCount; i++) {
      issues.push(allIssues[3 + i]);
    }

    return issues;
  }

  const steps = getSteps();

  const runDemo = () => {
    setIsRunning(true);
    setSyncStatus("idle");
    setDetectedIssues([]);
    setActiveStep(0);

    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < steps.length - 1) {
          if (prev === 1) setSyncStatus("syncing");
          if (prev === 3) {
            setDetectedIssues(steps[3].issues || []);
          }
          if (prev === 4) setSyncStatus("complete");
          return prev + 1;
        } else {
          setIsRunning(false);
          clearInterval(interval);
          return prev;
        }
      });
    }, 2000);
  };

  const resetDemo = () => {
    setActiveStep(0);
    setIsRunning(false);
    setDetectedIssues([]);
    setSyncStatus("idle");
  };

  const toggleDiscipline = (discipline: string) => {
    setImpactedDisciplines(prev =>
      prev.includes(discipline)
        ? prev.filter(d => d !== discipline)
        : [...prev, discipline]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <Badge variant="outline" className="mb-4">
            <Play className="w-4 h-4 mr-2" />
            Démo Interactive Personnalisable
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            Prototype Cliquable de la Solution
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Visualisez en temps réel comment l'architecture centralisée + IA orchestre la synchronisation des requirements SYS, SW et HW. Personnalisez les paramètres pour tester différents scénarios.
          </p>
        </div>

        {/* Configuration Panel */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-6 h-6" />
              Paramètres Personnalisables
            </CardTitle>
            <CardDescription>
              Modifiez les paramètres ci-dessous pour tester différents scénarios
            </CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="responseTime">Temps de Réponse (secondes)</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    id="responseTime"
                    min={0.1}
                    max={1.0}
                    step={0.05}
                    value={[responseTime]}
                    onValueChange={(value) => setResponseTime(value[0])}
                    className="flex-1"
                  />
                  <Input
                    type="number"
                    value={responseTime}
                    onChange={(e) => setResponseTime(parseFloat(e.target.value))}
                    step={0.05}
                    min={0.1}
                    max={1.0}
                    className="w-20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="asilLevel">Niveau ASIL (ISO 26262)</Label>
                <Select value={asilLevel} onValueChange={setAsilLevel}>
                  <SelectTrigger id="asilLevel">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ASIL-A">ASIL-A (Faible criticité)</SelectItem>
                    <SelectItem value="ASIL-B">ASIL-B (Criticité modérée)</SelectItem>
                    <SelectItem value="ASIL-C">ASIL-C (Criticité élevée)</SelectItem>
                    <SelectItem value="ASIL-D">ASIL-D (Criticité maximale)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="syncTime">Temps de Synchronisation (secondes)</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    id="syncTime"
                    min={0.5}
                    max={5.0}
                    step={0.1}
                    value={[syncTime]}
                    onValueChange={(value) => setSyncTime(value[0])}
                    className="flex-1"
                  />
                  <Input
                    type="number"
                    value={syncTime}
                    onChange={(e) => setSyncTime(parseFloat(e.target.value))}
                    step={0.1}
                    min={0.5}
                    max={5.0}
                    className="w-20"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="issueCount">Nombre d'Incohérences Détectées</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    id="issueCount"
                    min={0}
                    max={3}
                    step={1}
                    value={[issueCount]}
                    onValueChange={(value) => setIssueCount(value[0])}
                    className="flex-1"
                  />
                  <span className="w-20 text-center font-semibold">{issueCount}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Disciplines Impactées</Label>
                <div className="flex flex-wrap gap-2">
                  {["SW", "HW", "TEST", "MECA"].map((discipline) => (
                    <Button
                      key={discipline}
                      variant={impactedDisciplines.includes(discipline) ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleDiscipline(discipline)}
                    >
                      {discipline}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-accent/10 rounded-lg space-y-1">
                <p className="text-sm font-semibold">Scénario Actuel</p>
                <p className="text-xs text-muted-foreground">
                  Modification requirement {responseTime}s ({asilLevel}) → {impactedDisciplines.length} disciplines impactées → {issueCount} incohérences → sync en {syncTime}s
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Demo Controls */}
        <div className="flex justify-center gap-4">
          <Button 
            size="lg" 
            onClick={runDemo} 
            disabled={isRunning}
            className="gap-2"
          >
            <Play className="w-5 h-5" />
            {isRunning ? "Démo en cours..." : "Lancer la Démo"}
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={resetDemo}
            className="gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            Réinitialiser
          </Button>
        </div>

        {/* Demo Visualization */}
        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="relative">
            <div className="flex justify-between items-center mb-2">
              {steps.map((step, index) => (
                <div key={step.id} className="flex flex-col items-center flex-1">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      index <= activeStep 
                        ? "bg-primary text-primary-foreground scale-110" 
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {index < activeStep ? <CheckCircle2 className="w-6 h-6" /> : index + 1}
                  </div>
                  <p className="text-xs mt-2 text-center max-w-[100px] hidden md:block">
                    {step.title}
                  </p>
                </div>
              ))}
            </div>
            <div className="absolute top-5 left-0 right-0 h-1 bg-muted -z-10">
              <div 
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
              />
            </div>
          </div>

          {/* Current Step Details */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                {steps[activeStep].title}
              </CardTitle>
              <CardDescription>{steps[activeStep].description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeStep === 0 && (
                <div className="space-y-3">
                  <div className="p-4 bg-accent/10 rounded-lg">
                    <p className="font-semibold mb-2">Requirement Initial</p>
                    <p className="text-sm text-muted-foreground">{steps[0].requirement}</p>
                  </div>
                  <div className="p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
                    <p className="font-semibold mb-2 text-primary">Modification Appliquée</p>
                    <p className="text-sm">{steps[0].change}</p>
                  </div>
                </div>
              )}

              {activeStep === 1 && (
                <div className="flex items-center justify-center p-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                      <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-lg">{steps[1].action}</p>
                      <p className="text-sm text-muted-foreground">Analyse en cours...</p>
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 2 && steps[2].impacts && (
                <div className="space-y-3">
                  <p className="font-semibold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    Impacts Détectés par IA Générative
                  </p>
                  {steps[2].impacts.map((impact, idx) => (
                    <div key={idx} className="p-3 bg-purple-500/10 rounded-lg flex items-start gap-2">
                      <ArrowRight className="w-5 h-5 text-purple-500 mt-0.5" />
                      <span className="text-sm">{impact}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeStep === 3 && steps[3].issues && (
                <div className="space-y-3">
                  <p className="font-semibold flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-500" />
                    Vérification Cohérence par IA Agentique
                  </p>
                  {steps[3].issues.map((issue, idx) => (
                    <div 
                      key={idx} 
                      className={`p-3 rounded-lg flex items-start gap-2 ${
                        issue.includes("✅") 
                          ? "bg-green-500/10 border-l-4 border-green-500" 
                          : "bg-yellow-500/10 border-l-4 border-yellow-500"
                      }`}
                    >
                      {issue.includes("✅") ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5" />
                      )}
                      <span className="text-sm">{issue}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeStep === 4 && steps[4].updates && (
                <div className="space-y-3">
                  <p className="font-semibold flex items-center gap-2">
                    <RefreshCw className="w-5 h-5 text-blue-500" />
                    Synchronisation Multi-Outils
                  </p>
                  {steps[4].updates.map((update, idx) => (
                    <div key={idx} className="p-3 bg-blue-500/10 rounded-lg flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                      <span className="text-sm">{update}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeStep === 5 && (
                <div className="space-y-4">
                  <p className="font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    Traçabilité Complète Établie
                  </p>
                  <div className="p-4 bg-green-500/10 rounded-lg border-2 border-green-500/20">
                    <p className="text-sm font-mono text-center">
                      {steps[5].traceability}
                    </p>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 bg-accent/10 rounded-lg text-center">
                      <p className="text-3xl font-bold text-green-500">{syncTime}s</p>
                      <p className="text-sm text-muted-foreground">Temps total synchronisation</p>
                    </div>
                    <div className="p-4 bg-accent/10 rounded-lg text-center">
                      <p className="text-3xl font-bold text-green-500">{issueCount}</p>
                      <p className="text-sm text-muted-foreground">Incohérences détectées</p>
                    </div>
                    <div className="p-4 bg-accent/10 rounded-lg text-center">
                      <p className="text-3xl font-bold text-green-500">100%</p>
                      <p className="text-sm text-muted-foreground">Traçabilité garantie</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Comparison Tabs */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-center">Comparaison Approches</h2>
          
          <Tabs defaultValue="centralized" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="centralized">Architecture Centralisée + IA</TabsTrigger>
              <TabsTrigger value="federated">Architecture Hybride (Cloud-Edge-Blockchain)</TabsTrigger>
            </TabsList>

            <TabsContent value="centralized" className="space-y-4">
              <Card className="border-green-500/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="w-6 h-6" />
                    Scénario 1 : Centralisé + IA (Recommandé)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Workflow</h4>
                      <ol className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-primary">1.</span>
                          <span>Modification dans PLM centralisé</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-primary">2.</span>
                          <span>Détection automatique (event-driven)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-primary">3.</span>
                          <span>IA générative analyse impacts</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-primary">4.</span>
                          <span>IA agentique vérifie cohérence</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-primary">5.</span>
                          <span>Synchronisation automatique multi-outils</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-primary">6.</span>
                          <span>Traçabilité bidirectionnelle créée</span>
                        </li>
                      </ol>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Métriques</h4>
                      <div className="space-y-3">
                        <div className="p-3 bg-green-500/10 rounded-lg">
                          <p className="font-semibold text-green-600">Temps synchronisation</p>
                          <p className="text-2xl font-bold">{syncTime}s</p>
                          <p className="text-sm text-muted-foreground">Temps réel (paramétrable)</p>
                        </div>
                        <div className="p-3 bg-green-500/10 rounded-lg">
                          <p className="font-semibold text-green-600">Taux détection incohérences</p>
                          <p className="text-2xl font-bold">95-98%</p>
                          <p className="text-sm text-muted-foreground">IA agentique</p>
                        </div>
                        <div className="p-3 bg-green-500/10 rounded-lg">
                          <p className="font-semibold text-green-600">Effort manuel</p>
                          <p className="text-2xl font-bold">-70%</p>
                          <p className="text-sm text-muted-foreground">Automatisation IA</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="federated" className="space-y-4">
              <Card className="border-orange-500/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-600">
                    <AlertTriangle className="w-6 h-6" />
                    Scénario 2 : Hybride (Cloud-Edge-Blockchain)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Workflow</h4>
                      <ol className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-orange-600">1.</span>
                          <span>Modification dans PLM SYS</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-orange-600">2.</span>
                          <span>Email manuel aux équipes SW/HW</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-orange-600">3.</span>
                          <span>Analyse manuelle impacts (plusieurs jours)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-orange-600">4.</span>
                          <span>Réunions coordination (overhead 15-20%)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-orange-600">5.</span>
                          <span>Mise à jour manuelle ALM/PDM séparés</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-orange-600">6.</span>
                          <span>Vérification cohérence manuelle (risque erreurs)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-orange-600">7.</span>
                          <span>Traçabilité créée manuellement (semaines)</span>
                        </li>
                      </ol>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Métriques</h4>
                      <div className="space-y-3">
                        <div className="p-3 bg-orange-500/10 rounded-lg">
                          <p className="font-semibold text-orange-600">Temps synchronisation</p>
                          <p className="text-2xl font-bold">2-4 semaines</p>
                          <p className="text-sm text-muted-foreground">Processus manuel</p>
                        </div>
                        <div className="p-3 bg-orange-500/10 rounded-lg">
                          <p className="font-semibold text-orange-600">Taux détection incohérences</p>
                          <p className="text-2xl font-bold">60-70%</p>
                          <p className="text-sm text-muted-foreground">Revue manuelle</p>
                        </div>
                        <div className="p-3 bg-orange-500/10 rounded-lg">
                          <p className="font-semibold text-orange-600">Effort manuel</p>
                          <p className="text-2xl font-bold">Baseline</p>
                          <p className="text-sm text-muted-foreground">100% manuel</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Key Takeaways */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Points Clés de la Démo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-3">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold">Synchronisation Temps Réel</h4>
                <p className="text-sm text-muted-foreground">
                  Architecture centralisée permet propagation instantanée des changements ({syncTime}s vs 2-4 semaines)
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-3">
                  <Sparkles className="w-6 h-6 text-purple-500" />
                </div>
                <h4 className="font-semibold">IA Générative + Agentique</h4>
                <p className="text-sm text-muted-foreground">
                  IA générative analyse impacts, IA agentique détecte {issueCount} incohérences (95-98% vs 60-70% manuel)
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                </div>
                <h4 className="font-semibold">Traçabilité Automatique</h4>
                <p className="text-sm text-muted-foreground">
                  Liens bidirectionnels créés automatiquement pour conformité ISO 26262 (100% vs effort manuel semaines)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center space-y-4 p-8 bg-primary/5 rounded-lg">
          <h3 className="text-2xl font-bold">Prêt à Implémenter Cette Solution ?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez notre analyse complète avec scénarios d'architecture détaillés, HROI chiffré et roadmap d'implémentation.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg">
              <a href="/scenarios">Voir les Scénarios</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/business-model">Business Model & HROI</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
