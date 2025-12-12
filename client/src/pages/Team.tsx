import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Users, Crown } from "lucide-react";

const teamMembers = [
  {
    name: "GILLES Julien",
    email: "julien.gilles@edu.devinci.fr",
    program: "IF E 8",
    role: "Chef d'Équipe",
    isLeader: true,
    responsibilities: [
      "Coordination générale du projet",
      "Architecture technique et scénarios",
      "Présentation finale et pitch CxO"
    ]
  },
  {
    name: "MAMLOUK Mehdi",
    email: "mehdi.mamlouk@edu.devinci.fr",
    program: "DIA E 8",
    role: "Analyste Architecture",
    responsibilities: [
      "Recherche architectures F/L/T",
      "Analyse SWOT scénario centralisé",
      "Documentation technique"
    ]
  },
  {
    name: "SEIDLITZ Léonard",
    email: "leonard.seidlitz@edu.devinci.fr",
    program: "DIA E 8",
    role: "Analyste Architecture",
    responsibilities: [
      "Recherche architectures hybrides Cloud-Edge-Blockchain",
      "Analyse SWOT scénario hybride",
      "Diagrammes d'architecture"
    ]
  },
  {
    name: "SAYAD-BARTH Jules",
    email: "jules.sayad-barth@edu.devinci.fr",
    program: "DIA E 8",
    role: "Spécialiste IA",
    responsibilities: [
      "Cas d'usage IA générative",
      "Cas d'usage IA agentique",
      "Analyse HROI et horizon temporel"
    ]
  },
  {
    name: "TOUCHEBOEUF Virgil",
    email: "virgil.toucheboeuf@edu.devinci.fr",
    program: "MDS E 8",
    role: "Analyste Business",
    responsibilities: [
      "Business Model Canvas",
      "Analyse financière et HROI",
      "Stratégie de déploiement"
    ]
  },
  {
    name: "ROUMILHAC Clément",
    email: "clement.roumilhac@edu.devinci.fr",
    program: "OCC E 8",
    role: "Analyste Processus",
    responsibilities: [
      "Workflows de synchronisation",
      "Gestion des risques",
      "Processus cycle en V et vie série"
    ]
  },
  {
    name: "MAAREK Aron",
    email: "aron.maarek@edu.devinci.fr",
    program: "OCC E 8",
    role: "Analyste Processus",
    responsibilities: [
      "Contraintes organisationnelles",
      "Gestion du changement",
      "Conformité réglementaire"
    ]
  },
  {
    name: "PATEL Man Vijaybhai",
    email: "man-vijaybhai.patel@edu.devinci.fr",
    program: "DIA E 8",
    role: "Développeur Web",
    responsibilities: [
      "Développement du site web",
      "Intégration des contenus",
      "Génération des visuels"
    ]
  }
];

export default function Team() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-7xl">
        <div className="mb-12 text-center space-y-4">
          <Badge variant="outline" className="px-4 py-2">
            <Users className="w-4 h-4 mr-2 inline" />
            Équipe 82 - Problème 8
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold">
            Notre Équipe
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            8 étudiants passionnés, 3 jours de hackathon, une solution complète 
            pour l'orchestration des requirements avec Single Source of Truth
          </p>
        </div>

        <Card className="mb-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-2">
          <CardHeader>
            <CardTitle className="text-2xl">Contexte du Hackathon</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-invert max-w-none">
            <div className="grid md:grid-cols-3 gap-4 not-prose">
              <div className="bg-card/50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-primary mb-2">3 jours</div>
                <div className="text-sm text-muted-foreground">Durée du hackathon</div>
              </div>
              <div className="bg-card/50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-accent mb-2">8 membres</div>
                <div className="text-sm text-muted-foreground">Équipe pluridisciplinaire</div>
              </div>
              <div className="bg-card/50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-primary mb-2">Problème 8</div>
                <div className="text-sm text-muted-foreground">Requirements Orchestration</div>
              </div>
            </div>
            <p className="mt-4">
              Notre équipe a travaillé sur le <strong>Problème 8</strong> : "Comment orchestrer avec une Single Source of Truth 
              la synchronisation (verticale et horizontale) et la décentralisation entre REQ fonctionnels et physiques 
              pour SW, HW et SYS engineering en parallèle".
            </p>
            <p>
              Nous avons développé <strong>2 scénarios d'architecture complets</strong>, réalisé des <strong>analyses SWOT détaillées</strong>, 
              identifié <strong>7 cas d'usage IA</strong>, calculé le <strong>HROI sur 5 ans</strong>, et créé un 
              <strong> Business Model Canvas avec pitch CxO</strong> prêt à présenter.
            </p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <Card 
              key={member.email} 
              className={member.isLeader ? "border-2 border-primary/50 bg-primary/5" : ""}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      {member.name}
                      {member.isLeader && <Crown className="w-5 h-5 text-primary" />}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      <Badge variant={member.isLeader ? "default" : "secondary"} className="text-xs">
                        {member.role}
                      </Badge>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Mail className="w-4 h-4" />
                    <a 
                      href={`mailto:${member.email}`}
                      className="hover:text-foreground transition-colors truncate"
                    >
                      {member.email}
                    </a>
                  </div>
                  <div className="text-xs text-muted-foreground mb-3">
                    Programme : {member.program}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2">Responsabilités</h4>
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    {member.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="text-primary">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Organisation du Travail</CardTitle>
            <CardDescription>
              Méthodologie agile et répartition des tâches sur 3 jours
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-primary/10 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-primary">Jour 1 : Recherche</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Analyse du problème</li>
                  <li>• Recherche architectures SSOT</li>
                  <li>• Définition des scénarios</li>
                  <li>• Répartition des tâches</li>
                </ul>
              </div>
              <div className="bg-accent/10 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-accent">Jour 2 : Analyse</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Développement SWOT</li>
                  <li>• Identification cas d'usage IA</li>
                  <li>• Calculs HROI et horizon</li>
                  <li>• Création diagrammes</li>
                </ul>
              </div>
              <div className="bg-primary/10 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-primary">Jour 3 : Livraison</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Business Model Canvas</li>
                  <li>• Rédaction pitch CxO</li>
                  <li>• Développement site web</li>
                  <li>• Préparation présentation</li>
                </ul>
              </div>
            </div>
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-4 rounded-lg">
              <p className="text-center">
                <strong>Méthodologie :</strong> Sprints quotidiens avec stand-ups matin/soir, 
                revues par pairs, et intégration continue des livrables dans ce site web.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-8 bg-card/50">
          <CardHeader>
            <CardTitle>Remerciements</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p>
              Nous tenons à remercier les organisateurs du hackathon pour cette opportunité exceptionnelle 
              de travailler sur un problème réel et complexe de l'industrie automobile. Ce projet nous a permis 
              d'approfondir nos connaissances en architecture d'entreprise, gestion des requirements, 
              intelligence artificielle et stratégie business.
            </p>
            <p className="mt-3">
              Merci également aux experts et mentors qui nous ont guidés tout au long de ces 3 jours intensifs.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
