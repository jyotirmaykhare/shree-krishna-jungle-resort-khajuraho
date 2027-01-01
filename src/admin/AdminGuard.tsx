import type { ReactNode } from "react";
import { SignOutButton, useUser } from "@clerk/react";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import SEO from "../components/SEO";
import { ADMIN_ROLES, HAS_CLERK_KEY, OWNER_EMAILS } from "../lib/clerkConfig";

interface AdminGuardProps {
  children: ReactNode;
}

function GuardFallbackShell({
  title,
  message,
  children,
}: {
  title: string;
  message: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-[#F6F3EC] px-4 py-10 text-[#2C2A26]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 75% 45% at 50% 0%, rgba(181, 144, 75, 0.09), transparent 65%)",
      }}
    >
      <SEO
        title="Front Desk Access | Shree Krishna Jungle Resort"
        description="Private Front Desk access for Shree Krishna Jungle Resort, Khajuraho."
        path="/admin"
        noIndex
      />
      <div className="w-full max-w-md rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-8 text-center shadow-[0_12px_40px_rgba(27,67,50,0.06)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#F2C9C2] bg-[#FDF0EE]">
          <ShieldAlert className="h-5 w-5 text-[#9B3B2E]" />
        </div>
        <h1 className="mt-4 font-serif text-3xl font-medium text-[#1B4332]">
          {title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#6E6A61]">{message}</p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {children}
        </div>
      </div>
    </div>
  );
}

function ClerkAdminGuardInner({ children }: AdminGuardProps) {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F3EC] p-6 text-center">
        <SEO
          title="Opening Front Desk | Shree Krishna Jungle Resort"
          description="Private Front Desk access for Shree Krishna Jungle Resort, Khajuraho."
          path="/admin"
          noIndex
        />
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B5904B]/65 bg-[#FFFFFF] font-serif text-lg font-semibold text-[#1B4332] shadow-sm">
          SK
        </div>
        <p className="mt-4 text-sm text-[#6E6A61]">Opening the Front Desk...</p>
      </div>
    );
  }

  if (!isSignedIn || !user) {
    return <Navigate to="/admin/login" replace />;
  }

  const role = String(user.publicMetadata?.role || "").toLowerCase();
  const primaryEmail = (user.primaryEmailAddress?.emailAddress || "").toLowerCase();
  const verifiedEmails = (user.emailAddresses || [])
    .filter((addr) => addr.verification?.status === "verified" || addr.id === user.primaryEmailAddressId)
    .map((addr) => addr.emailAddress.toLowerCase());

  const hasOwnerEmail =
    OWNER_EMAILS.has(primaryEmail) ||
    verifiedEmails.some((email) => OWNER_EMAILS.has(email));
  const isAuthorized = ADMIN_ROLES.has(role) || hasOwnerEmail;

  if (!isAuthorized) {
    return (
      <GuardFallbackShell
        title="Staff Access Required"
        message={
          <>
            You are signed in as{" "}
            <strong className="font-medium text-[#2C2A26]">
              {primaryEmail || "your account"}
            </strong>
            , which doesn&apos;t have Front Desk permission yet. You can switch to an authorized account below or ask the resort manager to add this email.
          </>
        }
      >
        <SignOutButton redirectUrl="/admin/login">
          <button
            type="button"
            className="w-full rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#133024] sm:w-auto"
          >
            Switch Account
          </button>
        </SignOutButton>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6E6A61] hover:text-[#1B4332]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Website
        </Link>
      </GuardFallbackShell>
    );
  }

  return <>{children}</>;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  if (!HAS_CLERK_KEY) {
    return (
      <GuardFallbackShell
        title="Front Desk Unavailable"
        message="Staff sign-in is not turned on for this website link right now. Please ask your website manager to finish setting up staff access."
      >
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#133024]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Website
        </Link>
      </GuardFallbackShell>
    );
  }

  return <ClerkAdminGuardInner>{children}</ClerkAdminGuardInner>;
}
