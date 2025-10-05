import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Home } from "@/pages/Home";
import { RealEstate } from "@/pages/RealEstate";
import { Cars } from "@/pages/Cars";
import { Services } from "@/pages/Services";
import { Jobs } from "@/pages/Jobs";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/realestate" component={RealEstate} />
      <Route path="/cars" component={Cars} />
      <Route path="/services" component={Services} />
      <Route path="/jobs" component={Jobs} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
