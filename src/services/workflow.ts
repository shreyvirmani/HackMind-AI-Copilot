import { authFetch } from "@/lib/authFetch";

export interface WorkflowResponse {
  project_id: number;
  project_title: string;
  description: string;
  planner: any;
  research: any;
  judge: any;
  pitch: any;
}

export async function buildProject(
  idea: string,
  userId: string
): Promise<WorkflowResponse> {

  const response = await authFetch(
    "/workflow",
    {
      method: "POST",
      body: JSON.stringify({
        idea,
        user_id: userId,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to build project");
  }

  return response.json();
}