
import { ArrowLeft, Building2, Shield, Users, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const EnterpriseSecuritySolution = () => {
  const handleGetStarted = () => {
    window.location.href = "/#contact";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <Link to="/#solutions" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Solutions
          </Link>

          <div className="text-center mb-12">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Building2 className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Enterprise Security
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive security platform designed for large organizations with advanced features, dedicated support, and enterprise-grade protection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Shield className="h-8 w-8 text-blue-600 mb-4" />
                <CardTitle className="text-lg">Advanced Protection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Enterprise-grade threat detection with AI-powered analytics and real-time monitoring.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Users className="h-8 w-8 text-green-600 mb-4" />
                <CardTitle className="text-lg">Dedicated Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">24/7 dedicated security team with priority support and custom incident response.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Settings className="h-8 w-8 text-purple-600 mb-4" />
                <CardTitle className="text-lg">Custom Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Seamless API integrations with existing enterprise systems and workflows.</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Enterprise Features</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Security Capabilities</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Advanced threat detection and response</li>
                  <li>• Custom compliance reporting</li>
                  <li>• Multi-tenant architecture</li>
                  <li>• Global threat intelligence</li>
                  <li>• Custom security policies</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Enterprise Support</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Dedicated security team</li>
                  <li>• Priority phone support</li>
                  <li>• Custom training programs</li>
                  <li>• Regular security assessments</li>
                  <li>• Executive reporting</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Contact Enterprise Sales
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default EnterpriseSecuritySolution;
