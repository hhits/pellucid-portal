
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState, useEffect } from "react";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    message: ''
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    // Maps onto infrawatch-observe's POST /waitlist (WaitlistIn: email,
    // company?, note?) -- that endpoint has no first/last name fields, so
    // the name + free-text message are combined into `note`.
    const name = [formData.firstName, formData.lastName].filter(Boolean).join(" ");
    const note = [name, formData.message].filter(Boolean).join(" -- ");
    const appUrl = import.meta.env.VITE_APP_URL || "https://app.infrawatch.ai";

    try {
      const res = await fetch(`${appUrl}/waitlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          company: formData.company || undefined,
          note: note || undefined,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.detail ? JSON.stringify(body.detail) : `request failed (${res.status})`);
      }
      setStatus("success");
      setFormData({ firstName: '', lastName: '', email: '', company: '', message: '' });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong -- please try again.");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to secure your infrastructure? Contact our security experts at H&H IT Solutions today
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5 text-blue-600" />
                  Send us a message
                </CardTitle>
                <CardDescription>
                  Fill out the form and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input 
                      name="firstName"
                      placeholder="First Name" 
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="transition-all duration-200 focus:scale-105"
                    />
                    <Input 
                      name="lastName"
                      placeholder="Last Name" 
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="transition-all duration-200 focus:scale-105"
                    />
                  </div>
                  <Input 
                    name="email"
                    type="email" 
                    placeholder="Email Address" 
                    value={formData.email}
                    onChange={handleInputChange}
                    className="transition-all duration-200 focus:scale-105"
                  />
                  <Input 
                    name="company"
                    placeholder="Company" 
                    value={formData.company}
                    onChange={handleInputChange}
                    className="transition-all duration-200 focus:scale-105"
                  />
                  <Textarea 
                    name="message"
                    placeholder="Message" 
                    rows={4} 
                    value={formData.message}
                    onChange={handleInputChange}
                    className="transition-all duration-200 focus:scale-105"
                  />
                  <Button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-200 group disabled:opacity-60 disabled:hover:scale-100"
                  >
                    <Send className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </Button>
                  {status === "success" && (
                    <p className="text-sm text-green-600 text-center">
                      Thanks -- we've got your message and will be in touch within 24 hours.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="text-sm text-red-600 text-center">{errorMessage}</p>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>

          <div className={`space-y-8 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Contact Information</h3>
              <p className="text-gray-600 mb-6">Managed by H&H IT Solutions</p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group hover:scale-105 transition-transform duration-200">
                  <div className="bg-blue-100 p-3 rounded-lg group-hover:bg-blue-200 transition-colors duration-200">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <p className="text-gray-600">info@hhitsolutions.com</p>
                    <p className="text-gray-600">security@hhitsolutions.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group hover:scale-105 transition-transform duration-200">
                  <div className="bg-blue-100 p-3 rounded-lg group-hover:bg-blue-200 transition-colors duration-200">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <p className="text-gray-600">+1 (650) 713-8630</p>
                    <p className="text-gray-600">24/7 Emergency: +1 (650) 713-8630</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group hover:scale-105 transition-transform duration-200">
                  <div className="bg-blue-100 p-3 rounded-lg group-hover:bg-blue-200 transition-colors duration-200">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Address</h4>
                    <p className="text-gray-600">17350 State Hwy 249, Ste 220 #26322</p>
                    <p className="text-gray-600">Houston, Texas 77064</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg hover:bg-blue-100 transition-colors duration-300">
              <h4 className="font-semibold text-gray-900 mb-2">Emergency Support</h4>
              <p className="text-gray-600 mb-4">
                Need immediate assistance with a security incident? Our emergency response team at H&H IT Solutions is available 24/7.
              </p>
              <Button 
                variant="outline" 
                className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white hover:scale-105 transition-all duration-200"
              >
                Emergency Contact
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
