
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Briefcase, Cpu } from "lucide-react";

const Solutions = () => {
  const solutions = [
    {
      icon: Building2,
      title: "Enterprise Security",
      description: "Comprehensive security solutions designed for large enterprises with complex infrastructure requirements.",
      features: [
        "Multi-location monitoring",
        "Advanced compliance reporting",
        "Dedicated security team",
        "Custom integration support"
      ],
      price: "Contact for pricing"
    },
    {
      icon: Briefcase,
      title: "SMB Protection",
      description: "Affordable yet powerful security solutions tailored for small to medium-sized businesses.",
      features: [
        "Essential vulnerability scanning",
        "Basic monitoring dashboard",
        "Email support",
        "Monthly security reports"
      ],
      price: "Starting at $299/month"
    },
    {
      icon: Cpu,
      title: "Cloud-Native Security",
      description: "Specialized security solutions for cloud-first organizations and DevOps teams.",
      features: [
        "Container security scanning",
        "CI/CD pipeline integration",
        "Infrastructure as code analysis",
        "API security monitoring"
      ],
      price: "Starting at $199/month"
    }
  ];

  return (
    <section id="solutions" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Solutions for Every Business
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the security solution that fits your organization's needs and scale
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow border-gray-200 relative">
              {index === 1 && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-4">
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <solution.icon className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">{solution.title}</CardTitle>
                <CardDescription className="text-gray-600">
                  {solution.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="text-center mb-6">
                  <div className="text-2xl font-bold text-gray-900">{solution.price}</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${index === 1 ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-900 hover:bg-gray-800'}`}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
