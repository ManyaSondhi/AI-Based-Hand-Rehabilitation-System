import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { Play, CheckCircle } from "lucide-react";
import type { TherapySession } from "@shared/schema";
import { format } from "date-fns";

interface SessionCardProps {
  session: TherapySession & { routineName?: string; exerciseType?: string };
  onStart?: () => void;
  onComplete?: () => void;
  showPatientInfo?: boolean;
}

export function SessionCard({ session, onStart, onComplete, showPatientInfo }: SessionCardProps) {
  const canStart = session.status === "scheduled";
  const canComplete = session.status === "in-progress";

  return (
    <Card className="hover-elevate" data-testid={`card-session-${session.id}`}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex-1 min-w-0">
          <h3
            className="font-semibold text-lg truncate"
            data-testid={`text-session-name-${session.id}`}
          >
            {session.routineName || "Therapy Session"}
          </h3>
          <p className="text-sm text-muted-foreground">
            {session.exerciseType || "General Therapy"}
          </p>
        </div>
        <StatusBadge status={session.status} />
      </CardHeader>

      <CardContent className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Scheduled</span>
          <span className="font-medium">
            {format(new Date(session.scheduledDate), "MMM d, yyyy 'at' h:mm a")}
          </span>
        </div>
        {session.completionScore !== null && session.completionScore !== undefined && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Score</span>
            <span
              className="font-semibold text-primary"
              data-testid={`text-score-${session.id}`}
            >
              {session.completionScore}%
            </span>
          </div>
        )}
        {session.notes && (
          <p className="text-sm text-muted-foreground italic pt-2">{session.notes}</p>
        )}
      </CardContent>

      {(canStart || canComplete) && (
        <CardFooter className="pt-4">
          {canStart && (
            <Button
              className="w-full gap-2"
              onClick={onStart}
              data-testid={`button-start-session-${session.id}`}
            >
              <Play className="h-4 w-4" />
              Start Session
            </Button>
          )}
          {canComplete && (
            <Button
              className="w-full gap-2"
              onClick={onComplete}
              data-testid={`button-complete-session-${session.id}`}
            >
              <CheckCircle className="h-4 w-4" />
              Complete Session
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
