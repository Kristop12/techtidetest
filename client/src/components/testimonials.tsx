import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    position: "CEO, RetailPlus Solutions",
    content: "TechTide Innovations transformed our entire inventory management system. What used to take hours now happens automatically. Our efficiency has increased by 300%.",
    rating: 5
  },
  {
    name: "Michael Chen",
    position: "Operations Director, ManufacturingCorp",
    content: "The cloud migration was seamless, and their automation solutions have saved us over $50,000 annually. Exceptional service and technical expertise.",
    rating: 5
  },
  {
    name: "Lisa Rodriguez",
    position: "CTO, HealthTech Innovations",
    content: "Their cybersecurity implementation gave us peace of mind and helped us achieve HIPAA compliance. The team's professionalism is unmatched.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-muted dark:bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-testimonials-title">
            What Our Clients Say
          </h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground" data-testid="text-testimonials-subtitle">
            Trusted by businesses across industries for reliable IT solutions
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card dark:bg-card shadow-lg dark:shadow-white/5" data-testid={`card-testimonial-${index}`}>
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-foreground dark:text-foreground mb-6 italic" data-testid={`text-testimonial-content-${index}`}>
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-semibold text-foreground dark:text-foreground" data-testid={`text-testimonial-name-${index}`}>
                    {testimonial.name}
                  </p>
                  <p className="text-muted-foreground dark:text-muted-foreground text-sm" data-testid={`text-testimonial-position-${index}`}>
                    {testimonial.position}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
