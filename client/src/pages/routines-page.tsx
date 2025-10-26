import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExerciseCard } from "@/components/exercise-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Plus, Save } from "lucide-react";
import { CardSkeleton } from "@/components/ui/loading-skeleton";
import { ErrorState } from "@/components/ui/error-state";
import type { Exercise } from "@shared/schema";

export default function RoutinesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExercises, setSelectedExercises] = useState<string[]>([]);

  const { data: exercises = [], isLoading, error, refetch } = useQuery<Exercise[]>({
    queryKey: ["/api/exercises"],
  });

  const filteredExercises = exercises.filter(
    (exercise) =>
      exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exercise.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleExercise = (exerciseId: string) => {
    setSelectedExercises((prev) =>
      prev.includes(exerciseId)
        ? prev.filter((id) => id !== exerciseId)
        : [...prev, exerciseId]
    );
  };

  return (
    <div className="flex-1 space-y-8 p-6 md:p-8" data-testid="page-routines">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            Therapy Routines
          </h1>
          <p className="text-muted-foreground">
            Build custom therapy routines from exercise library
          </p>
        </div>
        <Button className="gap-2" data-testid="button-create-routine">
          <Plus className="h-4 w-4" />
          Create Routine
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search exercises by name or type..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-exercises"
            />
          </div>

          {error ? (
            <ErrorState
              title="Failed to load exercises"
              message="We couldn't load the exercise library. Please try again."
              onRetry={refetch}
            />
          ) : isLoading ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {[1, 2, 3, 4].map((i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : filteredExercises.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredExercises.map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  onAdd={() => toggleExercise(exercise.id)}
                  isSelected={selectedExercises.includes(exercise.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">No exercises found</h3>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search criteria
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-xl">Selected Exercises</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedExercises.length > 0 ? (
                <>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {selectedExercises.map((id) => {
                      const exercise = exercises.find((e) => e.id === id);
                      if (!exercise) return null;
                      return (
                        <div
                          key={id}
                          className="p-3 border rounded-lg flex items-center justify-between gap-2"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{exercise.name}</p>
                            <p className="text-xs text-muted-foreground">{exercise.type}</p>
                          </div>
                          <button
                            onClick={() => toggleExercise(id)}
                            className="text-xs text-destructive hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <Button className="w-full gap-2" data-testid="button-save-routine">
                    <Save className="h-4 w-4" />
                    Save Routine ({selectedExercises.length} exercises)
                  </Button>
                </>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No exercises selected yet. Add exercises from the library to build your
                  routine.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
