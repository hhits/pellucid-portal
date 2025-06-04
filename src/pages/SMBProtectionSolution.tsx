
import { ArrowLeft, Briefcase, Shield, DollarSign, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SMBProtectionSolution = () => {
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
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Briefcase className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              SMB Protection
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Essential security solutions designed for small and medium businesses with streamlined management and cost-effective protection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <DollarSign className="h-8 w-8 text-green-600 mb-4" />
                <CardTitle className="text-lg">Cost-Effective</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Affordable security solutions that fit your budget without compromising on protection.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Shield className="h-8 w-8 text-blue-600 mb-4" />
                <CardTitle className="text-lg">Essential Security</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Core security features including vulnerability scanning and threat monitoring.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Clock className="h-8 w-8 text-purple-600 mb-4" />
                <CardTitle className="text-lg">Quick Setup</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Easy deployment and management with minimal IT resources required.</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">SMB Features</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Core Protection</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Essential vulnerability scanning</li>
                  <li>• 24/7 security monitoring</li>
                  <li>• Basic compliance templates</li>
                  <li>• Monthly security reports</li>
                  <li>• Email security protection</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Support & Service</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Email & chat support</li>
                  <li>• Self-service portal</li>
                  <li>• Quick setup assistance</li>
                  <li>• Basic training resources</li>
                  <li>• Community support access</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Start SMB Protection
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default SMBProtectionSolution;
