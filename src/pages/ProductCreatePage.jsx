import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import FileUploadField from "../components/FileUploadField";
import { api } from "../lib/api";

const initialProduct = {
  category_id: "",
  group_id: "",
  sku: "",
  name: "",
  unit: "pcs",
  price: "",
  description: "",
};

export default function ProductCreatePage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [groups, setGroups] = useState([]);
  const [form, setForm] = useState(initialProduct);
  const [productImagePath, setProductImagePath] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const groupsForSelectedCategory = useMemo(() => {
    if (!form.category_id) return groups;
    return groups.filter((group) => String(group.category_id || "") === String(form.category_id));
  }, [groups, form.category_id]);

  useEffect(() => {
    (async () => {
      try {
        const [categoryData, groupData] = await Promise.all([api("/api/categories"), api("/api/product-groups")]);
        setCategories(categoryData);
        setGroups(groupData);
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  async function saveProduct(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await api("/api/products", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          category_id: form.category_id || null,
          group_id: form.group_id || null,
          price: Number(form.price || 0),
          primary_image_path: productImagePath || null,
        }),
      });
      setSuccess("Product created successfully.");
      setTimeout(() => navigate("/products"), 450);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="page-title">Add Product</h1>
        <p className="page-subtitle">Create a new product under Category -> Group hierarchy.</p>
      </div>

      {error && <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p>}
      {success && <p className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">{success}</p>}

      <section className="card">
        <form onSubmit={saveProduct} className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label className="label">Category</label>
            <select
              className="input"
              value={form.category_id}
              onChange={(event) => setForm({ ...form, category_id: event.target.value, group_id: "" })}
            >
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Group</label>
            <select className="input" value={form.group_id} onChange={(event) => setForm({ ...form, group_id: event.target.value })}>
              <option value="">Select group</option>
              {groupsForSelectedCategory.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Code / SKU</label>
            <input className="input" value={form.sku} onChange={(event) => setForm({ ...form, sku: event.target.value })} />
          </div>
          <div>
            <label className="label">Product Name</label>
            <input className="input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </div>
          <div>
            <label className="label">Unit</label>
            <input className="input" value={form.unit} onChange={(event) => setForm({ ...form, unit: event.target.value })} />
          </div>
          <div>
            <label className="label">Price</label>
            <input className="input" type="number" step="0.01" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="label">Description</label>
            <input className="input" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
          </div>
          <div className="md:col-span-2">
            <FileUploadField
              label="Product Image"
              accept="image/*"
              endpoint="/api/products/upload-image"
              fieldName="file"
              buttonText="Upload Product Image"
              value={productImagePath}
              onUploaded={(path) => {
                setProductImagePath(path);
                setSuccess("Product image uploaded.");
              }}
              onError={(message) => setError(message)}
            />
          </div>
          <div className="md:col-span-2 xl:col-span-4 flex gap-2">
            <button className="btn-primary" disabled={loading}>
              {loading ? "Saving..." : "Save Product"}
            </button>
            <button type="button" className="btn-muted" onClick={() => navigate("/products")}>
              Cancel
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
