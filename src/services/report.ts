import { authFetch } from "@/lib/authFetch";
import { assertOk } from "@/lib/apiError";

/**
 * Downloads the premium PDF report for a project and triggers a
 * browser save. Throws ApiError(402) if the user is on the Free plan
 * -- PDF export is Pro-only -- so callers should catch that and show
 * an upgrade prompt (see useApiErrorHandler).
 */
export async function downloadReport(projectId: number, projectTitle?: string) {
  const response = await authFetch(`/projects/${projectId}/pdf`, {
    method: "GET",
  });

  await assertOk(response, "Failed to generate report");

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `${projectTitle || "HackMind-AI-Report"}.pdf`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(url);
}
