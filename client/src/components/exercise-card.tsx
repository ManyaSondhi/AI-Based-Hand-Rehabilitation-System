import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Plus } from "lucide-react";
import type { Exercise } from "@shared/schema";

interface ExerciseCardProps {
  exercise: Exercise;
  onAdd?: () => void;
  isSelected?: boolean;
}

export function ExerciseCard({ exercise, onAdd, isSelected }: ExerciseCardProps) {
  const difficultyColors = {
    easy: "bg-chart-2 text-primary-foreground",
    medium: "bg-chart-4 text-primary-foreground",
    hard: "bg-destructive text-destructive-foreground",
  };

  return (
    <Card
      className={`hover-elevate transition-all ${isSelected ? "ring-2 ring-primary" : ""}`}
      data-testid={`card-exercise-${exercise.id}`}
    >
      <CardHeader className="space-y-2 pb-3">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="font-semibold text-base flex-1"
            data-testid={`text-exercise-name-${exercise.id}`}
          >
            {exercise.name}
          </h3>
          <Badge
            variant="default"
            className={difficultyColors[exercise.difficulty as keyof typeof difficultyColors]}
          >
            {exercise.difficulty}
          </Badge>
        </div>
        <Badge variant="secondary" className="w-fit text-xs">
          {exercise.type}
        </Badge>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3">{exercise.description}</p>
        <div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{exercise.duration} minutes</span>
        </div>
      </CardContent>

      {onAdd && (
        <CardFooter className="pt-3">
          <Button
            variant={isSelected ? "secondary" : "default"}
            size="sm"
            className="w-full gap-2"
            onClick={onAdd}
            data-testid={`button-add-exercise-${exercise.id}`}
          >
            <Plus className="h-4 w-4" />
            {isSelected ? "Selected" : "Add to Routine"}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
