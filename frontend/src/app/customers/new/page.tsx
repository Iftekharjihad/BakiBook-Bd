import { redirect } from "next/navigation";
import AppFooter from "@/components/AppFooter";
import AppHeader from "@/components/AppHeader";
import PageHeader from "@/components/PageHeader";
import CustomerForm from "@/components/customers/CustomerForm";
import { createCustomerAction } from "@/lib/actions/customers";
import { getCurrentUser } from "@/lib/auth";

export const instant = false;

export default async function NewCustomerPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <>
      <AppHeader user={user} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
        <div className="bb-card bb-fade-up mx-auto mt-6 w-full max-w-lg !p-7 sm:!p-8">
          <PageHeader title="Notun customer" subtitle="Naam, mobile ar opening baki diye khata khulun." />
          <div className="mt-6">
          <CustomerForm action={createCustomerAction} submitLabel="Customer add korun" />
          </div>
        </div>
      </main>
      <AppFooter />
    </>
  );
}
