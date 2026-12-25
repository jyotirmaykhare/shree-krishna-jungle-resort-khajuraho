import { ReactNode } from "react";
import { SignOutButton, useUser } from "@clerk/react";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { Link, Navigate } from "react-router-dom";

const ADMIN_ROLES = new Set(["admin", "developer"]);
const OWNER_EMAILS = new Set(["jyotirmaykhare@gmail.com"]);

interface AdminGuardProps {
  children: ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#E8DFD0] flex items-center justify-center p-6 text-sm text-[#53493E]">
        Verifying staff session...
      </div>
    );
  }

  if (!isSignedIn || !user) {
    return <Navigate to="/admin/login" replace />;
  }

  const role = String(user.publicMetadata?.role || "").toLowerCase();
  const primaryEmail = (user.primaryEmailAddress?.emailAddress || "").toLowerCase();
  const isAuthorized = ADMIN_ROLES.has(role) || OWNER_EMAILS.has(primaryEmail);

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#E8DFD0] text-[#1C261F] flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md border border-[#704E2A]/25 bg-[#F3ECE0] p-8 text-center shadow-[0_24px_60px_-24px_rgba(45,32,18,0.25)]">
          <ShieldAlert className="mx-auto h-10 w-10 text-[#BE123C]" />
          <h1 className="mt-4 font-serif text-3xl font-light text-[#1C261F]">
            Access Restricted
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#53493E]">
            Your account (<strong>{primaryEmail || "unknown"}</strong>) is signed in,
            but does not have an <code>admin</code> or <code>developer</code> role in
            Clerk <code>publicMetadata</code>.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <SignOutButton redirectUrl="/">
              <button
                type="button"
                className="w-full sm:w-auto rounded-full bg-[#9E3B2B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6EF] hover:bg-[#7E2D20] transition-colors"
              >
                Sign Out
              </button>
            </SignOutButton>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#53493E] hover:text-[#9E3B2B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
