import { useRole } from "@/lib/role-context";
import { Button } from "@/components/ui/button";
import { UserCog, User } from "lucide-react";

export function RoleSwitcher() {
  const { role, setRole } = useRole();

  return (
    <div className="flex items-center gap-2 p-2 bg-card rounded-lg border border-card-border">
      <Button
        variant={role === "therapist" ? "default" : "ghost"}
        size="sm"
        onClick={() => setRole("therapist")}
        className="gap-2"
        data-testid="button-role-therapist"
      >
        <UserCog className="h-4 w-4" />
        <span className="hidden sm:inline">Therapist</span>
      </Button>
      <Button
        variant={role === "patient" ? "default" : "ghost"}
        size="sm"
        onClick={() => setRole("patient")}
        className="gap-2"
        data-testid="button-role-patient"
      >
        <User className="h-4 w-4" />
        <span className="hidden sm:inline">Patient</span>
      </Button>
    </div>
  );
}
