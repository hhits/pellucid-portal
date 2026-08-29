
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sprout, Rocket, Building2, Users, ArrowRight, Star } from "lucide-react";

// Pulled from the real product tiers (control-plane/app/core/config.py's
// Settings.tiers) rather than invented -- found during a marketing-vs-
// product audit that this section previously advertised three fabricated
// plans (SMB Protection/Enterprise Security/Cloud-Native Security) with
// prices and features that didn't correspond to anything in the actual
// signup flow. Plans are differentiated by ingestion/retention limits and
// which self-serve features unlock at each tier, not by "which security
// features you get" -- every tenant on every tier gets the same core
// observability + security-ops platform.
const Solutions = () => {
  const solutions = [
    {
      icon: Sprout,
      title: "Free",
      description: "Get started with the full platform at no cost.",
      features: [
        "Up to 50,000 active metric series",
        "10,000 samples/sec ingestion",
        "31-day metrics retention",
        "7-day log retention",
      ],
      price: "$0",
      period: "per month",
      popular: false,
      gradient: "from-emerald-500 to-emerald-600"
    },
    {
      icon: Rocket,
      title: "Starter",
      description: "For growing teams that need more headroom and real alerting.",
      features: [
        "Up to 150,000 active metric series",
        "25,000 samples/sec ingestion",
        "13-month metrics retention",
        "Self-serve Slack, PagerDuty, webhook & email alerting",
      ],
      price: "$99",
      period: "per month",
      popular: false,
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: Building2,
      title: "Pro",
      description: "For teams running real security operations, not just dashboards.",
      features: [
        "Up to 500,000 active metric series",
        "100,000 samples/sec ingestion",
        "13-month metrics retention",
        "AI-assisted security case analysis",
      ],
      price: "$299",
      period: "per month",
      popular: true,
      gradient: "from-indigo-500 to-indigo-600"
    },
    {
      icon: Users,
      title: "MSP",
      description: "For MSPs managing multiple customer environments from one place.",
      features: [
        "Up to 1.5M active metric series",
        "300,000 samples/sec ingestion",
        "Multi-tenant child-org management",
        "Consolidated billing & white-label branding",
      ],
      price: "$799",
      period: "per month, from",
      popular: false,
      gradient: "from-purple-500 to-purple-600"
    }
  ];

  const handleSelectPlan = () => {
    window.location.href = `${import.meta.env.VITE_APP_URL || "https://app.pellucid.app"}/#/signup`;
  };

  return (
    <section id="solutions" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-6">
            <Star className="w-4 h-4 mr-2" />
            Plans
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Plans that scale with your infrastructure
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every plan includes the full observability and security-ops platform.
            Higher tiers unlock more ingestion headroom, longer retention, and more self-serve features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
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
                  onClick={handleSelectPlan}
                  className={`w-full py-3 text-lg font-semibold rounded-xl transition-all duration-200 ${
                    solution.popular
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl'
                      : 'bg-gray-900 hover:bg-gray-800 text-white'
                  }`}
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Need a custom volume commitment for your MSP?</p>
          <Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-xl font-semibold" onClick={() => window.location.href = '/#contact'}>
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
