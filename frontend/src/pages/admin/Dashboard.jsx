import { useEffect, useState } from "react";
import { BriefcaseBusiness, Users, ClipboardList, DoorOpen } from "lucide-react";
import api, { getErrorMessage } from "../../api";
import Loading from "../../components/Loading";
import Notice from "../../components/Notice";

const cards = [
  { key: "totalJobs", label: "Total jobs", icon: BriefcaseBusiness, tone: "bg-sky-50 text-sky-700" },
  { key: "totalApplications", label: "Applications", icon: ClipboardList, tone: "bg-violet-50 text-violet-700" },
  { key: "totalCandidates", label: "Candidates", icon: Users, tone: "bg-amber-50 text-amber-700" },
  { key: "totalOpenJobs", label: "Open jobs", icon: DoorOpen, tone: "bg-emerald-50 text-emerald-700" },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    api.get("/admin/dashboard").then(({ data }) => setStats(data.dashboard || data))
      .catch(err => setError(getErrorMessage(err))).finally(() => setLoading(false));
  }, []);
  if (loading) return <Loading label="Loading dashboard..." />;
  return <div className="space-y-7">
    <div><p className="text-sm font-semibold text-brand-700">Overview</p><h1 className="mt-1 text-3xl font-black text-slate-900">Admin dashboard</h1><p className="mt-2 text-sm text-slate-500">A snapshot of your recruitment activity.</p></div>
    <Notice>{error}</Notice>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(({ key, label, icon: Icon, tone }) => <div key={key} className="card"><div className="flex items-center justify-between"><span className="text-sm font-medium text-slate-500">{label}</span><span className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}><Icon size={20} /></span></div><p className="mt-5 text-3xl font-black text-slate-900">{stats?.[key] ?? 0}</p><p className="mt-1 text-xs text-slate-400">Current database total</p></div>)}</div>
    <div className="card bg-gradient-to-r from-brand-900 to-brand-700 text-white"><h2 className="text-xl font-bold">Welcome to JobConnect Admin</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-brand-50">Manage job opportunities, organize categories, and review candidate applications from one place.</p></div>
  </div>;
}
