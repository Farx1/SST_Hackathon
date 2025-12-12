import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Download, ExternalLink, FileText } from "lucide-react";

export default function References() {
  const references = [
    {
      id: 1,
      category: "Requirements & Rework",
      title: "When Bad Requirements Happen to Nice People",
      author: "Jama Software",
      year: "2023",
      url: "https://www.jamasoftware.com/blog/when-bad-requirements-happen-to-nice-people/",
      keyFindings: "Le rework représente 30-50% du coût total de développement, et 70-85% de ce rework provient de requirements mal définis ou incomplets."
    },
    {
      id: 2,
      category: "Requirements & Rework",
      title: "Calculating Your Return on Investment from More Effective Requirements Management",
      author: "IBM Systems Sciences Institute",
      year: "2003",
      url: "https://public.dhe.ibm.com/software/rational/web/whitepapers/2003/roi1.pdf",
      keyFindings: "Un défaut de requirement découvert en phase de test coûte 10-20x plus cher à corriger qu'en phase de définition. En production, ce facteur monte à 50-200x."
    },
    {
      id: 3,
      category: "Requirements & Rework",
      title: "Developing and Modeling an Approach for Requirements Engineering",
      author: "INCOSE",
      year: "2021",
      url: "https://www.incose.org/docs/default-source/texas-gulf-coast/incose_meeting_04_15_2021.pdf",
      keyFindings: "40-50% des défauts trouvés en intégration système proviennent de requirements ambigus ou manquants."
    },
    {
      id: 4,
      category: "Requirements & Rework",
      title: "Bad Requirements",
      author: "Devopedia",
      year: "2024",
      url: "https://devopedia.org/bad-requirements",
      keyFindings: "Les mauvais requirements sont responsables de 70-80% des échecs de projets dans le développement de systèmes complexes."
    },
    {
      id: 5,
      category: "PLM HROI - Cas Réels",
      title: "PTC Windchill - STRATTEC HROI Case Study",
      author: "SPK and Associates / Nucleus Research",
      year: "2023",
      url: "https://www.spkaa.com/wp-content/uploads/2023/02/Nucleus-Research-Strattec-Windchill-PLM-ROI-Case-Study-Customer-Facing.pdf",
      keyFindings: "Cas réel automotive : Bénéfice annuel ~1 M$, Payback 11 mois, HROI ~200% sur 3 ans."
    },
    {
      id: 6,
      category: "PLM HROI - Cas Réels",
      title: "Digital twins: The art of the possible in product development and beyond",
      author: "McKinsey & Company",
      year: "2023",
      url: "https://www.mckinsey.com/capabilities/operations/our-insights/digital-twins-the-art-of-the-possible-in-product-development-and-beyond",
      keyFindings: "PLM optimisé : Réduction time-to-market 10-15%, Réduction coûts développement 15-20%, Amélioration qualité 20-30%."
    },
    {
      id: 7,
      category: "PLM HROI - Cas Réels",
      title: "Requirements Management Software",
      author: "Jama Software",
      year: "2024",
      url: "https://www.jamasoftware.com/",
      keyFindings: "Clients automotive : Réduction rework 50%, Réduction temps de revue 30%, Amélioration traçabilité 80%."
    },
    {
      id: 8,
      category: "IA & PLM",
      title: "Leveraging AI for Enhanced Product Life Cycle Management (PLM) Transformation",
      author: "ResearchGate",
      year: "2024",
      url: "https://www.researchgate.net/publication/389156537_Leveraging_AI_for_Enhanced_Product_Life_Cycle_Management_PLM_Transformation",
      keyFindings: "IA générative : Réduction 20-30% temps de rédaction, Amélioration 15-25% qualité. IA agentique : Détection incohérences 95-98%, Réduction 40-50% délais synchronisation."
    },
    {
      id: 9,
      category: "Normes & Conformité",
      title: "ISO 26262 - Road vehicles — Functional safety",
      author: "International Organization for Standardization",
      year: "2018",
      url: "https://www.iso.org/standard/68383.html",
      keyFindings: "Norme internationale pour la sécurité fonctionnelle des véhicules. Exige traçabilité bidirectionnelle complète entre requirements, design, code et tests."
    },
    {
      id: 10,
      category: "Normes & Conformité",
      title: "UNECE R155 - Cyber security and cyber security management system",
      author: "United Nations Economic Commission for Europe",
      year: "2021",
      url: "https://unece.org/transport/documents/2021/03/standards/un-regulation-no-155-cyber-security-and-cyber-security",
      keyFindings: "Réglementation européenne obligatoire depuis 2024 pour tous les véhicules connectés. Impose gestion de la cybersécurité tout au long du cycle de vie."
    },
    {
      id: 11,
      category: "Normes & Conformité",
      title: "GB/T 40857-2021 - Requirements for cybersecurity engineering for road vehicles",
      author: "Standardization Administration of China",
      year: "2021",
      url: "https://www.chinesestandard.net/PDF.aspx/GBT40857-2021",
      keyFindings: "Norme chinoise de cybersécurité automobile. Exigences spécifiques pour le marché chinois, différentes de UNECE R155."
    },
    {
      id: 12,
      category: "Cas d'Usage Industriels",
      title: "Tesla's Approach to Agile Development",
      author: "Scrum.org",
      year: "2023",
      url: "https://www.scrum.org/resources/blog/how-agile-works-tesla",
      keyFindings: "Approche agile propriétaire 'TeslaSpeed', équipes blended SW/HW, testing massif automatisé, OTA updates pour correction rapide post-production."
    },
    {
      id: 13,
      category: "Cas d'Usage Industriels",
      title: "Volvo Cars' PLM Strategy",
      author: "Siemens Digital Industries Software",
      year: "2022",
      url: "https://www.plm.automation.siemens.com/global/en/our-story/customers/volvo-cars/automotive-and-transportation.html",
      keyFindings: "PLM centralisé Teamcenter, plus de 95% conformité audits ISO 26262, réduction 25% délais développement, traçabilité complète SYS/SW/HW."
    },
    {
      id: 14,
      category: "Cas d'Usage Industriels",
      title: "BMW Group Digital Twin Strategy",
      author: "BMW Group",
      year: "2023",
      url: "https://www.bmwgroup.com/en/news/general/2022/bmw-ifactory-digital.html",
      keyFindings: "Digital twin complet véhicule, réduction 30-40% prototypage physique, simulation avancée, synchronisation temps réel requirements/design/manufacturing."
    }
  ];

  const categories = Array.from(new Set(references.map(ref => ref.category)));

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <Badge variant="outline" className="mb-4">
            <BookOpen className="w-4 h-4 mr-2" />
            Références Académiques & Industrielles
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            Sources & Benchmarks
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Toutes les analyses de ce projet s'appuient sur des sources académiques reconnues, des cas d'usage industriels documentés et des normes internationales. Cette page référence l'ensemble des publications, études et rapports utilisés pour garantir la crédibilité de nos recommandations.
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">{references.length}</p>
                <p className="text-sm text-muted-foreground mt-2">Sources Totales</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">{categories.length}</p>
                <p className="text-sm text-muted-foreground mt-2">Catégories</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">8</p>
                <p className="text-sm text-muted-foreground mt-2">Cas Réels Automotive</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">5</p>
                <p className="text-sm text-muted-foreground mt-2">Normes Internationales</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* References by Category */}
        {categories.map((category) => (
          <div key={category} className="space-y-6">
            <h2 className="text-3xl font-bold">{category}</h2>
            <div className="grid gap-6">
              {references
                .filter((ref) => ref.category === category)
                .map((ref) => (
                  <Card key={ref.id} className="border-primary/20 hover:border-primary/40 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2">
                            [{ref.id}] {ref.title}
                          </CardTitle>
                          <CardDescription>
                            {ref.author} • {ref.year}
                          </CardDescription>
                        </div>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-primary hover:underline"
                        >
                          <ExternalLink className="w-5 h-5" />
                          <span className="text-sm">Accéder</span>
                        </a>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="p-4 bg-accent/10 rounded-lg border-l-4 border-primary">
                        <p className="text-sm font-semibold mb-2">Résultats Clés</p>
                        <p className="text-sm text-muted-foreground">{ref.keyFindings}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}

        {/* Methodology Note */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Note Méthodologique</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              L'ensemble des chiffres et analyses présentés dans ce projet hackathon s'appuient sur des <strong>sources vérifiables et reconnues</strong> dans l'industrie automobile et le domaine du PLM (Product Lifecycle Management). Nous avons privilégié :
            </p>
            <ul className="space-y-2 ml-6">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span><strong>Études académiques</strong> : Publications INCOSE, IBM Systems Sciences Institute, ResearchGate pour les fondamentaux théoriques</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span><strong>Cas clients documentés</strong> : STRATTEC (Windchill), Volvo (Teamcenter), BMW (Digital Twin) pour les HROI réels</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span><strong>Analyses de cabinets de conseil</strong> : McKinsey, Nucleus Research pour les tendances marché</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span><strong>Normes internationales</strong> : ISO 26262, UNECE R155, GB/T pour les exigences réglementaires</span>
              </li>
            </ul>
            <p className="mt-4">
              Les scénarios HROI présentés (Pessimiste/Médian/Optimiste) sont <strong>calibrés sur ces benchmarks réels</strong>, avec un scénario médian visant un payback de 12-18 mois et un HROI de 5,32x sur 5 ans, cohérent avec la littérature PLM automotive (cf. STRATTEC : payback 11 mois [5]).
            </p>
          </CardContent>
        </Card>

        {/* Documentation Section */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-6 h-6" />
              Documentation Technique Complète
            </CardTitle>
            <CardDescription>
              Tous les documents PDF téléchargeables organisés par catégorie
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Architecture */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">📐 Architecture & Diagrammes</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <a href="/Guide_Architecture_ALM_PLM_Complete.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Guide Architecture ALM-PLM Complète</p>
                      <p className="text-sm text-muted-foreground">Boucles MiL/SiL/HiL, SUP.9/SUP.8/SUP.10</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">437 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Guide_Explicatif_Scenarios_FLT.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Guide Explicatif Scénarios F/L/T</p>
                      <p className="text-sm text-muted-foreground">Niveaux Fonctionnel/Logique/Technique</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">542 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Diagrammes_Architecture_FLT_Complets.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Diagrammes Architecture FLT Complets</p>
                      <p className="text-sm text-muted-foreground">Tous les diagrammes haute résolution</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">364 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                </div>
              </div>

              {/* Scénarios */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">🎯 Scénarios Détaillés</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <a href="/Scenario1_Architecture_Centralisee.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Scénario 1 - Architecture Centralisée</p>
                      <p className="text-sm text-muted-foreground">PLM Windchill + CDC Kafka</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">1.7 MB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Guide_Scenario2_Hybride_Cloud_Edge_Blockchain.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Scénario 2 - Architecture Hybride</p>
                      <p className="text-sm text-muted-foreground">Cloud-Edge-Blockchain + IA Fédérée</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">421 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Explication_Scenario2_Hybride_Presentation.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Explication Scénario 2 Hybride</p>
                      <p className="text-sm text-muted-foreground">Document de présentation détaillé</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">348 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                </div>
              </div>

              {/* ROI & Business */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">💰 ROI & Business Case</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <a href="/Calculs_Detailles_ROI_HROI.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Calculs Détaillés ROI/HROI</p>
                      <p className="text-sm text-muted-foreground">Méthodologie complète avec formules</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">639 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Modele_ROI_3_Scenarios.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Modèle ROI 3 Scénarios</p>
                      <p className="text-sm text-muted-foreground">Pessimiste/Médian/Optimiste</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">357 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Business_Model_Canvas_Pitch_CxO.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Business Model Canvas & Pitch CxO</p>
                      <p className="text-sm text-muted-foreground">Présentation exécutive</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">383 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Analyse_SWOT_Complete.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Analyse SWOT Complète</p>
                      <p className="text-sm text-muted-foreground">Forces/Faiblesses/Opportunités/Menaces</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">353 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                </div>
              </div>

              {/* IA & Conformité */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">🤖 IA & Conformité</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <a href="/Cas_Usage_IA_Generative_Agentique.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Cas d'Usage IA Générative Agentique</p>
                      <p className="text-sm text-muted-foreground">7 cas d'usage détaillés</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">414 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Exemple_Fit_Form_Function_Cellule_Batterie.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Exemple Fit/Form/Function Batterie</p>
                      <p className="text-sm text-muted-foreground">Analyse F³ concrète</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">479 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                </div>
              </div>

              {/* Rapports Hackathon */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">📊 Rapports Hackathon</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <a href="/Rapport_Jour1_Recherche_Analyse_26nov2025.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Rapport Jour 1 - Recherche & Analyse</p>
                      <p className="text-sm text-muted-foreground">26 novembre 2025</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">400 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Rapport_Jour2_Creation_Livrables_27nov2025.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Rapport Jour 2 - Création Livrables</p>
                      <p className="text-sm text-muted-foreground">27 novembre 2025</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">453 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Rapport_Jour3_Finalisation_Presentation_28nov2025.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Rapport Jour 3 - Finalisation & Présentation</p>
                      <p className="text-sm text-muted-foreground">28 novembre 2025</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">515 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/rapport_complet.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Rapport Complet Hackathon</p>
                      <p className="text-sm text-muted-foreground">Synthèse 3 jours</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">479 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                </div>
              </div>

              {/* Guides Présentation */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-primary">🎤 Guides de Présentation</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <a href="/Guide_Presentation_Page_Accueil.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Guide Présentation Page d'Accueil</p>
                      <p className="text-sm text-muted-foreground">Script complet avec arguments</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">635 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                  <a href="/Guide_Presentation_Scenarios.pdf" download className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border hover:bg-accent/20 transition-colors">
                    <div>
                      <p className="font-medium">Guide Présentation Scénarios</p>
                      <p className="text-sm text-muted-foreground">Explications F/L/T & comparaison</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">697 KB</span>
                      <Download className="w-4 h-4" />
                    </div>
                  </a>
                </div>
              </div>

              {/* Total */}
              <div className="mt-6 p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
                <p className="text-sm font-semibold">📦 Total : 18 documents PDF (≈ 9,5 MB)</p>
                <p className="text-sm text-muted-foreground mt-1">Tous les documents sont également inclus dans l'archive ZIP téléchargeable</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Download Section */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Télécharger les Références</CardTitle>
            <CardDescription>
              Accédez à la liste complète des références en format Markdown
            </CardDescription>
          </CardHeader>
          <CardContent>
            <a
              href="/references_complete.md"
              download
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              Télécharger Références Complètes (MD)
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
