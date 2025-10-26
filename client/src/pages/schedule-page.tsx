import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { SessionCard } from "@/components/session-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, startOfWeek, format, isSameDay } from "date-fns";
import type { TherapySession } from "@shared/schema";

export default function SchedulePage() {
  const [currentWeekStart, setCurrentWeekStart] = useState(() =>
    startOfWeek(new Date(), { weekStartsOn: 0 })
  );

  const { data: sessions = [] } = useQuery<TherapySession[]>({
    queryKey: ["/api/sessions/patient"],
  });

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i));

  const getSessionsForDay = (date: Date) => {
    return sessions.filter((session) => isSameDay(new Date(session.scheduledDate), date));
  };

  const goToPreviousWeek = () => {
    setCurrentWeekStart((prev) => addDays(prev, -7));
  };

  const goToNextWeek = () => {
    setCurrentWeekStart((prev) => addDays(prev, 7));
  };

  const goToCurrentWeek = () => {
    setCurrentWeekStart(startOfWeek(new Date(), { weekStartsOn: 0 }));
  };

  return (
    <div className="min-h-screen bg-background" data-testid="page-schedule">
      <div className="container mx-auto px-4 md:px-8 py-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Weekly Schedule
            </h1>
            <p className="text-muted-foreground">View your therapy sessions for the week</p>
          </div>
          <Button variant="outline" onClick={goToCurrentWeek} data-testid="button-current-week">
            Current Week
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="icon"
            onClick={goToPreviousWeek}
            data-testid="button-previous-week"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-semibold text-lg">
            {format(weekDays[0], "MMM d")} - {format(weekDays[6], "MMM d, yyyy")}
          </h2>
          <Button
            variant="outline"
            size="icon"
            onClick={goToNextWeek}
            data-testid="button-next-week"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {weekDays.map((day) => {
            const daySessions = getSessionsForDay(day);
            const isToday = isSameDay(day, new Date());

            return (
              <Card
                key={day.toISOString()}
                className={`p-4 ${isToday ? "ring-2 ring-primary" : ""}`}
                data-testid={`day-card-${format(day, "yyyy-MM-dd")}`}
              >
                <div className="mb-4">
                  <h3 className="font-semibold text-sm text-muted-foreground">
                    {format(day, "EEEE")}
                  </h3>
                  <p className="font-bold text-lg">
                    {format(day, "MMM d")}
                    {isToday && (
                      <span className="ml-2 text-xs font-normal text-primary">Today</span>
                    )}
                  </p>
                </div>

                <div className="space-y-3">
                  {daySessions.length > 0 ? (
                    daySessions.map((session) => (
                      <div key={session.id} className="p-3 border rounded-lg space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(session.scheduledDate), "h:mm a")}
                          </span>
                          <div
                            className={`text-xs px-2 py-0.5 rounded ${
                              session.status === "completed"
                                ? "bg-green-100 text-green-700"
                                : session.status === "in-progress"
                                ? "bg-blue-100 text-blue-700"
                                : session.status === "missed"
                                ? "bg-red-100 text-red-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {session.status}
                          </div>
                        </div>
                        <p className="text-sm font-medium">Therapy Session</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-muted-foreground text-center py-4">
                      No sessions
                    </p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
