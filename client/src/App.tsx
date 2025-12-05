import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";
import { IntroScene } from "@/components/three/IntroScene";
import { TransitionOverlay } from "@/components/three/TransitionOverlay";
import { useSceneStore } from "@/store/sceneStore";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const [showIntro, setShowIntro] = useState(true);
  const introComplete = useSceneStore((state) => state.introComplete);

  useEffect(() => {
    if (introComplete) {
      setShowIntro(false);
    }
  }, [introComplete]);

  return (
    <>
      {showIntro && <IntroScene onComplete={() => setShowIntro(false)} />}
      <TransitionOverlay />
      <div
        className={`transition-opacity duration-1000 ${
          showIntro ? "opacity-0" : "opacity-100"
        }`}
      >
        <Router />
      </div>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AppContent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
