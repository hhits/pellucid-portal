
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NewsEvents = () => {
  const handleContactUs = () => {
    window.location.href = "/#contact";
  };

  const newsItems = [
    {
      title: "InfraWatch Launches Advanced Threat Intelligence Platform",
      date: "December 15, 2024",
      category: "Product Release",
      excerpt: "New AI-powered threat intelligence capabilities provide real-time insights into emerging cybersecurity threats."
    },
    {
      title: "Cybersecurity Summit 2024 - Houston",
      date: "January 20, 2025",
      category: "Event",
      excerpt: "Join us at the premier cybersecurity conference in Houston. InfraWatch will be presenting latest innovations."
    },
    {
      title: "Partnership with Leading Cloud Providers",
      date: "November 30, 2024",
      category: "Partnership",
      excerpt: "Strategic partnerships enhance multi-cloud security capabilities and provide seamless integration."
    },
    {
      title: "SOC 2 Type II Certification Achieved",
      date: "November 10, 2024",
      category: "Compliance",
      excerpt: "InfraWatch achieves SOC 2 Type II certification, demonstrating commitment to security and compliance."
    }
  ];

  const upcomingEvents = [
    {
      title: "Webinar: Zero Trust Security Architecture",
      date: "January 15, 2025",
      time: "2:00 PM CST"
    },
    {
      title: "RSA Conference 2025",
      date: "May 6-9, 2025",
      time: "San Francisco, CA"
    },
    {
      title: "Houston Tech Security Meetup",
      date: "February 20, 2025",
      time: "6:00 PM CST"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              News & Events
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Stay updated with the latest news, product releases, and events from InfraWatch and the cybersecurity industry.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest News</h2>
              <div className="space-y-6">
                {newsItems.map((item, index) => (
                  <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          <span>{item.date}</span>
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                            {item.category}
                          </span>
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600 mb-4">{item.excerpt}</p>
                      <Button variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-600 hover:text-white">
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Events</h2>
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">{event.title}</h3>
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <Calendar className="h-4 w-4 mr-1" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-1" />
                        {event.time}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-0 shadow-lg mt-8">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Stay Updated</h3>
                  <p className="text-gray-600 mb-4">
                    Subscribe to our newsletter for the latest updates and security insights.
                  </p>
                  <Button 
                    onClick={handleContactUs}
                    className="bg-blue-600 hover:bg-blue-700 text-white w-full"
                  >
                    Subscribe Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default NewsEvents;
