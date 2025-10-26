export function CardSkeleton() {
  return (
    <div className="h-64 bg-card rounded-lg border border-card-border animate-pulse">
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-muted" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-3 bg-muted rounded w-1/2" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-3 bg-muted rounded" />
          <div className="h-3 bg-muted rounded w-5/6" />
        </div>
      </div>
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="h-32 bg-card rounded-lg border border-card-border animate-pulse p-6">
      <div className="space-y-3">
        <div className="h-3 bg-muted rounded w-1/2" />
        <div className="h-8 bg-muted rounded w-1/3" />
        <div className="h-2 bg-muted rounded w-2/3" />
      </div>
    </div>
  );
}

export function ListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-20 bg-card rounded-lg border border-card-border animate-pulse" />
      ))}
    </div>
  );
}
