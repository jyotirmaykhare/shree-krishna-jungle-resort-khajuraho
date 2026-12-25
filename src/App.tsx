import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import RoomsPage from "./pages/RoomsPage";
import DiningPage from "./pages/DiningPage";
import GalleryPage from "./pages/GalleryPage";
import ExplorePage from "./pages/ExplorePage";
import WeddingsPage from "./pages/WeddingsPage";
import FestivalsPage from "./pages/FestivalsPage";
import ContactPage from "./pages/ContactPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import AdminDashboard from "./admin/AdminDashboard";
import AdminGuard from "./admin/AdminGuard";
import ClerkLoginPage from "./admin/ClerkLoginPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login/*" element={<ClerkLoginPage />} />
        <Route
          path="/admin"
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
