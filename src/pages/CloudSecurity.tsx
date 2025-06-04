import { ArrowLeft, Cloud, Shield, Settings, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CloudSecurity = () => {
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
            <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Cloud className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Cloud Security
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Multi-cloud security posture management with configuration monitoring and compliance automation for modern cloud infrastructure.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Cloud className="h-8 w-8 text-blue-600 mb-4" />
                <CardTitle className="text-lg">Multi-cloud Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Unified security management across AWS, Azure, Google Cloud, and hybrid environments.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Shield className="h-8 w-8 text-green-600 mb-4" />
                <CardTitle className="text-lg">CSPM</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Cloud Security Posture Management with continuous configuration assessment and remediation.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Code className="h-8 w-8 text-purple-600 mb-4" />
                <CardTitle className="text-lg">DevSecOps Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Seamless integration with DevOps workflows and CI/CD pipelines for security automation.</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Comprehensive Cloud Security Platform</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Security Capabilities</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Cloud workload protection</li>
                  <li>• Container security scanning</li>
                  <li>• API security monitoring</li>
                  <li>• Data encryption management</li>
                  <li>• Identity and access management</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Compliance & Governance</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Automated compliance monitoring</li>
                  <li>• Policy enforcement</li>
                  <li>• Resource governance</li>
                  <li>• Cost optimization</li>
                  <li>• Audit trail management</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Secure Your Cloud
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CloudSecurity;
