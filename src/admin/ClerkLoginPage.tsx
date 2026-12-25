import { SignIn, useAuth } from "@clerk/react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { RESORT } from "../data/resort";

export default function ClerkLoginPage() {
  const { isLoaded, isSignedIn } = useAuth();

  if (isLoaded && isSignedIn) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="min-h-screen bg-[#E8DFD0] text-[#1C261F] flex flex-col items-center justify-center p-6">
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
    </div>
  );
}
