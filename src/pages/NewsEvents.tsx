
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import PageShell from "@/components/PageShell";

const NewsEvents = () => {
  const navigate = useNavigate();
  const handleContactUs = () => {
    navigate("/#contact");
  };

  // Previously hardcoded fabricated news items (a false "SOC 2 Type II
  // Certification Achieved" announcement, a fake product-launch/partnership
  // history, and unverified claims of attending real third-party
  // conferences like RSA) -- removed 2026-08-29 as part of an audit of
  // marketing claims against the actual product. Replace with real
  // announcements/events as they genuinely happen; the empty-state below
  // is honest until then.
  const newsItems: { title: string; date: string; category: string; excerpt: string }[] = [];

  const upcomingEvents: { title: string; date: string; time: string }[] = [];

  return (
    <PageShell>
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
              Stay updated with the latest news, product releases, and events from Pellucid and the cybersecurity industry.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest News</h2>
              {newsItems.length === 0 && (
                <p className="text-gray-500">No announcements yet -- check back soon.</p>
              )}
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
              {upcomingEvents.length === 0 && (
                <p className="text-gray-500 mb-4">No events scheduled yet.</p>
              )}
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
    </PageShell>
  );
};

export default NewsEvents;
