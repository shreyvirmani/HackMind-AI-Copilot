"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { ApiError } from "@/lib/apiError";

/**
 * Call `handleApiError(err)` from any catch block. If it was an
 * upgrade-required (402) response, shows a consistent "Upgrade to
 * Pro" toast with a button that takes the user to /pricing. For any
 * other error, shows a plain error toast. Returns true if it was an
 * upgrade-required error, so callers can skip their own generic
 * error handling in that case.
 */
export function useApiErrorHandler() {
  const router = useRouter();

  function handleApiError(
    err: unknown,
    fallbackMessage = "Something went wrong. Please try again.",
  ): boolean {
    if (err instanceof ApiError && err.isUpgradeRequired) {
      toast.error(err.upgradeReason || "Upgrade to Pro to continue.", {
        action: {
          label: "Upgrade",
          onClick: () => router.push("/pricing"),
        },
      });
      return true;
    }

    console.error(err);
    toast.error(err instanceof Error ? err.message : fallbackMessage);
    return false;
  }

  return { handleApiError };
}
