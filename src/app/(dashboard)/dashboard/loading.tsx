export default function DashboardLoading() {
  return (
    <div role="status" className="animate-pulse space-y-6">
      <span className="sr-only">Loading projects…</span>
      <div className="h-8 w-32 rounded-md bg-muted" />
      <div className="h-28 rounded-lg bg-muted" />
      <div className="h-11 rounded-md bg-muted" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-72 rounded-lg bg-muted" />
        ))}
      </div>
    </div>
  );
}
