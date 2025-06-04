
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scan, Activity, AlertTriangle, Database, Cloud, Lock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: Scan,
      title: "Vulnerability Management",
      description: "Continuous vulnerability assessment with prioritized remediation guidance and compliance reporting.",
      features: ["Automated scanning", "Risk prioritization", "Compliance reporting"],
      gradient: "from-blue-500 to-blue-600",
      path: "/vulnerability-management"
    },
    {
      icon: Activity,
      title: "Security Monitoring",
      description: "Real-time threat detection with advanced analytics and machine learning-powered insights.",
      features: ["24/7 monitoring", "Real-time alerts", "ML-powered detection"],
      gradient: "from-indigo-500 to-indigo-600",
      path: "/security-monitoring"
    },
    {
      icon: AlertTriangle,
      title: "Threat Intelligence",
      description: "Global threat intelligence feeds with custom analysis tailored to your infrastructure.",
      features: ["Global threat feeds", "Custom intelligence", "Predictive analysis"],
      gradient: "from-purple-500 to-purple-600",
      path: "/threat-intelligence"
    },
    {
      icon: Database,
      title: "Asset Discovery",
      description: "Complete visibility across hybrid and multi-cloud environments with automated asset tracking.",
      features: ["Auto-discovery", "Asset inventory", "Lifecycle management"],
      gradient: "from-emerald-500 to-emerald-600",
      path: "/asset-discovery"
    },
    {
      icon: Cloud,
      title: "Cloud Security",
      description: "Multi-cloud security posture management with configuration monitoring and compliance automation.",
      features: ["Multi-cloud support", "CSPM", "DevSecOps integration"],
      gradient: "from-cyan-500 to-cyan-600",
      path: "/cloud-security"
    },
    {
      icon: Lock,
      title: "Incident Response",
      description: "Automated incident response with forensic analysis and guided remediation workflows.",
      features: ["Automated response", "Digital forensics", "Playbook automation"],
      gradient: "from-rose-500 to-rose-600",
      path: "/incident-response"
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            Platform Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Security Platform
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Integrated security solutions designed for modern enterprise infrastructure.
            Protect, monitor, and respond with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:-translate-y-2">
              <CardHeader className="pb-4">
                <div className={`bg-gradient-to-br ${service.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <Link to={service.path}>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors cursor-pointer">
                    {service.title}
                  </CardTitle>
                </Link>
                <CardDescription className="text-gray-600 leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to={service.path}>
                  <Button variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
