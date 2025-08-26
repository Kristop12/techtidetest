import { Button } from "@/components/ui/button";

export default function CTAFooter() {
  return (
    <section className="bg-tech-blue dark:bg-gray-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-cta-title">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto" data-testid="text-cta-description">
          Join hundreds of companies that have modernized their operations with our IT solutions. Get started with a free consultation today.
        </p>
        <Button 
          size="lg"
          className="bg-tech-green text-white hover:bg-green-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl group"
          data-testid="button-schedule-consultation"
          onClick={() => window.location.href = '/consultation'}
        >
          Schedule Free Consultation
          <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
        </Button>
      </div>
    </section>
  );
}
