
import { Button } from "@/components/ui/button";
import { Shield, Eye, AlertTriangle, Lock, ArrowRight, CheckCircle } from "lucide-react";
import Logo from "@/components/Logo";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Logo size="md" />
              </div>
              <div>
                <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent leading-tight">
                  InfraWatch
                </h1>
                <div className="text-blue-600 font-semibold text-sm uppercase tracking-wider mt-1">
                  Cybersecurity Platform
                </div>
              </div>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Secure Your Digital 
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Infrastructure</span>
            </h2>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              Advanced threat detection, continuous monitoring, and comprehensive security solutions 
              for modern enterprises. Protect what matters most with AI-powered cybersecurity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 text-lg rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 group">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-4 text-lg rounded-xl font-semibold transition-all duration-200">
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600 font-medium">30-day free trial</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600 font-medium">No credit card required</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">Threat Detection</h3>
              <p className="text-gray-600 text-sm leading-relaxed">AI-powered threat intelligence with real-time analysis and automated response capabilities.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 mt-8">
              <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">24/7 Monitoring</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Continuous infrastructure monitoring with instant alerts and comprehensive visibility.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 -mt-8">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <AlertTriangle className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">Incident Response</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Rapid incident response with forensic analysis and automated remediation workflows.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Lock className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">Data Protection</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Enterprise-grade encryption and access controls to protect your most sensitive data.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
