import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download } from "lucide-react";

export default function SWOT() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-7xl">
        <div className="mb-12 text-center space-y-4">
          <Badge variant="outline" className="px-4 py-2">
            Analyse Comparative
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            Analyse SWOT des Scénarios
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Évaluation détaillée des forces, faiblesses, opportunités et menaces 
            de chaque architecture au regard du contexte automobile
          </p>
          <div className="flex justify-center mt-6">
            <a 
              href="/Analyse_SWOT_Complete.pdf" 
              download="Analyse_SWOT_Complete.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              <Download className="w-5 h-5" />
              Télécharger l'Analyse SWOT Complète
            </a>
          </div>
        </div>

        {/* Graphique de Comparaison */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Comparaison Globale des Critères</CardTitle>
            <CardDescription>
              Scoring sur 10 pour chaque critère d'évaluation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <img 
              src="/diagrams/swot_comparison.png" 
              alt="Comparaison SWOT" 
              className="w-full rounded-lg"
            />
            <div className="mt-6 grid md:grid-cols-2 gap-4">
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">7.7/10</div>
                    <div className="text-sm text-muted-foreground">Score Architecture Centralisée</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-accent mb-2">7.3/10</div>
                    <div className="text-sm text-muted-foreground">Score Architecture Hybride</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="centralized" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="centralized">Centralisée</TabsTrigger>
            <TabsTrigger value="federated">Hybride</TabsTrigger>
          </TabsList>

          {/* SWOT Centralisé */}
          <TabsContent value="centralized" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Strengths */}
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-xl text-primary">Strengths (Forces)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold mb-1">Cohérence et Intégrité des Données</h4>
                    <p className="text-muted-foreground">
                      Version unique et autoritaire de chaque exigence, éliminant tout risque de divergence. 
                      Essentiel pour ISO 26262 et traçabilité rigoureuse.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Traçabilité Complète et Immédiate</h4>
                    <p className="text-muted-foreground">
                      Matrices de traçabilité end-to-end instantanées, depuis besoins clients jusqu'aux 
                      composants physiques et tests. Crucial pour audits et analyses de risques.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Simplicité de Gouvernance</h4>
                    <p className="text-muted-foreground">
                      Un seul système à administrer : règles unifiées, contrôles d'accès centralisés, 
                      processus standardisés. Coûts de formation réduits.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Optimisation de la Réutilisation</h4>
                    <p className="text-muted-foreground">
                      Recherche facilitée de composants existants, réduction des coûts de 15-30% 
                      selon études industrielles.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Weaknesses */}
              <Card className="bg-destructive/5 border-destructive/20">
                <CardHeader>
                  <CardTitle className="text-xl text-destructive">Weaknesses (Faiblesses)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold mb-1">Point de Défaillance Unique (SPOF)</h4>
                    <p className="text-muted-foreground">
                      Si le référentiel central devient indisponible, toutes disciplines paralysées. 
                      Nécessite infrastructure redondante coûteuse (20-30% du budget).
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Latence de Synchronisation</h4>
                    <p className="text-muted-foreground">
                      Délai incompressible (secondes à minutes) entre modification et propagation. 
                      Risque de conflits si modifications simultanées.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Complexité d'Intégration</h4>
                    <p className="text-muted-foreground">
                      Développement d'adaptateurs spécifiques pour chaque outil (100-500k€ par outil). 
                      Maintenance continue nécessaire.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Résistance Organisationnelle</h4>
                    <p className="text-muted-foreground">
                      Équipes habituées aux silos peuvent percevoir la centralisation comme perte d'autonomie. 
                      Conduite du changement essentielle (10-15% du budget).
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Opportunities */}
              <Card className="bg-accent/5 border-accent/20">
                <CardHeader>
                  <CardTitle className="text-xl text-accent">Opportunities (Opportunités)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold mb-1">Intégration IA Générative</h4>
                    <p className="text-muted-foreground">
                      Corpus riche pour entraîner modèles : génération automatique d'exigences dérivées, 
                      détection incohérences, suggestion composants. Réduction 70% de l'effort manuel.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Analyse Prédictive</h4>
                    <p className="text-muted-foreground">
                      Données historiques pour ML : prédiction retards, identification exigences à risque, 
                      optimisation allocation ressources.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Conformité Simplifiée</h4>
                    <p className="text-muted-foreground">
                      Préparation aux audits ISO 26262, UNECE R155 facilitée. Rapports générés automatiquement, 
                      réduction de semaines à jours.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Évolution vers Digital Twin</h4>
                    <p className="text-muted-foreground">
                      Fondation pour Digital Twin du produit, intégrant exigences, modèles 3D, simulations, 
                      télémétrie. Boucle de feedback continue.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Threats */}
              <Card className="bg-muted/50 border-muted">
                <CardHeader>
                  <CardTitle className="text-xl">Threats (Menaces)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold mb-1">Dépendance Fournisseur (Vendor Lock-in)</h4>
                    <p className="text-muted-foreground">
                      Coûts de licences imprévisibles, migration vers autre plateforme extrêmement coûteuse 
                      (2-5 ans de projet). Nécessite clauses de portabilité.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Évolution Technologique Rapide</h4>
                    <p className="text-muted-foreground">
                      Adaptateurs doivent suivre évolutions des outils d'authoring. Coût récurrent 15-20% 
                      du coût initial par an.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Complexité Croissante du Produit</h4>
                    <p className="text-muted-foreground">
                      Véhicules autonomes : explosion du nombre d'exigences (10k → 100k+), 
                      met à rude épreuve la scalabilité.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Risques de Sécurité</h4>
                    <p className="text-muted-foreground">
                      Cible attractive pour cyberattaques. Investissements cybersécurité nécessaires 
                      (10-15% du budget infrastructure).
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* SWOT Hybride */}
          <TabsContent value="federated" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Strengths */}
              <Card className="bg-accent/5 border-accent/20">
                <CardHeader>
                  <CardTitle className="text-xl text-accent">Strengths (Forces)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold mb-1">Autonomie et Agilité des Disciplines</h4>
                    <p className="text-muted-foreground">
                      Chaque équipe conserve son outil et processus préférés. Équipes SW peuvent rester agiles 
                      (sprints 2 semaines, CI/CD) sans ralentissement.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Résilience et Tolérance aux Pannes</h4>
                    <p className="text-muted-foreground">
                      Pas de SPOF. Si un référentiel tombe, les autres continuent. Dégradation gracieuse 
                      plutôt que paralysie totale.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Scalabilité Indépendante</h4>
                    <p className="text-muted-foreground">
                      Chaque discipline scale selon ses besoins sans impacter les autres. 
                      Optimise les coûts d'infrastructure.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Flexibilité Technologique</h4>
                    <p className="text-muted-foreground">
                      Best-of-breed : CATIA Magic (SysML), Codebeamer (ALM), Altium (HW). 
                      Pas de compromis sur les outils.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Weaknesses */}
              <Card className="bg-destructive/5 border-destructive/20">
                <CardHeader>
                  <CardTitle className="text-xl text-destructive">Weaknesses (Faiblesses)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold mb-1">Cohérence Éventuelle et Latence</h4>
                    <p className="text-muted-foreground">
                      Synchronisation asynchrone implique vues légèrement différentes (secondes à minutes). 
                      Risque de conflits si modifications simultanées.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Complexité de Gouvernance Distribuée</h4>
                    <p className="text-muted-foreground">
                      Difficile d'imposer règles uniformes. Chaque outil a ses workflows et permissions. 
                      Risque de divergence d'interprétation des standards.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Traçabilité Partielle</h4>
                    <p className="text-muted-foreground">
                      Nécessite que tous référentiels soient disponibles. Si un est en maintenance, 
                      traçabilité incomplète. Latence cumulée des requêtes distribuées.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Coût de Maintenance Élevé</h4>
                    <p className="text-muted-foreground">
                      Chaque adaptateur doit être maintenu. Équipe DevOps dédiée nécessaire (3-5 personnes). 
                      Coût annuel 20-30% du coût initial.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Opportunities */}
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-xl text-primary">Opportunities (Opportunités)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold mb-1">IA Agentique pour Orchestration</h4>
                    <p className="text-muted-foreground">
                      Agents IA spécialisés par discipline. Orchestrateur coordonne, détecte conflits, 
                      propose résolutions automatiques. Parallélisation de l'intelligence.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Event Streaming Analytics</h4>
                    <p className="text-muted-foreground">
                      Événements sur ESB = flux riche pour analytics temps-réel. Détection anomalies, 
                      prédiction goulots, recommandations réallocation ressources.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Écosystème de Microservices</h4>
                    <p className="text-muted-foreground">
                      Facilite ajout de nouveaux services sans perturber l'existant. Encourage innovation 
                      et expérimentation.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Collaboration Fournisseurs</h4>
                    <p className="text-muted-foreground">
                      Fournisseurs se connectent via APIs sécurisées. Collaboration transparente réduit 
                      cycles de révision de semaines à jours (20-30% plus rapide).
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Threats */}
              <Card className="bg-muted/50 border-muted">
                <CardHeader>
                  <CardTitle className="text-xl">Threats (Menaces)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold mb-1">Explosion de la Complexité</h4>
                    <p className="text-muted-foreground">
                      Chaque nouvel outil = nouvel adaptateur. Avec 10 outils, 45 intégrations bidirectionnelles. 
                      Bugs difficiles à diagnostiquer.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Incohérences Sémantiques</h4>
                    <p className="text-muted-foreground">
                      "Requirement approved" peut signifier différentes choses selon l'outil. 
                      Malentendus graves, défauts découverts tardivement.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Performance Dégradée</h4>
                    <p className="text-muted-foreground">
                      Requêtes multi-niveaux nécessitent appels en cascade. Latence cumulée (100ms × 5 = 500ms). 
                      Interface utilisateur lente.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Coûts Cachés</h4>
                    <p className="text-muted-foreground">
                      TCO sur 5 ans peut être 30-50% supérieur à centralisé malgré coût initial plus faible. 
                      Maintenance, montée en version, support multi-outils.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Conclusion */}
        <Card className="mt-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-2">
          <CardHeader>
            <CardTitle>Conclusion de l'Analyse SWOT</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-invert max-w-none">
            <p>
              L'architecture <strong className="text-primary">centralisée</strong> obtient un score légèrement supérieur 
              (7.7/10 vs 7.3/10) grâce à sa cohérence absolue, traçabilité immédiate et simplicité de gouvernance, 
              critères essentiels pour le contexte automobile réglementé.
            </p>
            <p>
              L'architecture <strong className="text-accent">hybride Cloud-Edge-Blockchain</strong> excelle en résilience, souveraineté données et performance edge, 
              avec traçabilité immutable blockchain, mais la complexité technique (edge + blockchain + IA fédérée) 
              et le coût supérieur (+58%) sont des défis pour un délai serré de 18 mois.
            </p>
            <p className="mt-4">
              <strong>Recommandation :</strong> Centralisée pour conformité, simplicité et délai court (18 mois). 
              Hybride pour organisations multi-régions avec exigences souveraineté données (RGPD/ITAR) et budget supérieur, 
              acceptant complexité technique pour résilience maximale et performance edge.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
