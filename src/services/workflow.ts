import { authFetch } from "@/lib/authFetch";

/*
|--------------------------------------------------------------------------
| Old Workflow Response
|--------------------------------------------------------------------------
*/

export interface WorkflowResponse {
  project_id: number;
  project_title: string;
  description: string;
  planner: any;
  research: any;
  judge: any;
  pitch: any;
}

/*
|--------------------------------------------------------------------------
| New Realtime Workflow Response
|--------------------------------------------------------------------------
*/

export interface StartWorkflowResponse {
  status: string;
  workflow_id: string;
}

/*
|--------------------------------------------------------------------------
| Existing Endpoint
|--------------------------------------------------------------------------
| KEEP THIS UNTIL WE FINISH THE MIGRATION
*/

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

/*
|--------------------------------------------------------------------------
| New Realtime Endpoint
|--------------------------------------------------------------------------
*/

export async function startWorkflow(
  idea: string,
  userId: string
): Promise<StartWorkflowResponse> {

  const response = await authFetch(
    "/workflow/start",
    {
      method: "POST",
      body: JSON.stringify({
        idea,
        user_id: userId,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to start workflow");
  }

  return response.json();
}