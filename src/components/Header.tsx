
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleGetDemo = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <Logo size="md" />
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                InfraWatch
              </span>
              <div className="text-xs text-gray-500 -mt-1">by H&H IT Solutions</div>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-600 hover:text-blue-600 transition-all duration-200 font-medium text-sm uppercase tracking-wide">
              Platform
            </a>
            <a href="#solutions" className="text-gray-600 hover:text-blue-600 transition-all duration-200 font-medium text-sm uppercase tracking-wide">
              Solutions
            </a>
            <a href="#about" className="text-gray-600 hover:text-blue-600 transition-all duration-200 font-medium text-sm uppercase tracking-wide">
              Resources
            </a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-all duration-200 font-medium text-sm uppercase tracking-wide">
              Contact
            </a>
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
              <a href="#services" className="text-gray-600 hover:text-blue-600 font-medium text-sm uppercase tracking-wide">Platform</a>
              <a href="#solutions" className="text-gray-600 hover:text-blue-600 font-medium text-sm uppercase tracking-wide">Solutions</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 font-medium text-sm uppercase tracking-wide">Resources</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600 font-medium text-sm uppercase tracking-wide">Contact</a>
              <Button 
                onClick={handleGetDemo}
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
