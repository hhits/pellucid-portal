import { ArrowLeft, Lock, Zap, FileSearch, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const IncidentResponse = () => {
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
            <div className="bg-gradient-to-br from-rose-500 to-rose-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Lock className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Incident Response
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Automated incident response with forensic analysis and guided remediation workflows to minimize impact and recovery time.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Zap className="h-8 w-8 text-yellow-600 mb-4" />
                <CardTitle className="text-lg">Automated Response</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Immediate automated response to security incidents with customizable playbooks and workflows.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <FileSearch className="h-8 w-8 text-blue-600 mb-4" />
                <CardTitle className="text-lg">Digital Forensics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Advanced forensic analysis tools to investigate incidents and preserve evidence for legal proceedings.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Workflow className="h-8 w-8 text-green-600 mb-4" />
                <CardTitle className="text-lg">Playbook Automation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Pre-built and custom incident response playbooks with automated execution and decision trees.</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Incident Response Platform</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Response Capabilities</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Incident detection and classification</li>
                  <li>• Automated containment actions</li>
                  <li>• Evidence collection and preservation</li>
                  <li>• Stakeholder notification</li>
                  <li>• Recovery orchestration</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Analysis & Learning</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Timeline reconstruction</li>
                  <li>• Root cause analysis</li>
                  <li>• Impact assessment</li>
                  <li>• Lessons learned documentation</li>
                  <li>• Playbook optimization</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Enhance Incident Response
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default IncidentResponse;
