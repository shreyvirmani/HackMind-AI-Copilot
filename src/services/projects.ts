import { authFetch } from "@/lib/authFetch";

export interface Project {
  id: number;
  user_id?: string;

  project_title: string;
  idea: string;

  roadmap: any;
  research: any;
  judge: any;
  pitch_deck: any;

  overall_score: number;
  status: string;
  created_at: string;
}

export async function getProjects(): Promise<Project[]> {
  const response = await authFetch("/projects");

  if (!response.ok) {
    throw new Error("Failed to load projects");
  }

  return response.json();
}

export async function getProject(
  projectId: number
): Promise<Project> {

  const response = await authFetch(
    `/projects/${projectId}`
  );

  if (!response.ok) {
    throw new Error("Failed to load project");
  }

  return response.json();
}

export async function deleteProject(
  projectId: number
) {

  const response = await authFetch(
    `/projects/${projectId}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete project");
  }

  return response.json();
}