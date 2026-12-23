export function LoadingSkeleton() {
  return (
    <div role="status" className="mx-auto grid max-w-page gap-4 px-4 py-12 sm:grid-cols-3">
      <span className="sr-only">Loading</span>
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-56 animate-pulse rounded-lg bg-secondary" />
      ))}
    </div>
  );
}
