import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SessionCard } from "@/components/session-card";
import { Calendar, TrendingUp, Clock } from "lucide-react";
import { StatSkeleton, ListSkeleton } from "@/components/ui/loading-skeleton";
import { ErrorState } from "@/components/ui/error-state";
import type { TherapySession } from "@shared/schema";

export default function PatientDashboard() {
  const { data: sessions = [], isLoading, error, refetch } = useQuery<TherapySession[]>({
    queryKey: ["/api/sessions/patient"],
  });

  const todaySessions = sessions.filter((session) => {
    const today = new Date();
    const sessionDate = new Date(session.scheduledDate);
    return (
      sessionDate.getDate() === today.getDate() &&
      sessionDate.getMonth() === today.getMonth() &&
      sessionDate.getFullYear() === today.getFullYear()
    );
  });

  const upcomingSessions = sessions
    .filter((s) => new Date(s.scheduledDate) > new Date() && s.status === "scheduled")
    .slice(0, 3);

  const completedThisWeek = sessions.filter((s) => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return s.status === "completed" && new Date(s.scheduledDate) > weekAgo;
  }).length;

  const totalSessions = sessions.filter((s) => s.status === "completed").length;
  const completionRate =
    sessions.length > 0
      ? Math.round((totalSessions / sessions.length) * 100)
      : 0;

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <ErrorState
          title="Failed to load dashboard"
          message="We couldn't load your session data. Please try again."
          onRetry={refetch}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid="page-patient-dashboard">
      <div className="container mx-auto px-4 md:px-8 py-8 space-y-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Welcome back, Sarah
          </h1>
          <p className="text-muted-foreground">
            Keep up the great work on your recovery journey
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <StatSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="hover-elevate">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="stat-completion-rate">
                  {completionRate}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {totalSessions} of {sessions.length} sessions
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">This Week</CardTitle>
                <Calendar className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="stat-this-week">
                  {completedThisWeek}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Sessions completed</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Today</CardTitle>
                <Clock className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="stat-today">
                  {todaySessions.length}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {todaySessions.length === 1 ? "Session" : "Sessions"} scheduled
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Today's Sessions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {todaySessions.length > 0 ? (
                todaySessions.map((session) => (
                  <SessionCard key={session.id} session={session} />
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No sessions scheduled for today. Enjoy your rest day!
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Upcoming Sessions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingSessions.length > 0 ? (
                upcomingSessions.map((session) => (
                  <div
                    key={session.id}
                    className="p-4 border rounded-lg hover-elevate transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm">Session</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(session.scheduledDate).toLocaleDateString([], {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(session.scheduledDate).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No upcoming sessions scheduled
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
