"use client";

import { useState } from "react";
import { toast } from "sonner";

import { createOrder, verifyPayment } from "@/services/subscription";
import { useAuth } from "@/providers/AuthProvider";

type PurchasablePlan = "pro" | "max";

const PLAN_LABELS: Record<PurchasablePlan, string> = {
  pro: "Pro",
  max: "Max",
};

interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayFailureResponse {
  error: {
    code: string;
    description: string;
    reason?: string;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: "payment.failed",
    handler: (response: RazorpayFailureResponse) => void,
  ) => void;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  order_id: string;
  name: string;
  description: string;
  prefill?: { email?: string };
  theme?: { color?: string };
  handler: (response: RazorpaySuccessResponse) => void;
  modal?: { ondismiss?: () => void };
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

const RAZORPAY_SCRIPT_SRC = "https://checkout.razorpay.com/v1/checkout.js";

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_SRC;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function useRazorpayCheckout(onSuccess?: () => void) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  async function startCheckout(plan: PurchasablePlan, months: number = 1) {
    try {
      setLoading(true);

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        toast.error(
          "Couldn't load the payment gateway. Check your connection and try again.",
        );
        return;
      }

      const order = await createOrder(plan, months);

      const razorpay = new window.Razorpay({
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        order_id: order.order_id,
        name: "HackMind AI",
        description: `${PLAN_LABELS[plan]} Plan \u2014 ${months} month${months > 1 ? "s" : ""}`,
        prefill: {
          email: user?.email,
        },
        theme: {
          color: "#2563EB",
        },
        handler: async (response: RazorpaySuccessResponse) => {
          try {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            toast.success(
              `Welcome to ${PLAN_LABELS[plan]}! All features are now unlocked.`,
            );
            onSuccess?.();
          } catch (err) {
            console.error(err);
            toast.error(
              "Payment succeeded but verification failed. Contact support with your payment ID: " +
                response.razorpay_payment_id,
            );
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      });

      razorpay.on("payment.failed", (response: RazorpayFailureResponse) => {
        console.error("Razorpay payment failed:", response.error);
        toast.error("Payment failed. Please try again.");
        setLoading(false);
      });

      razorpay.open();
    } catch (err) {
      console.error(err);
      toast.error("Couldn't start checkout. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return { startCheckout, loading };
}
