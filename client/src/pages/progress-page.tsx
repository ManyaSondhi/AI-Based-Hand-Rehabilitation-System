import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, Award, Target } from "lucide-react";
import { ErrorState } from "@/components/ui/error-state";
import type { ProgressRecord } from "@shared/schema";

export default function ProgressPage() {
  const { data: progressRecords = [], isLoading, error, refetch } = useQuery<ProgressRecord[]>({
    queryKey: ["/api/progress"],
  });

  const completionData = progressRecords
    .filter((r) => r.metric === "completion_rate")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((r) => ({
      date: new Date(r.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      value: r.value,
    }));

  const mobilityData = progressRecords
    .filter((r) => r.metric === "mobility_score")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((r) => ({
      date: new Date(r.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      value: r.value,
    }));

  const latestCompletion = completionData[completionData.length - 1]?.value || 0;
  const latestMobility = mobilityData[mobilityData.length - 1]?.value || 0;

  const achievements = [
    {
      title: "Week Warrior",
      description: "Completed 5 sessions in one week",
      icon: Award,
      earned: true,
    },
    {
      title: "Consistency King",
      description: "7 day streak",
      icon: Target,
      earned: true,
    },
    {
      title: "Progress Champion",
      description: "Improved mobility by 20%",
      icon: TrendingUp,
      earned: false,
    },
  ];

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <ErrorState
          title="Failed to load progress"
          message="We couldn't load your progress data. Please try again."
          onRetry={refetch}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" data-testid="page-progress">
      <div className="container mx-auto px-4 md:px-8 py-8 space-y-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Your Progress
          </h1>
          <p className="text-muted-foreground">Track your rehabilitation journey</p>
        </div>

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="h-96 bg-card rounded-lg border border-card-border animate-pulse" />
            <div className="h-96 bg-card rounded-lg border border-card-border animate-pulse" />
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center justify-between">
                  <span>Completion Rate</span>
                  <span className="text-2xl font-bold text-primary">{latestCompletion}%</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={completionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      dot={{ fill: "hsl(var(--primary))", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center justify-between">
                  <span>Mobility Score</span>
                  <span className="text-2xl font-bold text-primary">{latestMobility}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={mobilityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      dot={{ fill: "hsl(var(--chart-2))", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {achievements.map((achievement, idx) => (
                <div
                  key={idx}
                  className={`p-4 border rounded-lg ${
                    achievement.earned ? "bg-primary/5 border-primary/20" : "opacity-50"
                  }`}
                  data-testid={`achievement-${idx}`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        achievement.earned ? "bg-primary" : "bg-muted"
                      }`}
                    >
                      <achievement.icon
                        className={`h-5 w-5 ${
                          achievement.earned ? "text-primary-foreground" : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{achievement.title}</h4>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{achievement.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
