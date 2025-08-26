import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-tech-blue to-tech-blue-dark text-white py-20 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-hero-title">
              Transform Your Business with 
              <span className="text-tech-green"> Cutting-Edge</span> IT Solutions
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 dark:text-blue-100" data-testid="text-hero-tagline">
              Digitize. Automate. Innovate.
            </p>
            <p className="text-lg mb-8 text-blue-200 dark:text-blue-200 max-w-2xl" data-testid="text-hero-description">
              Empower your organization with comprehensive IT solutions that transform manual processes into efficient digital systems. Join hundreds of businesses that have modernized their operations with TechTide Innovations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg"
                className="bg-tech-green text-white hover:bg-green-600 transition-all duration-300 transform hover:scale-105"
                data-testid="button-get-consultation"
                onClick={() => window.location.href = '/consultation'}
              >
                Get Free Consultation
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-black dark:hover:text-white dark:hover:bg-gray-700 transition-all duration-300"
                data-testid="button-view-services"
                onClick={() => window.location.href = '/services'}
              >
                View Our Services
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Digital transformation and technology innovation"
              className="rounded-2xl shadow-2xl"
              data-testid="img-hero-illustration"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
