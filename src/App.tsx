import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";

// Route-level code splitting — keeps initial mobile load lean while Home paints instantly
const AboutPage = lazy(() => import("./pages/AboutPage"));
const RoomsPage = lazy(() => import("./pages/RoomsPage"));
const DiningPage = lazy(() => import("./pages/DiningPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const ExplorePage = lazy(() => import("./pages/ExplorePage"));
const WeddingsPage = lazy(() => import("./pages/WeddingsPage"));
const FestivalsPage = lazy(() => import("./pages/FestivalsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

// Admin & Clerk chunks loaded strictly when visiting /admin*
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));
const AdminGuard = lazy(() => import("./admin/AdminGuard"));
const ClerkLoginPage = lazy(() => import("./admin/ClerkLoginPage"));

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-sand px-6 text-center">
      <p className="font-serif text-xl italic text-[#53493E]">Loading...</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/admin/login/*" element={<ClerkLoginPage />} />
          <Route
            path="/admin/*"
            element={
              <AdminGuard>
                <AdminDashboard />
              </AdminGuard>
            }
          />
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/dining" element={<DiningPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/weddings-events" element={<WeddingsPage />} />
            <Route path="/festivals" element={<FestivalsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
