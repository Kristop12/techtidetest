import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import logoPath from "@assets/Screenshot 2025-08-25 114106_1756184473113.png";

const Logo = () => (
  <div className="flex items-center space-x-3">
    <img 
      src={logoPath}
      alt="TechTide Innovations Logo"
      className="h-14 w-auto"
    />
  </div>
);

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="bg-background shadow-lg dark:shadow-white/5 sticky top-0 z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-18">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 transform hover:scale-105 transition-transform duration-300" data-testid="logo-link">
              <Logo />
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 ${
                  location === item.path
                    ? 'text-tech-blue bg-accent scale-105'
                    : 'text-foreground hover:text-tech-blue hover:bg-accent hover:shadow-lg'
                }`}
                data-testid={`nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
            <ThemeToggle />
            <Button 
              className="bg-tech-blue text-white hover:bg-tech-blue-dark dark:bg-tech-blue dark:text-white dark:hover:bg-tech-blue-dark transform hover:scale-105 hover:-translate-y-1 hover:shadow-lg transition-all duration-300" 
              data-testid="button-get-started"
              onClick={() => window.location.href = '/consultation'}
            >
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-tech-blue"
              data-testid="button-mobile-menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-t border-border">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location === item.path
                    ? 'text-tech-blue bg-accent'
                    : 'text-foreground hover:text-tech-blue hover:bg-accent'
                }`}
                onClick={() => setIsOpen(false)}
                data-testid={`mobile-nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
            <Button 
              className="w-full text-left bg-tech-blue text-white hover:bg-tech-blue-dark dark:bg-tech-blue dark:text-white dark:hover:bg-tech-blue-dark justify-start"
              data-testid="button-mobile-get-started"
              onClick={() => window.location.href = '/consultation'}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
