
import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, Check, X } from "lucide-react";
import api, { getErrorMessage } from "../../api";
import Loading from "../../components/Loading";
import Notice from "../../components/Notice";

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = async () => {
    const { data } = await api.get("/categories");
    setCategories(data.categories || []);
  };

  useEffect(() => {
    load()
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  // Create category
  const create = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setSuccess("");

    try {
      await api.post("/categories", { name });
      setName("");
      await load();
      setSuccess("Category created successfully.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  // Start editing
  const startEdit = (category) => {
    setEditId(category._id);
    setEditName(category.name);
    setError("");
    setSuccess("");
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
  };

  // Update category
  const update = async (e, id) => {
    e.preventDefault();

    if (!editName.trim()) {
      setError("Category name is required.");
      return;
    }

    setBusy(true);
    setError("");
    setSuccess("");

    try {
      await api.put(`/categories/${id}`, {
        name: editName.trim(),
      });

      cancelEdit();
      await load();
      setSuccess("Category updated successfully.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  // Delete category
  const remove = async (id) => {
    if (
      !window.confirm(
        "Delete this category? Make sure no existing job depends on it."
      )
    ) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      await api.delete(`/categories/${id}`);
      await load();
      setSuccess("Category deleted successfully.");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <p className="text-sm font-semibold text-brand-700">
          Administration
        </p>

        <h1 className="mt-1 text-3xl font-black text-slate-900">
          Categories
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Organize jobs so candidates can find relevant opportunities.
        </p>
      </div>

      <Notice>{error}</Notice>
      <Notice type="success">{success}</Notice>

      {/* Add Category */}
      <form
        onSubmit={create}
        className="card flex flex-col gap-3 sm:flex-row"
      >
        <div className="flex-1">
          <label className="field-label">New category name</label>

          <input
            className="field"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Software Engineering"
          />
        </div>

        <button
          className="btn-primary self-end"
          disabled={busy}
        >
          <Plus size={17} />
          {busy ? "Adding..." : "Add category"}
        </button>
      </form>

      {/* Categories List */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category._id}
            className="card flex items-center justify-between gap-3"
          >
            {editId === category._id ? (
              /* Edit Mode */
              <form
                onSubmit={(e) => update(e, category._id)}
                className="flex w-full items-center gap-2"
              >
                <input
                  className="field min-w-0 flex-1"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  autoFocus
                  required
                />

                <button
                  type="submit"
                  disabled={busy}
                  title="Save changes"
                  className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                >
                  <Check size={18} />
                </button>

                <button
                  type="button"
                  onClick={cancelEdit}
                  disabled={busy}
                  title="Cancel"
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </form>
            ) : (
              /* Normal Mode */
              <>
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900">
                    {category.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Job category
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => startEdit(category)}
                    title="Edit category"
                    className="rounded-lg p-2 text-slate-400 hover:bg-brand-50 hover:text-brand-700"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => remove(category._id)}
                    title="Delete category"
                    className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {categories.length === 0 && (
        <div className="card text-center text-sm text-slate-500">
          No categories created yet.
        </div>
      )}
    </div>
  );
}
