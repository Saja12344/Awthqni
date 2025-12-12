import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/layout";
import Home from "@/pages/home";
import Management from "@/pages/management";
import Generate from "@/pages/generate";
import Agreement from "@/pages/agreement";
import BusinessLanding from "@/pages/business/landing";
import BusinessDashboard from "@/pages/business/dashboard";
import BusinessSettings from "@/pages/business/settings";
import BusinessCustomers from "@/pages/business/customers";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/management" component={Management} />
        <Route path="/generate" component={Generate} />
        <Route path="/agreement" component={Agreement} />
        
        {/* Business Routes - Note: In a real app, these might be on a subdomain or separate layout */}
        <Route path="/business" component={BusinessLanding} />
        <Route path="/business/dashboard" component={BusinessDashboard} />
        <Route path="/business/settings" component={BusinessSettings} />
        <Route path="/business/customers" component={BusinessCustomers} />
        
        <Route component={NotFound} />
      </Switch>
    </Layout>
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
