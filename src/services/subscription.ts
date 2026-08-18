import { authFetch } from "@/lib/authFetch";
import { assertOk } from "@/lib/apiError";

export type Plan = "free" | "pro" | "max";

export interface SubscriptionStatus {
  user_id: string;
  plan: Plan;
  status: "active" | "expired";
  expires_at: string | null;
  generations_used: number;
  generations_limit: number | null; // null = unlimited (Max)
  generations_period: "week";
  resets_at: string | null; // when the current weekly window resets
  saved_projects: number;
  is_pro: boolean; // true for Pro OR Max
  is_max: boolean; // true for Max only
  can_export_pdf: boolean;
  can_generate_ideas: boolean;
  can_generate_llm_prompt: boolean;
  can_apply_ai_suggestions: boolean;
  can_edit_projects: boolean;
  can_use_architecture_agent: boolean;
}

export async function getSubscription(): Promise<SubscriptionStatus> {
  const response = await authFetch("/subscription");
  await assertOk(response, "Failed to load subscription status");
  return response.json();
}

export interface CreateOrderResponse {
  order_id: string;
  amount: number; // paise
  currency: string;
  key: string;
  plan: "pro" | "max";
}

export async function createOrder(
  plan: "pro" | "max",
  months: number = 1,
): Promise<CreateOrderResponse> {
  const response = await authFetch("/payments/create-order", {
    method: "POST",
    body: JSON.stringify({ plan, months }),
  });
  await assertOk(response, "Failed to start checkout");
  return response.json();
}

export async function verifyPayment(params: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}): Promise<{ status: string; plan: string }> {
  const response = await authFetch("/payments/verify", {
    method: "POST",
    body: JSON.stringify(params),
  });
  await assertOk(response, "Payment verification failed");
  return response.json();
}
