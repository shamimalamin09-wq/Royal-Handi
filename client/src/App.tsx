import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoleProvider } from "@/hooks/use-role";
import { MainLayout } from "@/components/layout/main-layout";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Orders from "@/pages/orders";
import Tables from "@/pages/tables";
import Inventory from "@/pages/inventory";
import Staff from "@/pages/staff";
import Reports from "@/pages/reports";
import Customers from "@/pages/customers";

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Dashboard />} />
      <Route path="/dashboard" component={() => <Dashboard />} />
      <Route path="/orders" component={() => <Orders />} />
      <Route path="/tables" component={() => <Tables />} />
      <Route path="/inventory" component={() => <Inventory />} />
      <Route path="/staff" component={() => <Staff />} />
      <Route path="/reports" component={() => <Reports />} />
      <Route path="/customers" component={() => <Customers />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RoleProvider>
        <TooltipProvider>
          <MainLayout>
            <Router />
          </MainLayout>
          <Toaster />
        </TooltipProvider>
      </RoleProvider>
    </QueryClientProvider>
  );
}

export default App;
