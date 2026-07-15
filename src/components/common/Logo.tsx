import { BrainCircuit } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">
        <BrainCircuit className="h-5 w-5 text-white" />
      </div>

      <div>
        <h1 className="text-lg font-bold">
          {siteConfig.name}
        </h1>

        <p className="text-xs text-muted-foreground">
          AI Copilot
        </p>
      </div>
    </div>
  );
}