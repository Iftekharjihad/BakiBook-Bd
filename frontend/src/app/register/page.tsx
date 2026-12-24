export const instant = false;
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";
import { getCurrentUser } from "@/lib/auth";

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <AuthShell
      title="Notun account khulun"
      subtitle="Ek minute-e apnar dokaner digital khata shuru korun."
      footer={
        <p className="mt-6 text-center text-sm text-slate-500">
          Account ache?{" "}
          <Link
            href="/login"
            className="font-bold text-emerald-700 transition hover:text-emerald-900 hover:underline"
          >
            Login korun
          </Link>
        </p>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
