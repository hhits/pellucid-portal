
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scan, Activity, AlertTriangle, Database, Cloud, Lock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// Kept in sync with src/lib/siteConfig.ts's platformPages -- both describe
// the same six capabilities, so they must tell the same, honest story.
const Services = () => {
  const services = [
    {
      icon: Scan,
      title: "Threat Intelligence & Vulnerability Findings",
      description: "Live CVE and indicator-of-compromise correlation against your tracked infrastructure, plus honest compliance-evidence tracking.",
      features: ["NVD CVE feed", "ThreatFox IOC correlation", "Compliance evidence tracking"],
      path: "/vulnerability-management"
    },
    {
      icon: Activity,
      title: "Security Monitoring",
      description: "Real-time infrastructure monitoring with statistical anomaly detection and scoped automated response.",
      features: ["24/7 monitoring", "Real-time alerts", "Statistical anomaly detection"],
      path: "/security-monitoring"
    },
    {
      icon: AlertTriangle,
      title: "Threat Intelligence",
      description: "Open CVE and indicator-of-compromise feeds, refreshed every 6 hours, correlated against your own infrastructure.",
      features: ["Live CVE feed", "Known-bad IOC correlation", "Asset flagging"],
      path: "/threat-intelligence"
    },
    {
      icon: Database,
      title: "Asset Inventory & Threat Correlation",
      description: "A tracked asset inventory, automatically checked against live threat-intelligence feeds.",
      features: ["Asset inventory", "Automatic threat correlation", "Security case workflow"],
      path: "/asset-discovery"
    },
    {
      icon: Cloud,
      title: "Infrastructure Monitoring",
      description: "Kubernetes-native, cloud-agnostic deployment, plus on-prem VMware/vCenter monitoring. No cloud lock-in.",
      features: ["Kubernetes-native", "Cloud-agnostic", "On-prem VMware monitoring"],
      path: "/cloud-security"
    },
    {
      icon: Lock,
      title: "Incident Response",
      description: "A unified timeline correlating deploys, findings, and alerts, with scoped automated response actions.",
      features: ["Automated PagerDuty triggers", "Asset quarantine", "Full audit trail"],
      path: "/incident-response"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-cyan-50 text-cyan-700 rounded-full text-sm font-mono uppercase tracking-widest mb-6">
            <span className="w-2 h-2 bg-cyan-500 rounded-full mr-2"></span>
            Platform Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Real-Time Infrastructure Security
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Integrated monitoring, threat intelligence, and compliance readiness for modern infrastructure.
            Protect, monitor, and respond with confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-cyan-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="bg-slate-900 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-500 transition-colors duration-300">
                  <service.icon className="h-6 w-6 text-cyan-400 group-hover:text-slate-950" />
                </div>
                <Link to={service.path}>
                  <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-cyan-600 transition-colors cursor-pointer">
                    {service.title}
                  </CardTitle>
                </Link>
                <CardDescription className="text-slate-600 leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-3"></div>
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to={service.path}>
                  <Button variant="outline" className="w-full group-hover:bg-slate-900 group-hover:text-cyan-400 group-hover:border-slate-900 transition-all duration-300">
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
