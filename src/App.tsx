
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
import EnterpriseSecuritySolution from "./pages/EnterpriseSecuritySolution";
import SMBProtectionSolution from "./pages/SMBProtectionSolution";
import CloudNativeSecuritySolution from "./pages/CloudNativeSecuritySolution";
import ComplianceManagementSolution from "./pages/ComplianceManagementSolution";
import AboutUs from "./pages/AboutUs";
import Careers from "./pages/Careers";
import NewsEvents from "./pages/NewsEvents";
import PartnerProgram from "./pages/PartnerProgram";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* Platform Routes */}
          <Route path="/vulnerability-management" element={<VulnerabilityManagement />} />
          <Route path="/security-monitoring" element={<SecurityMonitoring />} />
          <Route path="/threat-intelligence" element={<ThreatIntelligence />} />
          <Route path="/asset-discovery" element={<AssetDiscovery />} />
          <Route path="/cloud-security" element={<CloudSecurity />} />
          <Route path="/incident-response" element={<IncidentResponse />} />
          {/* Solutions Routes */}
          <Route path="/enterprise-security" element={<EnterpriseSecuritySolution />} />
          <Route path="/smb-protection" element={<SMBProtectionSolution />} />
          <Route path="/cloud-native-security" element={<CloudNativeSecuritySolution />} />
          <Route path="/compliance-management" element={<ComplianceManagementSolution />} />
          {/* Company Routes */}
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="/partner-program" element={<PartnerProgram />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
