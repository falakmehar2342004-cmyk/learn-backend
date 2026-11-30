const styles = {
  Open: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Closed: "bg-slate-100 text-slate-600 ring-slate-200",
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  Shortlisted: "bg-sky-50 text-sky-700 ring-sky-200",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
};
export default function StatusBadge({ status }) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${styles[status] || "bg-slate-100 text-slate-600 ring-slate-200"}`}>{status || "—"}</span>;
}
