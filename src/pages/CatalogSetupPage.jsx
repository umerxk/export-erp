import { useEffect, useState } from "react";
import { api } from "../lib/api";

const initialCategory = { name: "", description: "" };
const initialGroup = { category_id: "", name: "", description: "", image_url: "" };

export default function CatalogSetupPage() {
  const [categories, setCategories] = useState([]);
  const [groups, setGroups] = useState([]);
  const [categoryForm, setCategoryForm] = useState(initialCategory);
  const [groupForm, setGroupForm] = useState(initialGroup);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadData() {
    const [categoryData, groupData] = await Promise.all([api("/api/categories"), api("/api/product-groups")]);
    setCategories(categoryData);
    setGroups(groupData);
  }

  useEffect(() => {
    loadData().catch((err) => setError(err.message));
  }, []);

  async function createCategory(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    try {
      await api("/api/categories", { method: "POST", body: JSON.stringify(categoryForm) });
      setCategoryForm(initialCategory);
      await loadData();
      setSuccess("Category created.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function createGroup(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    try {
      await api("/api/product-groups", { method: "POST", body: JSON.stringify(groupForm) });
      setGroupForm(initialGroup);
      await loadData();
      setSuccess("Group created.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="page-title">Catalog Setup</h1>
        <p className="page-subtitle">Create Categories first, then Groups under each category.</p>
      </div>

      {error && <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p>}
      {success && <p className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">{success}</p>}

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="card">
          <h2 className="mb-3 text-lg font-semibold text-white">1) Create Category</h2>
          <form onSubmit={createCategory} className="space-y-3">
            <div>
              <label className="label">Category Name</label>
              <input className="input" value={categoryForm.name} onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })} />
            </div>
            <div>
              <label className="label">Description</label>
              <textarea
                className="input"
                value={categoryForm.description}
                onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
              />
            </div>
            <button className="btn-primary">Add Category</button>
          </form>
        </section>

        <section className="card">
          <h2 className="mb-3 text-lg font-semibold text-white">2) Create Group</h2>
          <form onSubmit={createGroup} className="space-y-3">
            <div>
              <label className="label">Parent Category</label>
              <select className="input" value={groupForm.category_id} onChange={(e) => setGroupForm({ ...groupForm, category_id: e.target.value })}>
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Group Name</label>
              <input className="input" value={groupForm.name} onChange={(e) => setGroupForm({ ...groupForm, name: e.target.value })} />
            </div>
            <div>
              <label className="label">Description</label>
              <textarea className="input" value={groupForm.description} onChange={(e) => setGroupForm({ ...groupForm, description: e.target.value })} />
            </div>
            <button className="btn-primary">Add Group</button>
          </form>
        </section>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="card">
          <h3 className="mb-3 text-base font-semibold text-white">Categories</h3>
          <div className="overflow-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-slate-400">
                  <th className="px-2 py-2">#</th>
                  <th className="px-2 py-2">Name</th>
                  <th className="px-2 py-2">Description</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id} className="border-b border-white/10 text-slate-200">
                    <td className="px-2 py-2">{category.id}</td>
                    <td className="px-2 py-2">{category.name}</td>
                    <td className="px-2 py-2">{category.description || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <h3 className="mb-3 text-base font-semibold text-white">Groups</h3>
          <div className="overflow-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-slate-400">
                  <th className="px-2 py-2">#</th>
                  <th className="px-2 py-2">Category</th>
                  <th className="px-2 py-2">Group</th>
                </tr>
              </thead>
              <tbody>
                {groups.map((group) => (
                  <tr key={group.id} className="border-b border-white/10 text-slate-200">
                    <td className="px-2 py-2">{group.id}</td>
                    <td className="px-2 py-2">{group.category_name || "-"}</td>
                    <td className="px-2 py-2">{group.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
