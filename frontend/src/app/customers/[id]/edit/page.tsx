import { notFound, redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import CustomerForm from "@/components/customers/CustomerForm";
import { updateCustomerAction } from "@/lib/actions/customers";
import { ApiError, getCustomerRequest } from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";

export const instant = false;

export default async function EditCustomerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [user, token, { id }] = await Promise.all([
    getCurrentUser(),
    getToken(),
    params,
  ]);
  if (!user || !token) redirect("/login");

  let customer;
  try {
    customer = await getCustomerRequest(token, id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <section className="mx-auto w-full max-w-5xl">
        <AppHeader user={user} />
        <div className="mx-auto mt-6 w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Customer edit</h2>
          <CustomerForm
            action={updateCustomerAction.bind(null, customer.id)}
            customer={customer}
            submitLabel="Save korun"
          />
        </div>
      </section>
    </main>
  );
}