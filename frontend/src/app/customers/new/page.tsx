import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import CustomerForm from "@/components/customers/CustomerForm";
import { createCustomerAction } from "@/lib/actions/customers";
import { getCurrentUser } from "@/lib/auth";

export const instant = false;

export default async function NewCustomerPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <section className="mx-auto w-full max-w-5xl">
        <AppHeader user={user} />
        <div className="mx-auto mt-6 w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Notun customer</h2>
          <CustomerForm action={createCustomerAction} submitLabel="Customer add korun" />
        </div>
      </section>
    </main>
  );
}