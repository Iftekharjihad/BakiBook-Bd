import { notFound, redirect } from "next/navigation";
import AppFooter from "@/components/AppFooter";
import AppHeader from "@/components/AppHeader";
import PageHeader from "@/components/PageHeader";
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
    <>
      <AppHeader user={user} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
        <div className="bb-card bb-fade-up mx-auto mt-6 w-full max-w-lg !p-7 sm:!p-8">
          <PageHeader title="Customer edit" subtitle="Customer-er tottho update korun." />
          <div className="mt-6">
          <CustomerForm
            action={updateCustomerAction.bind(null, customer.id)}
            customer={customer}
            submitLabel="Save korun"
          />
          </div>
        </div>
      </main>
      <AppFooter />
    </>
  );
}
