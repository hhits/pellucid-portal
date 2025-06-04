
import { ArrowLeft, Briefcase, MapPin, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Careers = () => {
  const handleApply = () => {
    window.location.href = "/#contact";
  };

  const jobOpenings = [
    {
      title: "Senior Security Engineer",
      department: "Engineering",
      location: "Houston, TX / Remote",
      type: "Full-time"
    },
    {
      title: "Cybersecurity Analyst",
      department: "Security Operations",
      location: "Houston, TX / Remote",
      type: "Full-time"
    },
    {
      title: "Product Manager - Security",
      department: "Product",
      location: "Houston, TX / Remote",
      type: "Full-time"
    },
    {
      title: "Sales Engineer",
      department: "Sales",
      location: "Houston, TX / Remote",
      type: "Full-time"
    }
  ];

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
              Join Our Team
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Help us build the future of cybersecurity. Join a team of passionate professionals dedicated to protecting organizations worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <Users className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-lg">Collaborative Culture</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Work with talented professionals in a supportive, innovative environment.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <Briefcase className="h-8 w-8 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-lg">Growth Opportunities</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Advance your career with continuous learning and professional development.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <Clock className="h-8 w-8 text-purple-600 mx-auto mb-4" />
                <CardTitle className="text-lg">Work-Life Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Flexible work arrangements and comprehensive benefits package.</p>
              </CardContent>
            </Card>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Current Openings</h2>
            <div className="space-y-4">
              {jobOpenings.map((job, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="mb-4 md:mb-0">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Briefcase className="h-4 w-4 mr-1" />
                            {job.department}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {job.type}
                          </div>
                        </div>
                      </div>
                      <Button 
                        onClick={handleApply}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Apply Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center bg-white rounded-xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Don't See Your Role?</h2>
            <p className="text-gray-600 mb-6">
              We're always looking for talented individuals to join our team. Send us your resume and let us know how you'd like to contribute to our mission.
            </p>
            <Button 
              onClick={handleApply}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              Send Your Resume
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Careers;
