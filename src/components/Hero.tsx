import { Button } from "@/components/ui/button";
import { Shield, Eye, AlertTriangle, Lock } from "lucide-react";
import Logo from "@/components/Logo";

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <Logo size="lg" />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                InfraWatch
              </h1>
            </div>
            
            <p className="text-2xl text-gray-700 mb-8">
              Protecting Your Digital Infrastructure with Advanced Security Solutions
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We offer comprehensive security services to safeguard your business from cyber threats.
              Our expert team provides 24/7 monitoring, rapid incident response, and tailored security solutions.
            </p>
            <div className="flex space-x-4">
              <Button className="bg-blue-600 hover:bg-blue-700">Get Started</Button>
              <Button variant="outline">Learn More</Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-md">
              <Shield className="h-10 w-10 text-blue-600 mb-3" />
              <h3 className="font-semibold text-gray-900">Threat Detection</h3>
              <p className="text-gray-600 text-sm text-center">Advanced threat intelligence for real-time detection.</p>
            </div>
            <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-md">
              <Eye className="h-10 w-10 text-blue-600 mb-3" />
              <h3 className="font-semibold text-gray-900">24/7 Monitoring</h3>
              <p className="text-gray-600 text-sm text-center">Continuous monitoring to identify and respond to incidents.</p>
            </div>
            <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-md">
              <AlertTriangle className="h-10 w-10 text-blue-600 mb-3" />
              <h3 className="font-semibold text-gray-900">Incident Response</h3>
              <p className="text-gray-600 text-sm text-center">Rapid response to security incidents to minimize impact.</p>
            </div>
            <div className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-md">
              <Lock className="h-10 w-10 text-blue-600 mb-3" />
              <h3 className="font-semibold text-gray-900">Data Protection</h3>
              <p className="text-gray-600 text-sm text-center">Protecting sensitive data with encryption and access controls.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
