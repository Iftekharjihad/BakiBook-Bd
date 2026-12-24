import { notFound, redirect } from "next/navigation";
import AppFooter from "@/components/AppFooter";
import AppHeader from "@/components/AppHeader";
import PageHeader from "@/components/PageHeader";
import ProductForm from "@/components/products/ProductForm";
import { updateProductAction } from "@/lib/actions/products";
import { ApiError, getProductRequest } from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";

export const instant = false;

export default async function EditProductPage({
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

  let product;
  try {
    product = await getProductRequest(token, id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }

  return (
    <>
      <AppHeader user={user} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
        <div className="bb-card bb-fade-up mx-auto mt-6 w-full max-w-lg !p-7 sm:!p-8">
          <PageHeader title="Product edit" subtitle="Product-er tottho update korun." />
          <div className="mt-6">
          <ProductForm
            action={updateProductAction.bind(null, product.id)}
            product={product}
            submitLabel="Save korun"
          />
          </div>
        </div>
      </main>
      <AppFooter />
    </>
  );
}
