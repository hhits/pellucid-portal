import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Logo from "@/components/Logo";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleGetDemo = () => {
    if (location.pathname === '/') {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/#contact');
    }
  };

  const handleSolutionsClick = () => {
    if (location.pathname === '/') {
      const solutionsSection = document.getElementById('solutions');
      if (solutionsSection) {
        solutionsSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/#solutions');
    }
  };

  const handleResourcesClick = () => {
    if (location.pathname === '/') {
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/#services');
    }
  };

  const handleContactClick = () => {
    if (location.pathname === '/') {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/#contact');
    }
  };

  const handlePlatformNavigation = (href: string) => {
    navigate(href);
    setIsMenuOpen(false);
    // Scroll to top after navigation
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  const platformServices = [
    { name: "Vulnerability Management", href: "/vulnerability-management" },
    { name: "Security Monitoring", href: "/security-monitoring" },
    { name: "Threat Intelligence", href: "/threat-intelligence" },
    { name: "Asset Discovery", href: "/asset-discovery" },
    { name: "Cloud Security", href: "/cloud-security" },
    { name: "Incident Response", href: "/incident-response" },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-4">
            <Logo size="md" />
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                InfraWatch
              </span>
              <div className="text-xs text-gray-500 -mt-1">by H&H IT Solutions</div>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-gray-600 hover:text-blue-600 transition-all duration-200 font-medium text-sm uppercase tracking-wide bg-transparent hover:bg-transparent data-[active]:bg-transparent data-[state=open]:bg-transparent">
                    Platform
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-80 gap-3 p-4 bg-white border border-gray-200 rounded-lg shadow-lg">
                      {platformServices.map((service) => (
                        <button
                          key={service.href}
                          onClick={() => handlePlatformNavigation(service.href)}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 hover:text-blue-600 focus:bg-gray-100 focus:text-blue-600 text-left w-full"
                        >
                          <div className="text-sm font-medium leading-none">{service.name}</div>
                        </button>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <button 
              onClick={handleSolutionsClick}
              className="text-gray-600 hover:text-blue-600 transition-all duration-200 font-medium text-sm uppercase tracking-wide"
            >
              Solutions
            </button>
            <button 
              onClick={handleResourcesClick}
              className="text-gray-600 hover:text-blue-600 transition-all duration-200 font-medium text-sm uppercase tracking-wide"
            >
              Resources
            </button>
            <button 
              onClick={handleContactClick}
              className="text-gray-600 hover:text-blue-600 transition-all duration-200 font-medium text-sm uppercase tracking-wide"
            >
              Contact
            </button>
            <Button 
              onClick={handleGetDemo}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-2.5 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Get Demo
            </Button>
          </nav>

          <button 
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-100 bg-white/95 backdrop-blur-sm">
            <nav className="flex flex-col space-y-4">
              <div className="space-y-2">
                <div className="text-gray-600 font-medium text-sm uppercase tracking-wide">Platform</div>
                <div className="pl-4 space-y-2">
                  {platformServices.map((service) => (
                    <button
                      key={service.href}
                      onClick={() => handlePlatformNavigation(service.href)}
                      className="block text-gray-600 hover:text-blue-600 text-sm text-left w-full"
                    >
                      {service.name}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => {
                  handleSolutionsClick();
                  setIsMenuOpen(false);
                }}
                className="text-gray-600 hover:text-blue-600 font-medium text-sm uppercase tracking-wide text-left"
              >
                Solutions
              </button>
              <button 
                onClick={() => {
                  handleResourcesClick();
                  setIsMenuOpen(false);
                }}
                className="text-gray-600 hover:text-blue-600 font-medium text-sm uppercase tracking-wide text-left"
              >
                Resources
              </button>
              <button 
                onClick={() => {
                  handleContactClick();
                  setIsMenuOpen(false);
                }}
                className="text-gray-600 hover:text-blue-600 font-medium text-sm uppercase tracking-wide text-left"
              >
                Contact
              </button>
              <Button 
                onClick={() => {
                  handleGetDemo();
                  setIsMenuOpen(false);
                }}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white w-full mt-4 py-2.5 rounded-lg font-semibold"
              >
                Get Demo
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
