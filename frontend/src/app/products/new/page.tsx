import { redirect } from "next/navigation";
import AppFooter from "@/components/AppFooter";
import AppHeader from "@/components/AppHeader";
import PageHeader from "@/components/PageHeader";
import ProductForm from "@/components/products/ProductForm";
import { createProductAction } from "@/lib/actions/products";
import { getCurrentUser } from "@/lib/auth";

export const instant = false;

export default async function NewProductPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <>
      <AppHeader user={user} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
        <div className="bb-card bb-fade-up mx-auto mt-6 w-full max-w-lg !p-7 sm:!p-8">
          <PageHeader title="Notun product" subtitle="Product-er naam, unit ar dam din." />
          <div className="mt-6">
          <ProductForm action={createProductAction} submitLabel="Product add korun" />
          </div>
        </div>
      </main>
      <AppFooter />
    </>
  );
}
