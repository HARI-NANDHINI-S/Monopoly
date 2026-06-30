import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Landing from "./pages/Landing";
import PlayerSetup from "./pages/PlayerSetup";
import GameBoardIndian from "./pages/GameBoardIndian";
import HowToPlay from "./pages/HowToPlay";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Landing} />
      <Route path="/setup" component={PlayerSetup} />
      <Route path="/game" component={GameBoardIndian} />
      <Route path="/how-to-play" component={HowToPlay} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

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
