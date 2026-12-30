export default function ProjectLoading() {
  return (
    <div role="status" className="animate-pulse space-y-6">
      <span className="sr-only">Loading project…</span>
      <div className="h-5 w-32 rounded-md bg-muted" />
      <div className="h-20 max-w-2xl rounded-md bg-muted" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="h-80 rounded-lg bg-muted lg:col-span-2" />
        <div className="h-80 rounded-lg bg-muted" />
      </div>
    </div>
  );
}
