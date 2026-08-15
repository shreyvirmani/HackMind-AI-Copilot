import ResetPasswordForm from "./ResetPasswordForm";
import BackButton from "@/components/layout/BackButton";

export default function ResetPasswordPage() {
  return (
    <main className="relative min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="absolute left-6 top-6"><BackButton fallback="/login" /></div>
      <ResetPasswordForm />
    </main>
  );
}
