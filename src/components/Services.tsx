
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scan, Activity, AlertTriangle, Database, Cloud, Lock } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Scan,
      title: "Vulnerability Assessment",
      description: "Comprehensive scanning and assessment of your infrastructure to identify security vulnerabilities and compliance gaps.",
      features: ["Automated scanning", "Risk prioritization", "Compliance reporting"]
    },
    {
      icon: Activity,
      title: "Continuous Monitoring",
      description: "Real-time monitoring of your infrastructure with advanced analytics and threat detection capabilities.",
      features: ["24/7 monitoring", "Real-time alerts", "Performance metrics"]
    },
    {
      icon: AlertTriangle,
      title: "Threat Intelligence",
      description: "Advanced threat intelligence and analysis to stay ahead of emerging security threats and attack vectors.",
      features: ["Global threat feeds", "Custom intelligence", "Risk analysis"]
    },
    {
      icon: Database,
      title: "Asset Management",
      description: "Complete visibility and management of all your digital assets across hybrid and multi-cloud environments.",
      features: ["Asset discovery", "Inventory management", "Lifecycle tracking"]
    },
    {
      icon: Cloud,
      title: "Cloud Security",
      description: "Specialized security solutions for cloud infrastructure including AWS, Azure, and Google Cloud platforms.",
      features: ["Multi-cloud support", "Configuration monitoring", "Compliance automation"]
    },
    {
      icon: Lock,
      title: "Incident Response",
      description: "Rapid incident response and forensic analysis to minimize impact and prevent future security breaches.",
      features: ["24/7 response team", "Forensic analysis", "Recovery planning"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Security Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Protect your infrastructure with our suite of advanced cybersecurity solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-gray-200">
              <CardHeader>
                <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-gray-600">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
