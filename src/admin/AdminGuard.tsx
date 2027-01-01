import type { ReactNode } from "react";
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
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F3EC] p-6 text-center">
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
  const isAuthorized = ADMIN_ROLES.has(role) || OWNER_EMAILS.has(primaryEmail);

  if (!isAuthorized) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F3EC] px-4 py-10 text-[#2C2A26]">
        <div className="w-full max-w-md rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-8 text-center shadow-[0_12px_40px_rgba(27,67,50,0.06)]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#F2C9C2] bg-[#FDF0EE]">
            <ShieldAlert className="h-5 w-5 text-[#9B3B2E]" />
          </div>
          <h1 className="mt-4 font-serif text-3xl font-medium text-[#1B4332]">
            Staff Access Required
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#6E6A61]">
            You are signed in as{" "}
            <strong className="font-medium text-[#2C2A26]">
              {primaryEmail || "your account"}
            </strong>
            , which doesn&apos;t have Front Desk permission yet. Please ask the resort manager to add this email.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <SignOutButton redirectUrl="/">
              <button
                type="button"
                className="w-full rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#133024] sm:w-auto"
              >
                Sign Out
              </button>
            </SignOutButton>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6E6A61] hover:text-[#1B4332]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
