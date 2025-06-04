import { ArrowLeft, Database, Search, Layers, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const AssetDiscovery = () => {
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
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Database className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Asset Discovery
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Complete visibility across hybrid and multi-cloud environments with automated asset tracking and lifecycle management.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Search className="h-8 w-8 text-blue-600 mb-4" />
                <CardTitle className="text-lg">Auto-discovery</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Automated discovery of all IT assets across your network, cloud, and hybrid environments.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Layers className="h-8 w-8 text-green-600 mb-4" />
                <CardTitle className="text-lg">Asset Inventory</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Comprehensive asset database with detailed information, dependencies, and security posture.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <BarChart3 className="h-8 w-8 text-purple-600 mb-4" />
                <CardTitle className="text-lg">Lifecycle Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Track asset lifecycle from deployment to decommission with automated change detection.</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Asset Visibility Platform</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Discovery Capabilities</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Network scanning and enumeration</li>
                  <li>• Cloud resource discovery</li>
                  <li>• Container and microservice mapping</li>
                  <li>• Shadow IT identification</li>
                  <li>• IoT and OT device discovery</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Asset Management</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Real-time asset tracking</li>
                  <li>• Dependency mapping</li>
                  <li>• Configuration management</li>
                  <li>• Compliance tracking</li>
                  <li>• Risk assessment integration</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Start Asset Discovery
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AssetDiscovery;
