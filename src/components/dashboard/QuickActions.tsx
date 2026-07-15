import { Button } from "@/components/ui/button";

export default function QuickActions() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <h2 className="text-xl font-semibold">
        Quick Actions
      </h2>

      <div className="mt-6 flex flex-wrap gap-4">
        <Button>Create Project</Button>

        <Button variant="secondary">
          Open Workspace
        </Button>

        <Button variant="outline">
          Browse Templates
        </Button>
      </div>
    </div>
  );
}