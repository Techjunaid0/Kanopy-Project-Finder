import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProjectNotFound() {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <h1 className="text-xl font-semibold">Project not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        It may have been removed, or the link may be incorrect.
      </p>
      <Button asChild className="mt-6">
        <Link href="/dashboard">View all projects</Link>
      </Button>
    </div>
  );
}
