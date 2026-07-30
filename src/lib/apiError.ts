interface ApiErrorBody {
  detail?:
    | string
    | {
        error?: string;
        reason?: string;
      };
}

export class ApiError extends Error {
  status: number;
  body?: ApiErrorBody;

  constructor(status: number, message: string, body?: ApiErrorBody) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }

  /** True when the backend blocked this because the user is on the
   * Free plan and hit a limit or a Pro-only feature. Every gated
   * route (workflow start, PDF export, AI suggestions) returns 402
   * with this same shape. */
  get isUpgradeRequired() {
    return this.status === 402;
  }

  get upgradeReason(): string | undefined {
    const detail = this.body?.detail;
    return typeof detail === "object" ? detail.reason : undefined;
  }
}

/** Throws an ApiError if the response isn't ok, extracting whatever
 * detail message the backend sent. Call this instead of manually
 * checking `response.ok` so every service function reports failures
 * the same way. */
export async function assertOk(
  response: Response,
  fallbackMessage: string,
): Promise<Response> {
  if (response.ok) return response;

  let body: ApiErrorBody | undefined;
  try {
    body = await response.clone().json();
  } catch {
    // response wasn't JSON (e.g. an HTML error page) -- fine, body
    // just stays undefined.
  }

  const detail = body?.detail;
  const message =
    (typeof detail === "string" ? detail : undefined) ||
    (typeof detail === "object" ? detail.reason : undefined) ||
    fallbackMessage;

  throw new ApiError(response.status, message, body);
}
