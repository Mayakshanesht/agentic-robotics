import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PageTracker } from "@/components/PageTracker";
import { ScrollToTop } from "@/components/ScrollToTop";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { isGerman } from "@/i18n";
import Index from "./pages/Index";
import PlatformPage from "./pages/PlatformPage";
import FlexiblePartsPage from "./pages/FlexiblePartsPage";
import PilotsPage from "./pages/PilotsPage";
import InvestorsPage from "./pages/InvestorsPage";
import Research from "./pages/Research";
import Team from "./pages/Team";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Impressum from "./pages/Impressum";
import Privacy from "./pages/Privacy";
import Blog from "./pages/Blog";
import BlogPost1 from "./pages/BlogPost1";
import BlogPost2 from "./pages/BlogPost2";
import BlogPost3 from "./pages/BlogPost3";
import BlogPostTouch from "./pages/BlogPostTouch";
import BlogPostDynamic from "./pages/BlogPostDynamic";
import RequestAccess from "./pages/RequestAccess";
import AdminLogin from "./pages/AdminLogin";
import Admin from "./pages/Admin";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={isGerman() ? "/de" : "/"}>
        <ScrollToTop />
        <PageTracker />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/flexible-parts" element={<FlexiblePartsPage />} />
          <Route path="/pilots" element={<PilotsPage />} />
          <Route path="/investors" element={<InvestorsPage />} />
          <Route path="/product" element={<Navigate to="/platform" replace />} />
          <Route path="/pricing" element={<Navigate to="/" replace />} />
          <Route path="/solution" element={<Navigate to="/platform" replace />} />
          <Route path="/research" element={<Research />} />
          <Route path="/team" element={<Team />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:slug" element={<Navigate to="/careers" replace />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/privacy" element={<Privacy />} />
          {/* Legacy redirects */}
          <Route path="/how-it-works" element={<Navigate to="/platform" replace />} />
          <Route path="/why-cloudbee" element={<Navigate to="/platform" replace />} />
          <Route path="/hardware" element={<Navigate to="/platform" replace />} />
          <Route path="/technology" element={<Navigate to="/platform" replace />} />
          <Route path="/use-cases" element={<Navigate to="/platform" replace />} />
          <Route path="/team-careers" element={<Navigate to="/team" replace />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/why-physical-ai-needs-4d-synthetic-data" element={<BlogPost1 />} />
          <Route path="/blog/sim-to-real-gap-solved" element={<BlogPost2 />} />
          <Route path="/blog/introducing-cloudbee-robotics" element={<BlogPost3 />} />
          <Route path="/blog/the-last-mile-is-touch" element={<BlogPostTouch />} />
          <Route path="/blog/:slug" element={<BlogPostDynamic />} />
          <Route path="/request-access" element={<RequestAccess />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
