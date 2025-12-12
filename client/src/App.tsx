import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Scenarios from "./pages/Scenarios";
import SWOT from "./pages/SWOT";
import AIUseCases from "./pages/AIUseCases";
import BusinessModel from "./pages/BusinessModel";
import Team from "./pages/Team";
import Compliance from "./pages/Compliance";
import IndustrialCases from "./pages/IndustrialCases";
import Demo from "./pages/Demo";
import References from "./pages/References";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path={"/"} component={Home} />
          <Route path={"/scenarios"} component={Scenarios} />
          <Route path={"/swot"} component={SWOT} />
          <Route path={"/ai-use-cases"} component={AIUseCases} />
          <Route path={"/business-model"} component={BusinessModel} />
          <Route path={"/team"} component={Team} />
          <Route path={"/compliance"} component={Compliance} />
          <Route path={"/industrial-cases"} component={IndustrialCases} />
          <Route path="/demo" component={Demo} />
          <Route path="/references" component={References} />
          <Route path={"/404"} component={NotFound} />
          {/* Final fallback route */}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
