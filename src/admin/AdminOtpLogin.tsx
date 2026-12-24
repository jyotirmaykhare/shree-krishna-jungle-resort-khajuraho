import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { isSupabaseConfigured, supabase, SUPABASE_PROJECT_URL } from "../lib/supabase";
import { RESORT } from "../data/resort";

type AuthChannel = "password" | "email" | "sms" | "whatsapp";

interface AdminOtpLoginProps {
  onAuthenticated: (mode: "supabase" | "demo", identity: string) => void;
}

export default function AdminOtpLogin({ onAuthenticated }: AdminOtpLoginProps) {
  const [channel, setChannel] = useState<AuthChannel>("email");
  const [email, setEmail] = useState("jyotirmaykhare@gmail.com");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("+919685032985");
  const [otpSent, setOtpSent] = useState(false);
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const startCooldown = (seconds: number) => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
    setCooldown(seconds);
    timerRef.current = window.setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handlePasswordLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!supabase || !isSupabaseConfigured) {
      setError(
        "VITE_SUPABASE_ANON_KEY is not set yet in .env.local. Paste your publishable key or use Local Dev Preview below."
      );
      return;
    }

    setLoading(true);
    try {
      const { data, error: authErr } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });
      if (authErr) throw authErr;
      if (data.user) {
        onAuthenticated("supabase", data.user.email || email.trim());
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!supabase || !isSupabaseConfigured) {
      setError(
        "VITE_SUPABASE_ANON_KEY is not set yet in .env.local. Paste your anon public key to send live OTPs, or use Local Dev Preview below."
      );
      return;
    }

    setLoading(true);
    try {
      if (channel === "email") {
        const { error: otpErr } = await supabase.auth.signInWithOtp({
          email: email.trim().toLowerCase(),
          options: { shouldCreateUser: false },
        });
        if (otpErr) throw otpErr;
        setOtpSent(true);
        setNotice(`A 6-digit OTP code has been sent to ${email.trim()}.`);
        startCooldown(60);
      } else if (channel === "sms" || channel === "whatsapp") {
        const normalizedPhone = phone.trim().startsWith("+")
          ? phone.trim()
          : `+${phone.trim()}`;
        const { error: otpErr } = await supabase.auth.signInWithOtp({
          phone: normalizedPhone,
          options: {
            channel,
            shouldCreateUser: false,
          },
        });
        if (otpErr) throw otpErr;
        setOtpSent(true);
        setNotice(
          `A 6-digit OTP has been sent via ${channel.toUpperCase()} to ${normalizedPhone}.`
        );
        startCooldown(60);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not send OTP.";
      const lower = msg.toLowerCase();
      if (lower.includes("signups not allowed")) {
        setError(
          "This account isn't registered in Supabase Auth yet. Add it in Supabase Dashboard → Authentication → Users → Add user (check 'Auto Confirm User'), then retry."
        );
      } else if (lower.includes("rate limit")) {
        setError(
          "Supabase's built-in email limit (~3–4/hour) was reached. Switch to the Password tab for instant live login, connect Custom SMTP in Supabase, or use Local Dev Preview below."
        );
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!supabase) return;

    setLoading(true);
    try {
      if (channel === "email") {
        const { data, error: verifyErr } = await supabase.auth.verifyOtp({
          email: email.trim().toLowerCase(),
          token: token.trim(),
          type: "email",
        });
        if (verifyErr) throw verifyErr;
        if (data.user) {
          onAuthenticated("supabase", data.user.email || email.trim());
        }
      } else {
        const normalizedPhone = phone.trim().startsWith("+")
          ? phone.trim()
          : `+${phone.trim()}`;
        const { data, error: verifyErr } = await supabase.auth.verifyOtp({
          phone: normalizedPhone,
          token: token.trim(),
          type: "sms",
        });
        if (verifyErr) throw verifyErr;
        if (data.user) {
          onAuthenticated("supabase", data.user.phone || normalizedPhone);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid or expired OTP.");
    } finally {
      setLoading(false);
    }
  };

  const switchChannel = (next: AuthChannel) => {
    setChannel(next);
    setOtpSent(false);
    setToken("");
    setError("");
    setNotice("");
  };

  return (
    <div className="min-h-screen bg-[#E8DFD0] text-[#1C261F] flex flex-col items-center justify-center p-6">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#53493E] hover:text-[#9E3B2B] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Resort Website
      </Link>

      <div className="w-full max-w-md rounded-2xl border border-[#704E2A]/25 bg-[#F3ECE0] p-8 shadow-[0_24px_60px_-24px_rgba(45,32,18,0.28)]">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9E3B2B]">
          <ShieldCheck className="h-3.5 w-3.5" /> Staff Authentication
        </div>
        <h1 className="mt-2 font-serif text-3xl font-light text-[#1C261F]">
          {RESORT.shortName} Admin Login
        </h1>
        <p className="mt-1.5 text-xs text-[#53493E]">
          Only active accounts listed in <code>staff_allowlist</code> can sign in and access{" "}
          <code>/admin</code>.
        </p>

        {/* Connection Indicator */}
        <div className="mt-4 rounded-xl border border-[#704E2A]/20 bg-[#DDD1BC]/65 px-3.5 py-2.5 text-[11px] text-[#3E463F]">
          <span className="font-semibold text-[#9C6B21]">Supabase:</span>{" "}
          {isSupabaseConfigured ? "Connected (Live Auth ready)" : "Awaiting anon key in .env.local"}
          <div className="mt-0.5 truncate text-[10px] text-[#53493E]">
            {SUPABASE_PROJECT_URL}
          </div>
        </div>

        {/* Channel Switcher */}
        <div className="mt-5 grid grid-cols-4 gap-1 rounded-xl border border-[#704E2A]/20 bg-[#E8DFD0] p-1">
          <button
            type="button"
            onClick={() => switchChannel("email")}
            className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 text-[10px] font-semibold uppercase tracking-[0.08em] transition-all duration-[180ms] ${
              channel === "email"
                ? "bg-[#0F766E] text-[#FAF6EF] shadow-sm"
                : "text-[#53493E] hover:text-[#0F766E]"
            }`}
          >
            <Mail className="h-3 w-3" /> OTP
          </button>
          <button
            type="button"
            onClick={() => switchChannel("password")}
            className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 text-[10px] font-semibold uppercase tracking-[0.08em] transition-all duration-[180ms] ${
              channel === "password"
                ? "bg-[#9E3B2B] text-[#FAF6EF] shadow-sm"
                : "text-[#53493E] hover:text-[#9E3B2B]"
            }`}
          >
            <Lock className="h-3 w-3" /> Pass
          </button>
          <button
            type="button"
            onClick={() => switchChannel("sms")}
            className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 text-[10px] font-semibold uppercase tracking-[0.08em] transition-all duration-[180ms] ${
              channel === "sms"
                ? "bg-[#0369A1] text-[#FAF6EF] shadow-sm"
                : "text-[#53493E] hover:text-[#0369A1]"
            }`}
          >
            <Phone className="h-3 w-3" /> SMS
          </button>
          <button
            type="button"
            onClick={() => switchChannel("whatsapp")}
            className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 text-[10px] font-semibold uppercase tracking-[0.08em] transition-all duration-[180ms] ${
              channel === "whatsapp"
                ? "bg-[#15803D] text-[#FAF6EF] shadow-sm"
                : "text-[#53493E] hover:text-[#15803D]"
            }`}
          >
            <Phone className="h-3 w-3" /> WA
          </button>
        </div>

        {/* Password Login Form (zero rate limit, works immediately) */}
        {channel === "password" ? (
          <form onSubmit={handlePasswordLogin} className="mt-5 space-y-4">
            <label className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
                Staff Email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jyotirmaykhare@gmail.com"
                className="mt-1.5 w-full rounded-lg border border-[#704E2A]/25 bg-[#FAF6EF] px-4 py-2.5 text-sm text-[#1C261F] outline-none focus:border-[#9E3B2B]"
              />
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
                Password
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Supabase Auth password"
                className="mt-1.5 w-full rounded-lg border border-[#704E2A]/25 bg-[#FAF6EF] px-4 py-2.5 text-sm text-[#1C261F] outline-none focus:border-[#9E3B2B]"
              />
            </label>

            {error && (
              <p className="rounded-lg border border-[#BE123C]/30 bg-[#BE123C]/10 px-3 py-2 text-xs text-[#BE123C]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#9E3B2B] px-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6EF] transition-colors hover:bg-[#822F22] disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {loading ? "Signing In..." : "Sign In with Password"}
            </button>
          </form>
        ) : !otpSent ? (
          <form onSubmit={handleSendOtp} className="mt-5 space-y-4">
            {channel === "email" ? (
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
                  Allowlisted Staff Email (6-Digit OTP)
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jyotirmaykhare@gmail.com"
                  className="mt-1.5 w-full rounded-lg border border-[#704E2A]/25 bg-[#FAF6EF] px-4 py-2.5 text-sm text-[#1C261F] outline-none focus:border-[#0F766E]"
                />
              </label>
            ) : (
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
                  Allowlisted Phone (E.164 Format)
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+919685032985"
                  className="mt-1.5 w-full rounded-lg border border-[#704E2A]/25 bg-[#FAF6EF] px-4 py-2.5 text-sm text-[#1C261F] tabular-nums outline-none focus:border-[#0369A1]"
                />
                <span className="mt-1 block text-[10px] text-[#53493E]">
                  Activates once an {channel.toUpperCase()} provider is enabled in Supabase Auth.
                </span>
              </label>
            )}

            {error && (
              <p className="rounded-lg border border-[#BE123C]/30 bg-[#BE123C]/10 px-3 py-2 text-xs text-[#BE123C]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || cooldown > 0}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#9E3B2B] px-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6EF] transition-colors hover:bg-[#822F22] disabled:opacity-60"
            >
              <KeyRound className="h-4 w-4" />
              {loading
                ? "Sending OTP..."
                : cooldown > 0
                  ? `Resend in ${cooldown}s`
                  : `Send ${channel.toUpperCase()} OTP`}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="mt-5 space-y-4">
            {notice && (
              <p className="rounded-lg border border-[#0F766E]/30 bg-[#0F766E]/10 px-3 py-2 text-xs text-[#0F766E]">
                {notice}
              </p>
            )}

            <label className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
                Enter 6-Digit OTP Code
              </span>
              <input
                type="text"
                inputMode="numeric"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="123456"
                className="mt-1.5 w-full rounded-lg border border-[#704E2A]/25 bg-[#FAF6EF] px-4 py-2.5 text-center text-lg tracking-[0.4em] text-[#1C261F] tabular-nums outline-none focus:border-[#0F766E]"
              />
            </label>

            {error && (
              <p className="rounded-lg border border-[#BE123C]/30 bg-[#BE123C]/10 px-3 py-2 text-xs text-[#BE123C]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0F766E] px-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6EF] transition-colors hover:bg-[#0D625B] disabled:opacity-60"
            >
              <ShieldCheck className="h-4 w-4" />
              {loading ? "Verifying..." : "Verify OTP & Enter Dashboard"}
            </button>

            <button
              type="button"
              onClick={() => {
                setOtpSent(false);
                setToken("");
              }}
              className="w-full text-center text-[11px] text-[#53493E] underline underline-offset-4 hover:text-[#9E3B2B]"
            >
              Change {channel} or resend code
            </button>
          </form>
        )}

        {/* Strictly DEV-only Local Preview Bypass */}
        {import.meta.env.DEV && (
          <>
            <div className="my-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#53493E]/60">
              <span className="h-px flex-1 bg-[#704E2A]/20" />
              DEV ONLY
              <span className="h-px flex-1 bg-[#704E2A]/20" />
            </div>

            <button
              type="button"
              onClick={() => onAuthenticated("demo", "jyotirmaykhare@gmail.com (dev preview)")}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#9C6B21]/50 bg-[#9C6B21]/10 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9C6B21] transition-colors hover:bg-[#9C6B21] hover:text-[#FAF6EF]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Local Dev Preview Bypass
            </button>
          </>
        )}
      </div>
    </div>
  );
}
