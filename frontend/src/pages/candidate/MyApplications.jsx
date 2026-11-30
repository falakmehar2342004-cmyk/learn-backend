import { useEffect, useState } from "react";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import api, { getErrorMessage } from "../../api";
import Loading from "../../components/Loading";
import Notice from "../../components/Notice";
import StatusBadge from "../../components/StatusBadge";

export default function MyApplications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    api.get("/applications/my").then(({ data }) => setItems(data.applications || []))
      .catch(err => setError(getErrorMessage(err))).finally(() => setLoading(false));
  }, []);
  if (loading) return <Loading />;
  return <div className="space-y-6">
    <div><p className="text-sm font-semibold text-brand-700">Candidate portal</p><h1 className="mt-1 text-3xl font-black text-slate-900">My applications</h1><p className="mt-2 text-sm text-slate-500">Track the progress of the jobs you have applied for.</p></div>
    <Notice>{error}</Notice>
    {items.length === 0 ? <div className="card py-14 text-center"><BriefcaseBusiness size={36} className="mx-auto text-slate-300" /><p className="mt-3 font-semibold text-slate-700">No applications yet</p><p className="mt-1 text-sm text-slate-500">Your submitted applications will appear here.</p></div> :
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="overflow-x-auto"><table className="min-w-full text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500"><tr><th className="px-5 py-4">Job</th><th className="px-5 py-4">Company</th><th className="px-5 py-4">Location</th><th className="px-5 py-4">Applied</th><th className="px-5 py-4">Status</th></tr></thead><tbody className="divide-y divide-slate-100">{items.map(item => <tr key={item._id}><td className="px-5 py-4 font-semibold text-slate-900">{item.job?.title || "Job unavailable"}</td><td className="px-5 py-4 text-slate-600">{item.job?.company || "—"}</td><td className="px-5 py-4 text-slate-600"><span className="inline-flex items-center gap-1"><MapPin size={14} />{item.job?.location || "—"}</span></td><td className="px-5 py-4 text-slate-500">{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "—"}</td><td className="px-5 py-4"><StatusBadge status={item.status} /></td></tr>)}</tbody></table></div></div>}
  </div>;
}
