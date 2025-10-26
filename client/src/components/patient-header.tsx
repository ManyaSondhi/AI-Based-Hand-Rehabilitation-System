import { Home, Calendar, Activity } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { RoleSwitcher } from "./role-switcher";

export function PatientHeader() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold hidden sm:inline">
              RehabVerse
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            <Button
              variant={location === "/" ? "default" : "ghost"}
              size="sm"
              asChild
              data-testid="link-home"
            >
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Home
              </Link>
            </Button>
            <Button
              variant={location === "/schedule" ? "default" : "ghost"}
              size="sm"
              asChild
              data-testid="link-schedule"
            >
              <Link href="/schedule">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule
              </Link>
            </Button>
            <Button
              variant={location === "/progress" ? "default" : "ghost"}
              size="sm"
              asChild
              data-testid="link-progress"
            >
              <Link href="/progress">
                <Activity className="h-4 w-4 mr-2" />
                Progress
              </Link>
            </Button>
          </nav>
        </div>

        <RoleSwitcher />
      </div>
    </header>
  );
}
