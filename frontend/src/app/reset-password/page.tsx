import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export const instant = false;

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; token?: string }>;
}) {
  const params = await searchParams;
  const email = params.email?.trim() ?? "";
  const token = params.token?.trim() ?? "";
  const linkValid = Boolean(email && token);

  return (
    <AuthShell
      title="Notun password set korun"
      subtitle="Shokto ekta password din, jeta mone thakbe."
      footer={
        <p className="mt-6 text-center text-sm text-slate-500">
          <Link
            href="/login"
            className="font-bold text-emerald-700 transition hover:text-emerald-900 hover:underline"
          >
            Login page-e firun
          </Link>
        </p>
      }
    >
      {linkValid ? (
        <ResetPasswordForm email={email} token={token} />
      ) : (
        <div className="space-y-4">
          <p className="bb-alert-error">
            Ei reset link ta valid na ba meyad shesh. Notun kore link nin.
          </p>
          <Link href="/forgot-password" className="bb-btn-primary w-full py-3">
            Notun reset link nin
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
