import { FormEvent, useState } from "react";
import { Lock, LogIn, Sparkles, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { isSupabaseConfigured, supabase, SUPABASE_PROJECT_URL } from "../lib/supabase";
import { RESORT } from "../data/resort";

interface AdminAuthGateProps {
  onAuthenticated: (mode: "supabase" | "demo", userEmail: string) => void;
}

export default function AdminAuthGate({ onAuthenticated }: AdminAuthGateProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!supabase || !isSupabaseConfigured) {
      setError(
        "Supabase anon key is not configured yet in .env.local. Paste VITE_SUPABASE_ANON_KEY or use Demo Preview Mode below."
      );
      return;
    }

    setLoading(true);
    try {
      const { data, error: authErr } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (authErr) {
        setError(authErr.message);
      } else if (data.user) {
        onAuthenticated("supabase", data.user.email || email);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E8DFD0] text-[#1F2A24] flex flex-col items-center justify-center p-6">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5C554C] hover:text-[#B47B2B] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Resort Website
      </Link>

      <div className="w-full max-w-md rounded-2xl dark-glass p-8 shadow-2xl">
        <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[#B47B2B]">
          <Lock className="h-3.5 w-3.5" /> Staff Console
        </div>
        <h1 className="mt-2 font-serif text-3xl font-light text-[#1F2A24]">
          {RESORT.shortName} Admin Login
        </h1>
        <p className="mt-1.5 text-xs text-[#5C554C]">
          Authenticate to manage bookings, enquiries, rooms, packages, dynamic pricing, and PDF quotations.
        </p>

        <div className="mt-4 rounded-xl border border-[#704E2A]/20 bg-[#E8DFD0]/80 px-3.5 py-2.5 text-[11px] text-[#3E463F]">
          <span className="font-medium text-[#B47B2B]">Supabase:</span>{" "}
          {isSupabaseConfigured ? "Connected" : "Awaiting anon key in .env.local"}
          <div className="mt-0.5 truncate text-[10px] text-[#5C554C]/70">
            {SUPABASE_PROJECT_URL}
          </div>
        </div>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C554C]">
              Admin Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@shrikrishnajungleresort.com"
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-4 py-2.5 text-sm text-[#1F2A24] outline-none focus:border-[#B47B2B]"
            />
          </label>
          <label className="block">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C554C]">
              Password
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-4 py-2.5 text-sm text-[#1F2A24] outline-none focus:border-[#B47B2B]"
            />
          </label>

          {error && (
            <p className="rounded-lg border border-[#BE123C]/35 bg-[#BE123C]/10 px-3 py-2 text-xs text-[#BE123C]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#B47B2B] px-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6EF] hover:bg-[#C45B3E] transition-colors disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" />
            {loading ? "Signing In..." : "Sign In with Supabase"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#5C554C]/50">
          <span className="h-px flex-1 bg-white/[0.08]" />
          OR
          <span className="h-px flex-1 bg-white/[0.08]" />
        </div>

        <button
          type="button"
          onClick={() => onAuthenticated("demo", "demo-preview@local")}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#B47B2B]/45 px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#B47B2B] hover:bg-[#B47B2B]/10 transition-colors"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Enter Local Demo / Preview Mode
        </button>
      </div>
    </div>
  );
}
