
import { useEffect, useMemo, useState } from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
  Filter,
} from "lucide-react";

import api, { getErrorMessage } from "../../api";
import Loading from "../../components/Loading";
import Notice from "../../components/Notice";
import StatusBadge from "../../components/StatusBadge";

export default function ManageApplications() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = async () => {
    const { data } = await api.get("/applications");
    setItems(data.applications || []);
  };

  useEffect(() => {
    load()
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => ({
    total: items.length,
    pending: items.filter((item) => item.status === "Pending").length,
    shortlisted: items.filter((item) => item.status === "Shortlisted").length,
    rejected: items.filter((item) => item.status === "Rejected").length,
  }), [items]);

  const filteredItems = useMemo(() => {
    if (filter === "All") return items;
    return items.filter((item) => item.status === filter);
  }, [items, filter]);

  const changeStatus = async (id, status) => {
    setBusyId(id);
    setError("");
    setSuccess("");

    try {
      await api.patch(`/applications/${id}/status`, { status });
      await load();
      setSuccess(`Application marked as ${status}.`);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <Loading />;

  const stats = [
    {
      label: "Total Applications",
      value: counts.total,
      icon: ClipboardList,
      color: "text-brand-700",
      bg: "bg-brand-50",
    },
    {
      label: "Pending",
      value: counts.pending,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Shortlisted",
      value: counts.shortlisted,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Rejected",
      value: counts.rejected,
      icon: XCircle,
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm font-semibold text-brand-700">
          Administration
        </p>

        <h1 className="mt-1 text-3xl font-black text-slate-900">
          Applications
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Review candidates, check their applications and make hiring decisions.
        </p>
      </div>

      <Notice>{error}</Notice>
      <Notice type="success">{success}</Notice>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="card flex items-center gap-4"
            >
              <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                <Icon size={22} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  {stat.label}
                </p>

                <p className="mt-1 text-2xl font-black text-slate-900">
                  {stat.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter */}
      <div className="card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-bold text-slate-900">
            All Applications
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Review and manage candidate applications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Filter size={17} className="text-slate-400" />

          <select
            className="field sm:w-48"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Applications</option>
            <option value="Pending">Pending</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-[850px] w-full text-left text-sm">
            <thead className="bg-brand-800 text-xs uppercase tracking-wider text-white">
              <tr>
                <th className="px-5 py-4">Candidate</th>
                <th className="px-5 py-4">Job Details</th>
                <th className="px-5 py-4">Applied Date</th>
                <th className="px-5 py-4">Current Status</th>
                <th className="px-5 py-4">Decision</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredItems.map((item) => (
                <tr
                  key={item._id}
                  className="transition hover:bg-slate-50"
                >
                  {/* Candidate */}
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">
                      {item.candidate?.name || "Candidate"}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {item.candidate?.email || "—"}
                    </p>
                  </td>

                  {/* Job */}
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      {item.job?.title || "Job unavailable"}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {item.job?.company || "—"}
                    </p>
                  </td>

                  {/* Date */}
                  <td className="px-5 py-4 text-slate-500">
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString()
                      : "—"}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <StatusBadge status={item.status} />
                  </td>

                  {/* Decision */}
                  <td className="px-5 py-4">
                    <select
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-brand-600 disabled:opacity-50"
                      value={item.status}
                      disabled={busyId === item._id}
                      onChange={(e) =>
                        changeStatus(item._id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Rejected">Rejected</option>
                    </select>

                    {busyId === item._id && (
                      <p className="mt-1 text-xs text-slate-400">
                        Updating...
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredItems.length === 0 && (
          <div className="p-10 text-center">
            <ClipboardList
              size={32}
              className="mx-auto text-slate-300"
            />

            <p className="mt-3 font-semibold text-slate-700">
              No applications found
            </p>

            <p className="mt-1 text-sm text-slate-500">
              There are no applications in this status.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
