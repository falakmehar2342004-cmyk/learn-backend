import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Building2, Banknote, CalendarDays } from "lucide-react";
import api, { getErrorMessage } from "../../api";
import Loading from "../../components/Loading";
import Notice from "../../components/Notice";
import StatusBadge from "../../components/StatusBadge";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/jobs/${id}`).then(({ data }) => setJob(data.job || data))
      .catch(err => setError(getErrorMessage(err))).finally(() => setLoading(false));
  }, [id]);

  const apply = async () => {
    setBusy(true); setError(""); setMessage("");
    try {
      const { data } = await api.post("/applications", { job: job._id });
      setMessage(data.message || "Application submitted successfully.");
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setBusy(false); }
  };

  if (loading) return <Loading />;
  if (!job) return <div className="space-y-4"><Notice>{error || "Job not found."}</Notice><Link to="/jobs" className="btn-secondary"><ArrowLeft size={16} /> Back to jobs</Link></div>;

  return <div className="mx-auto max-w-4xl space-y-6">
    <Link to="/jobs" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-700"><ArrowLeft size={16} /> Back to jobs</Link>
    <Notice type="success">{message}</Notice><Notice>{error}</Notice>
    <section className="card p-7 sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-3"><span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">{job.category?.name || "Opportunity"}</span><StatusBadge status={job.status} /></div>
      <h1 className="mt-5 text-3xl font-black text-slate-900">{job.title}</h1>
      <p className="mt-2 flex items-center gap-2 text-slate-600"><Building2 size={17} />{job.company}</p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-y border-slate-100 py-5 text-sm text-slate-500">
        <span className="flex items-center gap-2"><MapPin size={16} />{job.location}</span>
        <span className="flex items-center gap-2"><Banknote size={16} />{job.salary || "Not specified"}</span>
        <span className="flex items-center gap-2"><CalendarDays size={16} />{job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "Recently posted"}</span>
      </div>
      <h2 className="mt-7 text-lg font-bold text-slate-900">Job description</h2>
      <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">{job.description}</p>
      <button onClick={apply} disabled={busy || job.status !== "Open"} className="btn-primary mt-8">{busy ? "Submitting..." : job.status === "Open" ? "Apply for this job" : "Applications closed"}</button>
    </section>
  </div>;
}
