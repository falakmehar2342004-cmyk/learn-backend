
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import AuthShell from "./AuthShell";
import Notice from "../components/Notice";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      await register(form);

      // Registration ke baad Login page par bhejo
      navigate("/login", {
        replace: true,
        state: { registered: true },
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join JobConnect and start exploring opportunities."
      footer={
        <>
          Already registered?{" "}
          <Link
            className="font-semibold text-brand-700 hover:underline"
            to="/login"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-5">
        <Notice>{error}</Notice>

        <div>
          <label className="field-label">Full name</label>

          <input
            className="field"
            required
            minLength="2"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="field-label">Email address</label>

          <input
            className="field"
            type="email"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            placeholder="you@example.com"
          />
        </div>

        {/* Password */}
        <div>
          <label className="field-label">Password</label>

          <div className="relative">
            <input
              className="field pr-12"
              type={showPassword ? "text" : "password"}
              required
              minLength="6"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              placeholder="At least 6 characters"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>
        </div>

        <p className="text-xs leading-5 text-slate-500">
          Public registration creates a Candidate account.
          Admin accounts are managed securely on the backend.
        </p>

        <button className="btn-primary w-full" disabled={busy}>
          {busy ? "Creating account..." : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
}
