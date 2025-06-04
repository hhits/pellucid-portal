
import { ArrowLeft, Handshake, Star, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PartnerProgram = () => {
  const handleJoinProgram = () => {
    window.location.href = "/#contact";
  };

  const partnerTiers = [
    {
      title: "Authorized Partner",
      icon: Users,
      benefits: [
        "Sales training and certification",
        "Marketing resources and support",
        "Technical documentation access",
        "Basic lead sharing",
        "Partner portal access"
      ],
      gradient: "from-blue-500 to-blue-600"
    },
    {
      title: "Silver Partner",
      icon: Star,
      benefits: [
        "All Authorized Partner benefits",
        "Enhanced sales support",
        "Co-marketing opportunities",
        "Priority technical support",
        "Quarterly business reviews"
      ],
      gradient: "from-gray-400 to-gray-500"
    },
    {
      title: "Gold Partner",
      icon: Trophy,
      benefits: [
        "All Silver Partner benefits",
        "Dedicated partner manager",
        "Joint go-to-market planning",
        "Executive engagement",
        "Custom pricing programs"
      ],
      gradient: "from-yellow-500 to-yellow-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          <div className="text-center mb-12">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Handshake className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Partner Program
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Join the InfraWatch Partner Program and help organizations worldwide strengthen their cybersecurity posture while growing your business.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <Handshake className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-lg">Strategic Partnerships</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Build long-term strategic relationships with comprehensive support and resources.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <Star className="h-8 w-8 text-yellow-600 mx-auto mb-4" />
                <CardTitle className="text-lg">Market Leadership</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Partner with an industry leader in cybersecurity innovation and technology.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <Trophy className="h-8 w-8 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-lg">Competitive Advantages</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Gain competitive advantages with exclusive training, tools, and market insights.</p>
              </CardContent>
            </Card>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Partnership Tiers</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {partnerTiers.map((tier, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="text-center">
                    <div className={`bg-gradient-to-br ${tier.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <tier.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{tier.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {tier.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start text-gray-600">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Partner with InfraWatch?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Business Benefits</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Recurring revenue opportunities</li>
                  <li>• Comprehensive sales support</li>
                  <li>• Marketing development funds</li>
                  <li>• Competitive margins and incentives</li>
                  <li>• Lead generation programs</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Technical Support</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Technical training and certification</li>
                  <li>• Pre-sales engineering support</li>
                  <li>• Implementation assistance</li>
                  <li>• Ongoing technical resources</li>
                  <li>• Product roadmap insights</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Partner with Us?</h2>
            <p className="text-gray-600 mb-8">
              Join hundreds of partners worldwide who are growing their business with InfraWatch.
            </p>
            <Button 
              onClick={handleJoinProgram}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Join Partner Program
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default PartnerProgram;
