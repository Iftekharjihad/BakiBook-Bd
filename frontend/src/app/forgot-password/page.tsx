import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const instant = false;

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Password bhule gechen?"
      subtitle="Email din, reset link pathiye dibo."
      footer={
        <p className="mt-6 text-center text-sm text-slate-500">
          Mone poreche?{" "}
          <Link
            href="/login"
            className="font-bold text-emerald-700 transition hover:text-emerald-900 hover:underline"
          >
            Login korun
          </Link>
        </p>
      }
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
