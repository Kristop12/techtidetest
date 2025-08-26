import { Link } from "wouter";
import logoPath from "@assets/Screenshot 2025-08-25 114106_1756184473113.png";

const Logo = () => (
  <div className="flex items-center space-x-3">
    <img 
      src={logoPath}
      alt="TechTide Innovations Logo"
      className="h-10 w-auto"
    />
  </div>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 text-gray-300 dark:text-gray-400 max-w-md" data-testid="text-footer-description">
              Empowering businesses through digital innovation. We transform manual processes into efficient digital systems that drive growth and competitive advantage.
            </p>
            <p className="mt-2 text-sm text-gray-400 dark:text-gray-500" data-testid="text-footer-tagline">
              Digitize. Automate. Innovate.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="text-quick-links-title">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 dark:text-gray-400 hover:text-tech-green transition-colors duration-200" data-testid="link-footer-home">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 dark:text-gray-400 hover:text-tech-green transition-colors duration-200" data-testid="link-footer-about">About</Link></li>
              <li><Link to="/services" className="text-gray-300 dark:text-gray-400 hover:text-tech-green transition-colors duration-200" data-testid="link-footer-services">Services</Link></li>
              <li><Link to="/portfolio" className="text-gray-300 dark:text-gray-400 hover:text-tech-green transition-colors duration-200" data-testid="link-footer-portfolio">Portfolio</Link></li>
              <li><Link to="/blog" className="text-gray-300 dark:text-gray-400 hover:text-tech-green transition-colors duration-200" data-testid="link-footer-blog">Blog</Link></li>
              <li><Link to="/contact" className="text-gray-300 dark:text-gray-400 hover:text-tech-green transition-colors duration-200" data-testid="link-footer-contact">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="text-services-list-title">Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-300 dark:text-gray-400">Custom Software Development</li>
              <li className="text-gray-300 dark:text-gray-400">Cloud Migration</li>
              <li className="text-gray-300 dark:text-gray-400">Process Automation</li>
              <li className="text-gray-300 dark:text-gray-400">IT Consulting</li>
              <li className="text-gray-300 dark:text-gray-400">Data Analytics</li>
              <li className="text-gray-300 dark:text-gray-400">Cybersecurity</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 dark:border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 dark:text-gray-500" data-testid="text-copyright">
            © {currentYear} TechTide Innovations. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
