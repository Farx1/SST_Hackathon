import { TEAM_NAME, HACKATHON_DURATION } from "@/const";
import { Github, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-card/50 backdrop-blur-sm">
      <div className="container py-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold mb-3">À Propos</h3>
            <p className="text-sm text-muted-foreground">
              Projet de hackathon réalisé en {HACKATHON_DURATION} par {TEAM_NAME} sur 
              l'orchestration des requirements avec Single Source of Truth.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Navigation</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/" className="hover:text-foreground transition-colors">Accueil</a></li>
              <li><a href="/scenarios" className="hover:text-foreground transition-colors">Scénarios d'Architecture</a></li>
              <li><a href="/swot" className="hover:text-foreground transition-colors">Analyse SWOT</a></li>
              <li><a href="/ai-use-cases" className="hover:text-foreground transition-colors">IA & HROI</a></li>
              <li><a href="/business-model" className="hover:text-foreground transition-colors">Business Model</a></li>
              <li><a href="/team" className="hover:text-foreground transition-colors">Notre Équipe</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Contact</h3>
            <div className="space-y-2">
              <a 
                href="mailto:julien.gilles@edu.devinci.fr" 
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                julien.gilles@edu.devinci.fr
              </a>
              <a 
                href="mailto:jules.sayad-barth@edu.devinci.fr" 
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                jules.sayad-barth@edu.devinci.fr
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2025 {TEAM_NAME}. Hackathon Requirements Orchestration.</p>
        </div>
      </div>
    </footer>
  );
}
