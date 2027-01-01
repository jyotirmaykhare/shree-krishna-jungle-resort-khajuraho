import { Component, StrictMode } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/react";
import App from "./App.tsx";
import { CLERK_PUBLISHABLE_KEY, HAS_CLERK_KEY } from "./lib/clerkConfig";
import "./index.css";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  declare props: Readonly<ErrorBoundaryProps>;
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application boundary caught an error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F3EC] px-6 py-12 text-center text-[#2C2A26]">
          <div className="max-w-md rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-8 shadow-[0_12px_40px_rgba(27,67,50,0.06)]">
            <p className="font-serif text-3xl font-medium text-[#1B4332]">
              Shree Krishna Jungle Resort
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#6E6A61]">
              Something interrupted this page. Please refresh once to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#133024]"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

if (!HAS_CLERK_KEY) {
  console.warn(
    "Missing or invalid VITE_CLERK_PUBLISHABLE_KEY — public pages will continue normally; Front Desk sign-in is disabled until configured."
  );
}

// Recover cleanly if a visitor opens a page mid-deploy and a lazy chunk hash rotated
window.addEventListener("vite:preloadError", () => {
  const key = "skjr_chunk_reload_once";
  if (!sessionStorage.getItem(key)) {
    sessionStorage.setItem(key, "1");
    window.location.reload();
  }
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppErrorBoundary>
      {HAS_CLERK_KEY ? (
        <ClerkProvider
          publishableKey={CLERK_PUBLISHABLE_KEY}
          afterSignOutUrl="/"
          signInFallbackRedirectUrl="/admin"
        >
          <App />
        </ClerkProvider>
      ) : (
        <App />
      )}
    </AppErrorBoundary>
  </StrictMode>
);
