import { SignIn, useAuth } from "@clerk/react";
import { ArrowLeft } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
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
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-[#F6F3EC] px-4 py-12 text-[#2C2A26]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 75% 45% at 50% 0%, rgba(181, 144, 75, 0.1), transparent 65%)",
      }}
    >
      <SEO
        title="Front Desk Sign In | Shree Krishna Jungle Resort"
        description="Private Front Desk sign-in for Shree Krishna Jungle Resort, Khajuraho."
        path="/admin/login"
        noIndex
      />

      {/* Resort Monogram Header */}
      <div className="mb-7 flex flex-col items-center text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B5904B]/70 bg-[#FFFFFF] font-serif text-xl font-semibold tracking-wider text-[#1B4332] shadow-[0_2px_14px_rgba(27,67,50,0.06)]">
          SK
        </div>
        <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#1B4332] sm:text-4xl">
          Shree Krishna Jungle Resort
        </h1>
        <div className="mt-2 flex items-center gap-3">
          <span className="h-px w-8 bg-[#B5904B]/60" />
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E6A61]">
            Front Desk Access
          </p>
          <span className="h-px w-8 bg-[#B5904B]/60" />
        </div>
      </div>

      {/* Sign-In Card */}
      {HAS_CLERK_KEY ? (
        <div className="w-full max-w-[420px]">
          <SignIn
            routing="path"
            path="/admin/login"
            forceRedirectUrl="/admin"
            appearance={{
              variables: {
                colorPrimary: "#1B4332",
                colorBackground: "#FFFFFF",
                colorForeground: "#2C2A26",
                colorMutedForeground: "#6E6A61",
                colorInput: "#FFFFFF",
                colorInputForeground: "#2C2A26",
                borderRadius: "0.75rem",
                fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
              },
              elements: {
                rootBox: "w-full",
                cardBox: "w-full shadow-[0_12px_40px_rgba(27,67,50,0.08)] rounded-2xl border border-[#E7E1D5]",
                card: "bg-[#FFFFFF] rounded-2xl border-0 shadow-none p-7",
                headerTitle: "font-serif text-2xl font-medium text-[#1B4332]",
                headerSubtitle: "text-[#6E6A61] text-xs",
                formFieldLabel: "text-xs font-medium text-[#2C2A26]",
                formFieldInput:
                  "border border-[#DFDAD0] bg-[#FFFFFF] text-[#2C2A26] focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 rounded-xl",
                formButtonPrimary:
                  "bg-[#1B4332] hover:bg-[#133024] text-[#FFFFFF] rounded-xl font-medium text-sm shadow-none transition-colors",
                footerActionLink: "text-[#1B4332] hover:text-[#133024] font-medium",
                identityPreviewText: "text-[#2C2A26]",
                dividerLine: "bg-[#E7E1D5]",
                dividerText: "text-[#6E6A61]",
              },
            }}
          />
        </div>
      ) : (
        <div className="w-full max-w-md rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-7 text-center shadow-[0_2px_14px_rgba(27,67,50,0.05)]">
          <p className="font-serif text-2xl font-medium text-[#1B4332]">
            Front Desk Sign-In Unavailable
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#6E6A61]">
            Sign-in is not yet turned on for this website link. Please ask your website manager to finish setting up staff access.
          </p>
        </div>
      )}

      {/* Quiet Return Link */}
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6A61] transition-colors duration-150 hover:text-[#1B4332]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Resort Website
      </Link>
    </div>
  );
}
