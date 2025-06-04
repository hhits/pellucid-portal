
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import VulnerabilityManagement from "./pages/VulnerabilityManagement";
import SecurityMonitoring from "./pages/SecurityMonitoring";
import ThreatIntelligence from "./pages/ThreatIntelligence";
import AssetDiscovery from "./pages/AssetDiscovery";
import CloudSecurity from "./pages/CloudSecurity";
import IncidentResponse from "./pages/IncidentResponse";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/vulnerability-management" element={<VulnerabilityManagement />} />
          <Route path="/security-monitoring" element={<SecurityMonitoring />} />
          <Route path="/threat-intelligence" element={<ThreatIntelligence />} />
          <Route path="/asset-discovery" element={<AssetDiscovery />} />
          <Route path="/cloud-security" element={<CloudSecurity />} />
          <Route path="/incident-response" element={<IncidentResponse />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
