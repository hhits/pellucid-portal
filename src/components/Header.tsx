import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Link, useNavigate } from "react-router-dom";
import Logo from "@/components/Logo";
import { platformNavLinks, solutionNavLinks, sectionLinks } from "@/lib/siteConfig";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleScrollOrNavigate = (hash: string) => {
    navigate(`/#${hash}`);
    setIsMenuOpen(false);
  };

  const handlePlatformNavigation = (href: string) => {
    navigate(href);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-slate-950/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3">
            <Logo size="md" />
            <div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Pellucid
              </span>
              <div className="text-[11px] font-mono uppercase tracking-widest text-cyan-400/80 -mt-1">by H&H IT Solutions</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-slate-300 hover:text-cyan-400 transition-all duration-200 font-medium text-sm uppercase tracking-wide bg-transparent hover:bg-transparent data-[active]:bg-transparent data-[state=open]:bg-transparent">
                    Platform
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-80 gap-1 p-3 bg-slate-950 border border-white/10 rounded-lg shadow-2xl">
                      {platformNavLinks.map((service) => (
                        <button
                          key={service.path}
                          onClick={() => handlePlatformNavigation(service.path)}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-white/5 hover:text-cyan-400 focus:bg-white/5 focus:text-cyan-400 text-left w-full text-slate-200"
                        >
                          <div className="text-sm font-medium leading-none">{service.label}</div>
                        </button>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            {sectionLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleScrollOrNavigate(link.id)}
                className="text-slate-300 hover:text-cyan-400 transition-all duration-200 font-medium text-sm uppercase tracking-wide"
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => handleScrollOrNavigate("contact")}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-2.5 rounded-md font-semibold shadow-[0_0_20px_-4px_rgba(34,211,238,0.6)] transition-all duration-200"
            >
              Get Demo
            </Button>
          </nav>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-white/10 bg-slate-950/95 backdrop-blur-md">
            <nav className="flex flex-col space-y-4">
              <div className="space-y-2">
                <div className="text-slate-400 font-medium text-sm uppercase tracking-wide">Platform</div>
                <div className="pl-4 space-y-2">
                  {platformNavLinks.map((service) => (
                    <button
                      key={service.path}
                      onClick={() => handlePlatformNavigation(service.path)}
                      className="block text-slate-300 hover:text-cyan-400 text-sm text-left w-full"
                    >
                      {service.label}
                    </button>
                  ))}
                </div>
              </div>
              {sectionLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    handleScrollOrNavigate(link.id);
                    setIsMenuOpen(false);
                  }}
                  className="text-slate-300 hover:text-cyan-400 font-medium text-sm uppercase tracking-wide text-left"
                >
                  {link.label}
                </button>
              ))}
              <Button
                onClick={() => {
                  handleScrollOrNavigate("contact");
                  setIsMenuOpen(false);
                }}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 w-full mt-4 py-2.5 rounded-md font-semibold"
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
