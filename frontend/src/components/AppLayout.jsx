import { BriefcaseBusiness, LayoutDashboard, LogOut, Menu, UserRound, X, FolderKanban, ClipboardList } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const admin = user?.role === "Admin";
  const links = admin
    ? [
        { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
        { to: "/admin/jobs", label: "Manage Jobs", icon: BriefcaseBusiness },
        { to: "/admin/categories", label: "Categories", icon: FolderKanban },
        { to: "/admin/applications", label: "Applications", icon: ClipboardList },
      ]
    : [
        { to: "/jobs", label: "Browse Jobs", icon: BriefcaseBusiness },
        { to: "/my-applications", label: "My Applications", icon: ClipboardList },
      ];

  const signOut = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to={admin ? "/admin" : "/jobs"} className="flex items-center gap-2 font-extrabold tracking-tight text-slate-900">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-700 text-white"><BriefcaseBusiness size={19} /></span>
            <span>Job<span className="text-brand-700">Connect</span></span>
          </Link>
          <div className="hidden items-center gap-4 md:flex">
            <span className="text-sm text-slate-500">Hi, <strong className="text-slate-800">{user?.name || "User"}</strong></span>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">{user?.role}</span>
            <button onClick={signOut} className="btn-secondary"><LogOut size={16} /> Logout</button>
          </div>
          <button className="rounded-lg p-2 text-slate-700 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <div className="flex w-full">
        <aside className="hidden min-h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-slate-200 bg-white p-5 md:block">
          <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">{admin ? "Administration" : "Candidate Portal"}</p>
          <nav className="space-y-1">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}>
                <Icon size={18} /> {label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-8 rounded-2xl bg-brand-50 p-4">
            <p className="text-sm font-semibold text-brand-900">Your next opportunity starts here.</p>
            <p className="mt-1 text-xs leading-5 text-brand-800">Keep your profile ready and explore opportunities.</p>
          </div>
        </aside>
        {open && <div className="absolute inset-x-0 top-16 z-20 border-b bg-white p-4 shadow-lg md:hidden">
          <nav className="space-y-1">{links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}><Icon size={18} />{label}</NavLink>)}</nav>
          <button onClick={signOut} className="btn-secondary mt-3 w-full"><LogOut size={16} /> Logout</button>
        </div>}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} JobConnect. Built for better opportunities.</footer>
    </div>
  );
}
