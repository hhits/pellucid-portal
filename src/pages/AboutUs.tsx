
import { ArrowLeft, Users, Target, Award, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const AboutUs = () => {
  const handleContactUs = () => {
    window.location.href = "/#contact";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About InfraWatch
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Leading the future of cybersecurity with innovative infrastructure protection and monitoring solutions. Powered by H&H IT Solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Target className="h-8 w-8 text-blue-600 mb-4" />
                <CardTitle className="text-lg">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">To provide comprehensive, intelligent cybersecurity solutions that protect and empower organizations in an increasingly digital world.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Globe className="h-8 w-8 text-green-600 mb-4" />
                <CardTitle className="text-lg">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">To be the trusted global leader in infrastructure security, making cybersecurity accessible and effective for organizations of all sizes.</p>
              </CardContent>
            </Card>
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-6">
              InfraWatch was founded with a simple yet powerful vision: to democratize enterprise-grade cybersecurity for organizations of all sizes. As a flagship product of H&H IT Solutions, we combine cutting-edge technology with practical expertise to deliver security solutions that are both powerful and accessible.
            </p>
            <p className="text-gray-600 mb-6">
              Our team of cybersecurity experts, engineers, and researchers work tirelessly to stay ahead of emerging threats and provide our clients with the tools they need to protect their digital infrastructure. We believe that effective cybersecurity shouldn't be a luxury reserved for large enterprises – it should be available to every organization that depends on digital infrastructure.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Team</h3>
              <p className="text-gray-600">Cybersecurity professionals with decades of combined experience</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Industry Recognition</h3>
              <p className="text-gray-600">Award-winning solutions trusted by organizations worldwide</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation Focus</h3>
              <p className="text-gray-600">Continuous innovation in threat detection and prevention</p>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleContactUs}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AboutUs;
