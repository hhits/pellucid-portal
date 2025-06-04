import { ArrowLeft, Activity, Eye, Brain, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SecurityMonitoring = () => {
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
            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Activity className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Security Monitoring
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Real-time threat detection with advanced analytics and machine learning-powered insights to protect your infrastructure 24/7.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Eye className="h-8 w-8 text-blue-600 mb-4" />
                <CardTitle className="text-lg">24/7 Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Continuous surveillance of your entire infrastructure with real-time threat detection and response.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <AlertTriangle className="h-8 w-8 text-red-600 mb-4" />
                <CardTitle className="text-lg">Real-time Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Instant notifications for security events with customizable alerting rules and escalation procedures.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Brain className="h-8 w-8 text-purple-600 mb-4" />
                <CardTitle className="text-lg">ML-powered Detection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Advanced machine learning algorithms that adapt to your environment and detect sophisticated threats.</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Advanced Security Operations Center</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Monitoring Capabilities</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Network traffic analysis</li>
                  <li>• Endpoint detection and response (EDR)</li>
                  <li>• Log aggregation and analysis</li>
                  <li>• User behavior analytics (UBA)</li>
                  <li>• Cloud security monitoring</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Threat Intelligence</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Global threat feed integration</li>
                  <li>• IOC and TTPs correlation</li>
                  <li>• Threat hunting capabilities</li>
                  <li>• Custom rule creation</li>
                  <li>• Forensic investigation tools</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Start Security Monitoring
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default SecurityMonitoring;
