import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoleProvider, useRole } from "@/lib/role-context";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { PatientHeader } from "@/components/patient-header";
import NotFound from "@/pages/not-found";
import TherapistDashboard from "@/pages/therapist-dashboard";
import PatientsPage from "@/pages/patients-page";
import RoutinesPage from "@/pages/routines-page";
import PatientDashboard from "@/pages/patient-dashboard";
import SchedulePage from "@/pages/schedule-page";
import ProgressPage from "@/pages/progress-page";
import React from "react";

function TherapistRouter() {
  return (
    <Switch>
      <Route path="/" component={TherapistDashboard} />
      <Route path="/patients" component={PatientsPage} />
      <Route path="/routines" component={RoutinesPage} />
      <Route path="/progress" component={ProgressPage} />
      <Route path="/settings">
        <SettingsPlaceholder />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function PatientRouter() {
  return (
    <Switch>
      <Route path="/" component={PatientDashboard} />
      <Route path="/schedule" component={SchedulePage} />
      <Route path="/progress" component={ProgressPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function SettingsPlaceholder() {
  return (
    <div className="flex-1 space-y-8 p-6 md:p-8">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
          Settings
        </h1>
        <p className="text-muted-foreground">Manage your preferences and account</p>
      </div>
      <div className="max-w-2xl">
        <div className="space-y-4">
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Profile Settings</h3>
            <p className="text-sm text-muted-foreground">
              Update your profile information and preferences
            </p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Notifications</h3>
            <p className="text-sm text-muted-foreground">
              Configure how you receive updates and alerts
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppLayout() {
  const { role } = useRole();

  if (role === "therapist") {
    const style = {
      "--sidebar-width": "16rem",
      "--sidebar-width-icon": "3rem",
    };

    return (
      <SidebarProvider style={style as React.CSSProperties}>
        <div className="flex h-screen w-full">
          <AppSidebar />
          <div className="flex flex-col flex-1 min-w-0">
            <header className="flex items-center justify-between p-4 border-b">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
            </header>
            <main className="flex-1 overflow-auto">
              <TherapistRouter />
            </main>
          </div>
        </div>
      </SidebarProvider>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <PatientHeader />
      <main className="flex-1">
        <PatientRouter />
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <RoleProvider>
          <AppLayout />
          <Toaster />
        </RoleProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
