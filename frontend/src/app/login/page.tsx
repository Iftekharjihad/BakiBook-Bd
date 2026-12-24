export const instant = false;
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";
import { getCurrentUser } from "@/lib/auth";

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <AuthShell
      title="Abar shagotom!"
      subtitle="Apnar dokaner hisabe login korun."
      footer={
        <>
          <p className="mt-5 text-center text-sm">
            <Link
              href="/forgot-password"
              className="font-semibold text-emerald-700 transition hover:text-emerald-900 hover:underline"
            >
              Password bhule gechen?
            </Link>
          </p>
          <p className="mt-3 text-center text-sm text-slate-500">
            Account nai?{" "}
            <Link
              href="/register"
              className="font-bold text-emerald-700 transition hover:text-emerald-900 hover:underline"
            >
              Account khulun
            </Link>
          </p>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
