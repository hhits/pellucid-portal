import { Shield, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { companyPages } from "@/lib/siteConfig";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">InfraWatch</span>
            </div>
            <p className="text-gray-400 mb-2">
              Leading cybersecurity solutions for infrastructure protection and monitoring.
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Managed by H&H IT Solutions
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Mail className="h-4 w-4" />
                <span>security@infrawatch.it.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Phone className="h-4 w-4" />
                <span>+1 (650) 713-8630</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4" />
                <span>17350 State Hwy 249, Ste 220 #26322, Houston, Texas 77064</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              {companyPages.map((page) => (
                <li key={page.path}>
                  <Link to={page.path} className="hover:text-white transition-colors">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/enterprise-security" className="hover:text-white transition-colors">Enterprise Security</a></li>
              <li><a href="/smb-protection" className="hover:text-white transition-colors">SMB Protection</a></li>
              <li><a href="/cloud-native-security" className="hover:text-white transition-colors">Cloud-Native Security</a></li>
              <li><a href="/compliance-management" className="hover:text-white transition-colors">Compliance Management</a></li>
              <li><a href="/incident-response" className="hover:text-white transition-colors">Incident Response</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/vulnerability-management" className="hover:text-white transition-colors">Vulnerability Management</a></li>
              <li><a href="/security-monitoring" className="hover:text-white transition-colors">Security Monitoring</a></li>
              <li><a href="/threat-intelligence" className="hover:text-white transition-colors">Threat Intelligence</a></li>
              <li><a href="/asset-discovery" className="hover:text-white transition-colors">Asset Discovery</a></li>
              <li><a href="/cloud-security" className="hover:text-white transition-colors">Cloud Security</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 InfraWatch by H&H IT Solutions. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
