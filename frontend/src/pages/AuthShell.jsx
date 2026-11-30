import { BriefcaseBusiness, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900 p-12 text-white lg:flex">
        <Link to="/" className="flex items-center gap-3 text-xl font-extrabold"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15"><BriefcaseBusiness /></span>JobConnect</Link>
        <div className="max-w-lg">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-brand-50"><ShieldCheck size={16} /> A smarter way to hire and get hired</div>
          <h1 className="text-5xl font-black leading-tight">Find the work that moves you forward.</h1>
          <p className="mt-5 text-lg leading-8 text-brand-100">Discover opportunities, manage applications, and build your next chapter with JobConnect.</p>
        </div>
        <p className="text-sm text-brand-100/70">© {new Date().getFullYear()} JobConnect</p>
      </section>
      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-10 flex items-center gap-2 text-lg font-extrabold text-slate-900 lg:hidden"><BriefcaseBusiness className="text-brand-700" />JobConnect</Link>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">{title}</h2>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>}
        </div>
      </section>
    </div>
  );
}
