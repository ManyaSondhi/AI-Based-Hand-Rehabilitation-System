import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar, Activity } from "lucide-react";
import type { Patient } from "@shared/schema";
import { format } from "date-fns";

interface PatientCardProps {
  patient: Patient;
  onViewDetails?: () => void;
  onScheduleSession?: () => void;
}

export function PatientCard({ patient, onViewDetails, onScheduleSession }: PatientCardProps) {
  const initials = patient.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card
      className="hover-elevate transition-shadow"
      data-testid={`card-patient-${patient.id}`}
    >
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
        <Avatar className="h-12 w-12">
          <AvatarImage src={patient.avatar || undefined} alt={patient.name} />
          <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3
            className="font-semibold text-base truncate"
            data-testid={`text-patient-name-${patient.id}`}
          >
            {patient.name}
          </h3>
          <p className="text-sm text-muted-foreground truncate">{patient.email}</p>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Assigned Therapies</span>
          <span
            className="font-semibold"
            data-testid={`text-therapy-count-${patient.id}`}
          >
            {patient.assignedTherapiesCount}
          </span>
        </div>
        {patient.lastSessionDate && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Last Session</span>
            <span className="font-medium">
              {format(new Date(patient.lastSessionDate), "MMM d, yyyy")}
            </span>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex gap-2 pt-4">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-2"
          onClick={onViewDetails}
          data-testid={`button-view-patient-${patient.id}`}
        >
          <Activity className="h-4 w-4" />
          View Details
        </Button>
        <Button
          variant="default"
          size="sm"
          className="flex-1 gap-2"
          onClick={onScheduleSession}
          data-testid={`button-schedule-${patient.id}`}
        >
          <Calendar className="h-4 w-4" />
          Schedule
        </Button>
      </CardFooter>
    </Card>
  );
}
