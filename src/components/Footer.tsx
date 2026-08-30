import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { companyPages } from "@/lib/siteConfig";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-16 border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Logo size="sm" />
              <span className="text-xl font-bold">Pellucid</span>
            </div>
            <p className="text-slate-400 mb-2">
              Security-native infrastructure protection and compliance readiness for startups and growing teams.
            </p>
            <p className="text-sm text-slate-500 mb-4 font-mono">
              Managed by H&H IT Solutions
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-slate-400">
                <Mail className="h-4 w-4 text-cyan-400" />
                <a href="mailto:security@pellucid.app" className="hover:text-cyan-400 transition-colors">security@pellucid.app</a>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-400">
                <Phone className="h-4 w-4 text-cyan-400" />
                <a href="tel:+16507138630" className="hover:text-cyan-400 transition-colors">+1 (650) 713-8630</a>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-400">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span>17350 State Hwy 249, Ste 220 #26322, Houston, Texas 77064</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-4">Company</h3>
            <ul className="space-y-2 text-slate-400">
              {companyPages.map((page) => (
                <li key={page.path}>
                  <Link to={page.path} className="hover:text-cyan-400 transition-colors">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-4">Solutions</h3>
            <ul className="space-y-2 text-slate-400">
              <li><a href="/enterprise-security" className="hover:text-cyan-400 transition-colors">Enterprise Security</a></li>
              <li><a href="/smb-protection" className="hover:text-cyan-400 transition-colors">SMB Protection</a></li>
              <li><a href="/cloud-native-security" className="hover:text-cyan-400 transition-colors">Cloud-Native Security</a></li>
              <li><a href="/compliance-management" className="hover:text-cyan-400 transition-colors">Compliance Management</a></li>
              <li><a href="/incident-response" className="hover:text-cyan-400 transition-colors">Incident Response</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-4">Platform</h3>
            <ul className="space-y-2 text-slate-400">
              <li><a href="/vulnerability-management" className="hover:text-cyan-400 transition-colors">Vulnerability Management</a></li>
              <li><a href="/security-monitoring" className="hover:text-cyan-400 transition-colors">Security Monitoring</a></li>
              <li><a href="/threat-intelligence" className="hover:text-cyan-400 transition-colors">Threat Intelligence</a></li>
              <li><a href="/asset-discovery" className="hover:text-cyan-400 transition-colors">Asset Discovery</a></li>
              <li><a href="/cloud-security" className="hover:text-cyan-400 transition-colors">Cloud Security</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500 text-sm font-mono">
              © {new Date().getFullYear()} Pellucid by H&H IT Solutions. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy-policy" className="text-slate-500 hover:text-cyan-400 transition-colors text-sm">Privacy Policy</Link>
              <Link to="/terms-of-service" className="text-slate-500 hover:text-cyan-400 transition-colors text-sm">Terms of Service</Link>
              <Link to="/cookie-policy" className="text-slate-500 hover:text-cyan-400 transition-colors text-sm">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
