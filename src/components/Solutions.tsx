
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Briefcase, Cpu, ArrowRight, Star } from "lucide-react";

const Solutions = () => {
  const solutions = [
    {
      icon: Briefcase,
      title: "SMB Protection",
      description: "Essential security for growing businesses with streamlined management and cost-effective protection.",
      features: [
        "Essential vulnerability scanning",
        "24/7 security monitoring",
        "Email & chat support",
        "Monthly security reports",
        "Basic compliance templates"
      ],
      price: "$299",
      period: "per month",
      popular: false,
      gradient: "from-emerald-500 to-emerald-600"
    },
    {
      icon: Building2,
      title: "Enterprise Security",
      description: "Comprehensive security platform for large organizations with advanced features and dedicated support.",
      features: [
        "Advanced threat detection",
        "Custom compliance reporting",
        "Dedicated security team",
        "API integrations",
        "Priority phone support"
      ],
      price: "Custom",
      period: "pricing",
      popular: true,
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: Cpu,
      title: "Cloud-Native Security",
      description: "Modern security solutions designed for cloud-first organizations and DevOps workflows.",
      features: [
        "Container security scanning",
        "CI/CD pipeline integration",
        "Infrastructure as code analysis",
        "API security monitoring",
        "Developer-friendly tools"
      ],
      price: "$199",
      period: "per month",
      popular: false,
      gradient: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-6">
            <Star className="w-4 h-4 mr-2" />
            Security Solutions
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose Your Security Plan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Scalable security solutions designed to grow with your business.
            From startups to enterprises, we have the right plan for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {solutions.map((solution, index) => (
            <Card key={index} className={`relative hover:shadow-2xl transition-all duration-300 border-2 ${solution.popular ? 'border-blue-500 scale-105' : 'border-gray-200 hover:border-blue-300'} bg-white`}>
              {solution.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center pb-4 pt-8">
                <div className={`bg-gradient-to-br ${solution.gradient} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <solution.icon className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">{solution.title}</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed mt-2">
                  {solution.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-4">
                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">{solution.price}</span>
                    <span className="text-gray-500 ml-2">{solution.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full py-3 text-lg font-semibold rounded-xl transition-all duration-200 ${
                    solution.popular 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl' 
                      : 'bg-gray-900 hover:bg-gray-800 text-white'
                  }`}
                >
                  {solution.popular ? 'Start Free Trial' : 'Get Started'}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Need a custom solution for your organization?</p>
          <Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-xl font-semibold">
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
