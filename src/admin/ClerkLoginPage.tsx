import { SignIn, useAuth } from "@clerk/react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { RESORT } from "../data/resort";
import SEO from "../components/SEO";

const HAS_CLERK_KEY = Boolean(
  (import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined)?.trim()
);

export default function ClerkLoginPage() {
  const { isLoaded, isSignedIn } = useAuth();

  if (HAS_CLERK_KEY && isLoaded && isSignedIn) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="min-h-screen bg-[#E8DFD0] text-[#1C261F] flex flex-col items-center justify-center p-6">
      <SEO
        title="Admin Login"
        description="Protected staff sign-in portal for Shree Krishna Jungle Resort, Khajuraho."
        path="/admin/login"
        noIndex
      />
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#53493E] hover:text-[#9E3B2B] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Resort Website
      </Link>

      <div className="mb-5 text-center">
        <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9E3B2B]">
          <ShieldCheck className="h-3.5 w-3.5" /> Protected Staff Access
        </p>
        <h1 className="mt-1.5 font-serif text-3xl font-light text-[#1C261F]">
          {RESORT.shortName} Admin Portal
        </h1>
        <p className="mt-1 text-xs text-[#53493E]">
          Sign in with Clerk Email OTP to manage bookings, enquiries, rooms, and pricing.
        </p>
      </div>

      {HAS_CLERK_KEY ? (
        <SignIn
          routing="path"
          path="/admin/login"
          forceRedirectUrl="/admin"
          appearance={{
            variables: {
              colorPrimary: "#9E3B2B",
              colorBackground: "#F3ECE0",
              colorForeground: "#1C261F",
              colorMutedForeground: "#53493E",
              colorInput: "#FAF6EF",
              colorInputForeground: "#1C261F",
              borderRadius: "0.75rem",
            },
            elements: {
              card: "shadow-[0_24px_60px_-24px_rgba(45,32,18,0.28)] border border-[#704E2A]/25",
              formButtonPrimary: "hover:bg-[#7E2D20] uppercase tracking-wider text-xs",
            },
          }}
        />
      ) : (
        <div className="w-full max-w-md border border-[#9E3B2B]/35 bg-[#F3ECE0] p-6 text-center shadow-[0_24px_60px_-24px_rgba(45,32,18,0.22)]">
          <p className="text-sm font-medium text-[#1C261F]">
            Clerk authentication key is not configured for this deployment.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#53493E]">
            Add <code className="rounded bg-[#E8DFD0] px-1.5 py-0.5 text-[#9E3B2B]">VITE_CLERK_PUBLISHABLE_KEY</code> in{" "}
            <strong>Vercel → Project Settings → Environment Variables</strong>, then redeploy.
          </p>
        </div>
      )}
    </div>
  );
}
