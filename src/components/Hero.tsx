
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
    window.location.href = `${import.meta.env.VITE_APP_URL || "https://app.infrawatch.ai"}/#/signup`;
  };

  const handleWatchDemo = () => {
    console.log("Watch demo clicked");
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] animate-pulse"></div>
      
      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute top-40 right-32 w-3 h-3 bg-indigo-400 rounded-full animate-bounce delay-2000"></div>
        <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-500"></div>
        <div className="absolute bottom-48 right-1/4 w-3 h-3 bg-purple-400 rounded-full animate-bounce delay-1500"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-4 rounded-full bg-white/10 px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-200 backdrop-blur-sm shadow-sm shadow-slate-950/20">
              <Logo size="sm" />
              <span>Startup-grade cybersecurity for founders and growth teams</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white">
              Launch your business with security that investors can trust.
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed max-w-xl">
              InfraWatch delivers high-impact infrastructure security, fast deployment, and pitch-ready risk intelligence for small businesses and startups.
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <Button 
                onClick={handleStartTrial}
                className="bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white px-8 py-4 text-lg rounded-full font-semibold shadow-xl shadow-slate-950/30 transition-all duration-200"
              >
                Book a Security Review
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                onClick={handleWatchDemo}
                variant="secondary"
                className="bg-white/10 border border-white/20 text-white hover:bg-white/20 px-8 py-4 text-lg rounded-full font-semibold transition-all duration-200"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            <div className={`flex flex-col sm:flex-row gap-4 pt-4 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-300">
                <p className="font-semibold text-white">Investor-ready security posture</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-300">
                <p className="font-semibold text-white">Rapid deployment for startups</p>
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
