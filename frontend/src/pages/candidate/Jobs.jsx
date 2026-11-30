import { useEffect, useMemo, useState } from "react";
import { Search, MapPin, Building2, ArrowRight, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";
import api, { getErrorMessage } from "../../api";
import Loading from "../../components/Loading";
import Notice from "../../components/Notice";
import StatusBadge from "../../components/StatusBadge";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/jobs"), api.get("/categories")])
      .then(([jobRes, catRes]) => {
        setJobs(jobRes.data.jobs || []);
        setCategories(catRes.data.categories || []);
      })
      .catch(err => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => jobs.filter(job => {
    const titleMatch = job.title?.toLowerCase().includes(search.toLowerCase()) ||
      job.company?.toLowerCase().includes(search.toLowerCase()) ||
      job.location?.toLowerCase().includes(search.toLowerCase());
    const categoryId = job.category?._id || job.category;
    return titleMatch && (!category || categoryId === category);
  }), [jobs, search, category]);

  if (loading) return <Loading label="Loading opportunities..." />;
  return <div className="space-y-7">
    <div className="rounded-3xl bg-gradient-to-r from-brand-900 to-brand-700 p-7 text-white sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-[.18em] text-brand-100">Candidate portal</p>
      <h1 className="mt-3 max-w-2xl text-3xl font-black sm:text-4xl">Find a role where you can do your best work.</h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-brand-50">Explore open opportunities from companies looking for people like you.</p>
      <div className="mt-7 flex max-w-2xl flex-col gap-3 rounded-2xl bg-white p-3 sm:flex-row">
        <div className="flex flex-1 items-center gap-2 px-2 text-slate-500"><Search size={18} /><input className="w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-0" value={search} onChange={e => setSearch(e.target.value)} placeholder="Job title, company or location" /></div>
        <select className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none focus:border-brand-600" value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}</select>
      </div>
    </div>
    <Notice>{error}</Notice>
    <div className="flex items-end justify-between"><div><h2 className="text-2xl font-bold text-slate-900">Latest opportunities</h2><p className="mt-1 text-sm text-slate-500">{filtered.length} jobs found</p></div></div>
    {filtered.length === 0 ? <div className="card py-14 text-center"><BriefcaseBusiness className="mx-auto text-slate-300" size={36} /><p className="mt-3 font-semibold text-slate-700">No matching jobs found</p><p className="mt-1 text-sm text-slate-500">Try changing your search or category filter.</p></div> :
      <div className="grid gap-4 xl:grid-cols-2">{filtered.map(job => <article key={job._id} className="card transition hover:-translate-y-0.5 hover:shadow-soft">
        <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-brand-700">{job.category?.name || "Opportunity"}</p><h3 className="mt-2 text-lg font-bold text-slate-900">{job.title}</h3><p className="mt-1 flex items-center gap-2 text-sm text-slate-500"><Building2 size={15} />{job.company}</p></div><StatusBadge status={job.status} /></div>
        <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-500"><span className="flex items-center gap-1.5"><MapPin size={15} />{job.location}</span><span>{job.salary || "Salary not specified"}</span></div>
        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-xs text-slate-400">{job.createdAt ? new Date(job.createdAt).toLocaleDateString() : ""}</span><Link className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900" to={`/jobs/${job._id}`}>View details <ArrowRight size={16} /></Link></div>
      </article>)}</div>}
  </div>;
}
