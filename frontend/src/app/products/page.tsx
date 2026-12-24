import Link from "next/link";
import { redirect } from "next/navigation";
import AppFooter from "@/components/AppFooter";
import AppHeader from "@/components/AppHeader";
import DeleteProductButton from "@/components/products/DeleteProductButton";
import PageHeader from "@/components/PageHeader";
import { getProductsRequest } from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { formatTaka } from "@/lib/format";

export const instant = false;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const [user, token, params] = await Promise.all([
    getCurrentUser(),
    getToken(),
    searchParams,
  ]);
  if (!user || !token) redirect("/login");

  const search = params.search?.trim() ?? "";
  const products = await getProductsRequest(token, search || undefined);
  const canDelete = user.role !== "Staff";

  return (
    <>
      <AppHeader user={user} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">

        <PageHeader
          title="Products"
          subtitle={`Mot ${products.length} ta product — baki entry-te select korle dam auto boshe jabe.`}
        />
        <div className="bb-card bb-fade-up mt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Product list</h2>
              <p className="mt-1 text-sm text-slate-500">
                Dokaner jinish ar dam sajiye rakhun.
              </p>
            </div>
            <Link
              href="/products/new"
              className="bb-btn-primary"
            >
              + Notun product
            </Link>
          </div>

          <form action="/products" className="mt-5 flex gap-2">
            <input
              name="search"
              type="search"
              defaultValue={search}
              placeholder="Product-er naam diye khujun"
              className="bb-input"
            />
            <button
              type="submit"
              className="bb-btn-dark px-5 py-3"
            >
              Khujun
            </button>
            {search && (
              <Link
                href="/products"
                className="bb-btn-secondary px-4 py-3"
              >
                Clear
              </Link>
            )}
          </form>

          {products.length === 0 ? (
            <div className="bb-empty mt-8">
              <p className="font-medium text-slate-800">
                {search
                  ? "Ei search-e kono product pawa jayni."
                  : "Ekhono kono product nai."}
              </p>
              {!search && (
                <Link
                  href="/products/new"
                  className="bb-btn-primary mt-4 px-5 py-3"
                >
                  Prothom product add korun
                </Link>
              )}
            </div>
          ) : (
            <ul className="mt-6 space-y-3">
              {products.map((product) => (
                <li
                  key={product.id}
                  className="bb-row flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-500 text-lg font-bold text-white shadow-sm">
                      {product.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{product.name}</p>
                      <span className="mt-2 inline-block rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-100">
                        {formatTaka(product.price)} / {product.unit}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href={`/products/${product.id}/edit`}
                      className="bb-btn-secondary"
                    >
                      Edit
                    </Link>
                    {canDelete && (
                      <DeleteProductButton
                        productId={product.id}
                        productName={product.name}
                      />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <AppFooter />
    </>
  );
}
