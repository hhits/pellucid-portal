
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AboutUs from "./pages/AboutUs";
import Careers from "./pages/Careers";
import NewsEvents from "./pages/NewsEvents";
import PartnerProgram from "./pages/PartnerProgram";
import Contact from "./pages/Contact";
import LegalPlaceholder from "./pages/LegalPlaceholder";
import SectionPage from "@/components/SectionPage";
import { platformPages, solutionPages } from "@/lib/siteConfig";
import ScrollToHash from "@/components/ScrollToHash";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<Index />} />
          {/* Platform Routes */}
          {platformPages.map((page) => (
            <Route key={page.path} path={page.path} element={<SectionPage page={page} />} />
          ))}
          {/* Solutions Routes */}
          {solutionPages.map((page) => (
            <Route key={page.path} path={page.path} element={<SectionPage page={page} />} />
          ))}
          {/* Company Routes */}
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="/partner-program" element={<PartnerProgram />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<LegalPlaceholder title="Privacy Policy" />} />
          <Route path="/terms-of-service" element={<LegalPlaceholder title="Terms of Service" />} />
          <Route path="/cookie-policy" element={<LegalPlaceholder title="Cookie Policy" />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
