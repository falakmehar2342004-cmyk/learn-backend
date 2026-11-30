import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import api, { getErrorMessage } from "../../api";
import Loading from "../../components/Loading";
import Notice from "../../components/Notice";
import StatusBadge from "../../components/StatusBadge";

const emptyForm = { title: "", company: "", location: "", salary: "", description: "", category: "", status: "Open" };

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = async () => {
    const [j, c] = await Promise.all([api.get("/jobs"), api.get("/categories")]);
    setJobs(j.data.jobs || []); setCategories(c.data.categories || []);
  };
  useEffect(() => { load().catch(err => setError(getErrorMessage(err))).finally(() => setLoading(false)); }, []);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setShowForm(true); setError(""); setSuccess(""); };
  const openEdit = (job) => {
    setEditing(job._id);
    setForm({ title: job.title || "", company: job.company || "", location: job.location || "", salary: job.salary || "", description: job.description || "", category: job.category?._id || job.category || "", status: job.status || "Open" });
    setShowForm(true); setError(""); setSuccess("");
  };
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError(""); setSuccess("");
    try {
      if (editing) await api.put(`/jobs/${editing}`, form);
      else await api.post("/jobs", form);
      await load(); setShowForm(false); setSuccess(editing ? "Job updated successfully." : "Job created successfully.");
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setBusy(false); }
  };
  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    setError(""); setSuccess("");
    try { await api.delete(`/jobs/${id}`); await load(); setSuccess("Job deleted successfully."); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  if (loading) return <Loading />;
  return <div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold text-brand-700">Administration</p><h1 className="mt-1 text-3xl font-black text-slate-900">Manage jobs</h1><p className="mt-2 text-sm text-slate-500">Create, update and remove job opportunities.</p></div><button onClick={openCreate} className="btn-primary"><Plus size={17} /> Add job</button></div>
    <Notice>{error}</Notice><Notice type="success">{success}</Notice>
    {showForm && <div className="card">
      <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-bold">{editing ? "Edit job" : "Create a job"}</h2><button onClick={() => setShowForm(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={18} /></button></div>
      <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
        <div><label className="field-label">Job title</label><input className="field" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></div>
        <div><label className="field-label">Company</label><input className="field" required value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} /></div>
        <div><label className="field-label">Location</label><input className="field" required value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} /></div>
        <div><label className="field-label">Salary</label><input className="field" value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} placeholder="e.g. 80,000 - 120,000" /></div>
        <div><label className="field-label">Category</label><select className="field" required value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option value="">Select category</option>{categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}</select></div>
        <div><label className="field-label">Status</label><select className="field" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option>Open</option><option>Closed</option></select></div>
        <div className="md:col-span-2"><label className="field-label">Description</label><textarea className="field min-h-32" required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
        <div className="flex gap-3 md:col-span-2"><button className="btn-primary" disabled={busy}>{busy ? "Saving..." : editing ? "Save changes" : "Create job"}</button><button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button></div>
      </form>
    </div>}
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="overflow-x-auto"><table className="min-w-full text-left text-sm"><thead className="bg-brand-800 text-xs uppercase tracking-wider text-white"><tr><th className="px-5 py-4">Job</th><th className="px-5 py-4">Category</th><th className="px-5 py-4">Location</th><th className="px-5 py-4">Status</th><th className="px-5 py-4 text-right">Actions</th></tr></thead><tbody className="divide-y divide-slate-100">{jobs.map(job => <tr key={job._id} className="hover:bg-slate-50"><td className="px-5 py-4"><p className="font-semibold text-slate-900">{job.title}</p><p className="mt-1 text-xs text-slate-500">{job.company}</p></td><td className="px-5 py-4 text-slate-600">{job.category?.name || "—"}</td><td className="px-5 py-4 text-slate-600">{job.location}</td><td className="px-5 py-4"><StatusBadge status={job.status} /></td><td className="px-5 py-4"><div className="flex justify-end gap-2"><button title="Edit" onClick={() => openEdit(job)} className="rounded-lg p-2 text-slate-500 hover:bg-brand-50 hover:text-brand-700"><Pencil size={16} /></button><button title="Delete" onClick={() => remove(job._id)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700"><Trash2 size={16} /></button></div></td></tr>)}</tbody></table></div>{jobs.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No jobs have been created yet.</p>}</div>
  </div>;
}
