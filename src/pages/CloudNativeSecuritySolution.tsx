
import { ArrowLeft, Cpu, Cloud, Code, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CloudNativeSecuritySolution = () => {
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
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Cpu className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Cloud-Native Security
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Modern security solutions designed for cloud-first organizations and DevOps workflows with automated protection and developer-friendly tools.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Cloud className="h-8 w-8 text-blue-600 mb-4" />
                <CardTitle className="text-lg">Cloud-First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Built for modern cloud infrastructure with native container and microservices support.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Code className="h-8 w-8 text-green-600 mb-4" />
                <CardTitle className="text-lg">DevOps Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Seamless CI/CD pipeline integration with Infrastructure as Code security analysis.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Zap className="h-8 w-8 text-yellow-600 mb-4" />
                <CardTitle className="text-lg">Automated Protection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Automated security scanning and remediation with developer-friendly feedback.</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Cloud-Native Features</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Development Security</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Container security scanning</li>
                  <li>• CI/CD pipeline integration</li>
                  <li>• Infrastructure as code analysis</li>
                  <li>• API security monitoring</li>
                  <li>• Code vulnerability detection</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Developer Experience</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Developer-friendly tools</li>
                  <li>• IDE integrations</li>
                  <li>• Real-time feedback</li>
                  <li>• Automated remediation</li>
                  <li>• Shift-left security</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Start Cloud-Native Security
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CloudNativeSecuritySolution;
