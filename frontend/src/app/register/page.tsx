export const instant = false;
import Link from "next/link";
import { redirect } from "next/navigation";
import RegisterForm from "@/components/auth/RegisterForm";
import { getCurrentUser } from "@/lib/auth";

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">BakiBook BD</h1>
        <p className="mb-6 mt-2 text-gray-600">Notun dokaner account khulun.</p>
        <RegisterForm />
        <p className="mt-6 text-center text-sm text-gray-600">
          Account ache?{" "}
          <Link href="/login" className="font-semibold text-green-700 hover:underline">
            Login korun
          </Link>
        </p>
      </section>
    </main>
  );
}