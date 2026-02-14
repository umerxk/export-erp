import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, getApiBaseUrl } from "../lib/api";

export default function ProductsPage() {
  const [categories, setCategories] = useState([]);
  const [groups, setGroups] = useState([]);
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ category_id: "", group_id: "", q: "" });
  const [error, setError] = useState("");

  async function loadReferenceData() {
    const [categoryData, groupData] = await Promise.all([api("/api/categories"), api("/api/product-groups")]);
    setCategories(categoryData);
    setGroups(groupData);
  }

  async function loadProducts() {
    const params = new URLSearchParams();
    if (filters.group_id) params.set("group_id", filters.group_id);
    if (filters.category_id) params.set("category_id", filters.category_id);
    if (filters.q) params.set("q", filters.q);
    const path = params.toString() ? `/api/products?${params.toString()}` : "/api/products";
    const productData = await api(path);
    setProducts(productData);
  }

  useEffect(() => {
    (async () => {
      try {
        await loadReferenceData();
        await loadProducts();
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  useEffect(() => {
    loadProducts().catch((err) => setError(err.message));
  }, [filters.category_id, filters.group_id, filters.q]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
        <h1 className="page-title">Products</h1>
          <p className="page-subtitle">Products list with category/group filters and image preview.</p>
        </div>
        <Link to="/products/new" className="btn-primary">
          Add Product
        </Link>
      </div>

      {error && <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p>}

      <section className="card">
        <h2 className="mb-3 text-lg font-semibold text-white">Products List</h2>

        <div className="mb-3 grid gap-3 md:grid-cols-3">
          <select className="input" value={filters.category_id} onChange={(event) => setFilters({ ...filters, category_id: event.target.value, group_id: "" })}>
            <option value="">Filter by category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <select className="input" value={filters.group_id} onChange={(event) => setFilters({ ...filters, group_id: event.target.value })}>
            <option value="">Filter by group</option>
            {groups
              .filter((group) => !filters.category_id || String(group.category_id || "") === String(filters.category_id))
              .map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
          </select>
          <input
            className="input"
            placeholder="Search by name or code"
            value={filters.q}
            onChange={(event) => setFilters({ ...filters, q: event.target.value })}
          />
        </div>

        <div className="overflow-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-slate-400">
                <th className="px-2 py-2">Image</th>
                <th className="px-2 py-2">Code</th>
                <th className="px-2 py-2">Name</th>
                <th className="px-2 py-2">Category</th>
                <th className="px-2 py-2">Group</th>
                <th className="px-2 py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-white/10 text-slate-200">
                  <td className="px-2 py-2">
                    {product.primary_image_url ? (
                      <img
                        src={`${getApiBaseUrl()}${product.primary_image_url}`}
                        alt={product.name}
                        className="h-10 w-10 rounded-md border border-slate-700 object-cover"
                      />
                    ) : (
                      <span className="text-xs text-slate-500">No image</span>
                    )}
                  </td>
                  <td className="px-2 py-2">{product.sku}</td>
                  <td className="px-2 py-2">{product.name}</td>
                  <td className="px-2 py-2">{product.category_name || "-"}</td>
                  <td className="px-2 py-2">{product.group_name || "-"}</td>
                  <td className="px-2 py-2">{product.price}</td>
                </tr>
              ))}
              {!products.length && (
                <tr>
                  <td colSpan={6} className="px-2 py-4 text-center text-slate-400">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
