import API_URL from "@/lib/api";

export interface WorkflowResponse {
  project_id: string;
  project_title: string;
  description: string;
  planner: any;
  research: any;
  judge: any;
  pitch: any;
}

export async function buildProject(
  idea: string
): Promise<WorkflowResponse> {

  const response = await fetch(`${API_URL}/workflow`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      idea,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to build project");
  }

  return response.json();
}