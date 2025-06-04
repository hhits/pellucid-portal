import { ArrowLeft, AlertTriangle, Globe, TrendingUp, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ThreatIntelligence = () => {
  const handleGetStarted = () => {
    // Navigate to home page and scroll to contact section
    window.location.href = "/#contact";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <Link to="/#services" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Platform
          </Link>

          <div className="text-center mb-12">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Threat Intelligence
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Global threat intelligence feeds with custom analysis tailored to your infrastructure for proactive security defense.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Globe className="h-8 w-8 text-blue-600 mb-4" />
                <CardTitle className="text-lg">Global Threat Feeds</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Access to premium threat intelligence feeds from leading cybersecurity organizations worldwide.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Search className="h-8 w-8 text-green-600 mb-4" />
                <CardTitle className="text-lg">Custom Intelligence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Tailored threat analysis specific to your industry, infrastructure, and business requirements.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-orange-600 mb-4" />
                <CardTitle className="text-lg">Predictive Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">AI-driven predictive analytics to anticipate and prepare for emerging threats and attack vectors.</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Comprehensive Threat Intelligence Platform</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Intelligence Sources</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Commercial threat feeds</li>
                  <li>• Open source intelligence (OSINT)</li>
                  <li>• Dark web monitoring</li>
                  <li>• Government intelligence sharing</li>
                  <li>• Industry-specific threat data</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Analysis & Enrichment</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• IOC enrichment and validation</li>
                  <li>• Attribution and campaign tracking</li>
                  <li>• Risk scoring and prioritization</li>
                  <li>• Contextual threat analysis</li>
                  <li>• Custom intelligence reports</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Access Threat Intelligence
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ThreatIntelligence;
