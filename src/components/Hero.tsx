
import { Button } from "@/components/ui/button";
import { Shield, Eye, AlertTriangle, Lock, ArrowRight, CheckCircle, Play } from "lucide-react";
import Logo from "@/components/Logo";
import { useState, useEffect } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleStartTrial = () => {
    window.location.href = "/#contact";
  };

  const handleWatchDemo = () => {
    // Demo functionality can be added later
    console.log("Watch demo clicked");
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-24 overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] animate-pulse"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute top-40 right-32 w-3 h-3 bg-indigo-400 rounded-full animate-bounce delay-2000"></div>
        <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-500"></div>
        <div className="absolute bottom-48 right-1/4 w-3 h-3 bg-purple-400 rounded-full animate-bounce delay-1500"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center space-x-3 animate-fade-in">
              <div className="bg-blue-100 p-3 rounded-xl transform hover:scale-110 transition-transform duration-300">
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
            
            <h2 className={`text-4xl md:text-5xl font-bold text-gray-900 leading-tight transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Secure Your Digital 
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Infrastructure</span>
            </h2>
            
            <p className={`text-xl text-gray-600 leading-relaxed max-w-xl transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Advanced threat detection, continuous monitoring, and comprehensive security solutions 
              for modern enterprises. Protect what matters most with AI-powered cybersecurity.
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <Button 
                onClick={handleStartTrial}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 text-lg rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 group transform hover:scale-105"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                onClick={handleWatchDemo}
                variant="outline" 
                className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-4 text-lg rounded-xl font-semibold transition-all duration-200 group hover:shadow-lg"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </div>

            <div className={`flex items-center space-x-6 pt-4 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500 animate-pulse" />
                <span className="text-sm text-gray-600 font-medium">30-day free trial</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500 animate-pulse" />
                <span className="text-sm text-gray-600 font-medium">No credit card required</span>
              </div>
            </div>
          </div>

          <div className={`grid grid-cols-2 gap-6 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:scale-105 group">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">Threat Detection</h3>
              <p className="text-gray-600 text-sm leading-relaxed">AI-powered threat intelligence with real-time analysis and automated response capabilities.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 mt-8 hover:scale-105 group">
              <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300">
                <Eye className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">24/7 Monitoring</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Continuous infrastructure monitoring with instant alerts and comprehensive visibility.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 -mt-8 hover:scale-105 group">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300">
                <AlertTriangle className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3">Incident Response</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Rapid incident response with forensic analysis and automated remediation workflows.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:scale-105 group">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300">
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
