import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import Recruitment from "@/pages/Recruitment";
import Attendance from "@/pages/Attendance";
import Grievances from "@/pages/Grievances";
import Payroll from "@/pages/Payroll";
import Employees from "@/pages/Employees";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

// Placeholder components for other pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <DashboardLayout>
    <div className="flex items-center justify-between mb-8">
      <h2 className="text-3xl font-heading font-bold tracking-tight">{title}</h2>
    </div>
    <div className="border border-dashed border-border rounded-lg p-12 flex items-center justify-center h-[60vh] bg-card/50">
      <div className="text-center">
        <h3 className="text-lg font-medium text-foreground">Work in Progress</h3>
        <p className="text-muted-foreground mt-2">The {title} module is currently being developed.</p>
      </div>
    </div>
  </DashboardLayout>
);

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/employees" component={Employees} />
      <Route path="/attendance" component={Attendance} />
      <Route path="/recruitment" component={Recruitment} />
      <Route path="/payroll" component={Payroll} />
      <Route path="/performance">
        <PlaceholderPage title="Performance Review" />
      </Route>
      <Route path="/grievances" component={Grievances} />
       <Route path="/reports">
        <PlaceholderPage title="Reports & Analytics" />
      </Route>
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
