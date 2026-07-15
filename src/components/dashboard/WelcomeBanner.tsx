import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export default function WelcomeBanner() {
  return (
    <div className="rounded-2xl border border-border bg-card p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground">
            Welcome back 👋
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            HackMind AI Copilot
          </h1>

          <p className="mt-3 max-w-xl text-muted-foreground">
            Build better hackathon projects with AI-powered planning,
            architecture, coding assistance and deployment.
          </p>
        </div>

        <Button size="lg">
          <Sparkles className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>
    </div>
  );
}