
import { ArrowLeft, FileCheck, Shield, CheckCircle, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ComplianceManagementSolution = () => {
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
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <FileCheck className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Compliance Management
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive compliance management platform that helps organizations meet regulatory requirements and maintain security standards across multiple frameworks.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CheckCircle className="h-8 w-8 text-green-600 mb-4" />
                <CardTitle className="text-lg">Multi-Framework</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Support for SOC 2, HIPAA, PCI DSS, GDPR, and other major compliance frameworks.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <AlertTriangle className="h-8 w-8 text-yellow-600 mb-4" />
                <CardTitle className="text-lg">Automated Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Continuous compliance monitoring with automated alerts and remediation guidance.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Shield className="h-8 w-8 text-blue-600 mb-4" />
                <CardTitle className="text-lg">Audit Ready</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Complete audit trails and documentation to streamline compliance audits.</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Compliance Features</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Compliance Frameworks</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• SOC 2 Type I & II</li>
                  <li>• HIPAA compliance</li>
                  <li>• PCI DSS requirements</li>
                  <li>• GDPR data protection</li>
                  <li>• ISO 27001 standards</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Management Tools</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Automated compliance scanning</li>
                  <li>• Risk assessment tools</li>
                  <li>• Policy management</li>
                  <li>• Evidence collection</li>
                  <li>• Compliance reporting</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Start Compliance Management
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ComplianceManagementSolution;
