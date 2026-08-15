import { assertOk } from "@/lib/apiError";
import { authFetch } from "@/lib/authFetch";

export interface ProjectIdea {
  title: string;
  description: string;
  problem: string;
  solution: string;
  mvp_features: string[];
  tech_direction: string[];
}

export async function generateIdeas(context: string): Promise<ProjectIdea[]> {
  const response = await authFetch("/ideas/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ context }) });
  await assertOk(response, "Failed to generate ideas");
  const data = await response.json();
  return data.ideas ?? [];
}
