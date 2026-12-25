import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import CancellationModal from "./CancellationModal";
import NewYearOfferRibbon from "./NewYearOfferRibbon";
import NewYearRewardPopup from "./NewYearRewardPopup";

export default function Layout() {
  const [policyOpen, setPolicyOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-sand text-ocean selection:bg-amber-gold/25 selection:text-ocean">
      <Navbar />

      <main className="min-h-[70vh]">
        <Outlet context={{ openPolicy: () => setPolicyOpen(true) }} />
      </main>

      <Footer onOpenPolicy={() => setPolicyOpen(true)} />

      <WhatsAppButton />

      <NewYearOfferRibbon />

      <NewYearRewardPopup />

      <CancellationModal open={policyOpen} onClose={() => setPolicyOpen(false)} />
    </div>
  );
}
