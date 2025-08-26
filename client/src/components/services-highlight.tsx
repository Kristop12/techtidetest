import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Cloud, Zap, BarChart3, Shield, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description: "Tailored software solutions designed to meet your unique business requirements and objectives."
  },
  {
    icon: Cloud,
    title: "Cloud Migration & Integration",
    description: "Seamless transition to cloud infrastructure with minimal downtime and maximum security."
  },
  {
    icon: Zap,
    title: "Process Automation",
    description: "Eliminate manual processes with intelligent automation solutions that boost efficiency."
  },
  {
    icon: BarChart3,
    title: "Data Analytics & BI",
    description: "Transform raw data into actionable insights for informed business decision-making."
  },
  {
    icon: Shield,
    title: "Cybersecurity Solutions",
    description: "Comprehensive security measures to protect your digital assets and sensitive data."
  },
  {
    icon: Lightbulb,
    title: "IT Consulting & Strategy",
    description: "Expert guidance to align your technology investments with business goals."
  }
];

export default function ServicesHighlight() {
  return (
    <section className="py-20 bg-background dark:bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-services-title">
            Our Core Services
          </h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-description">
            Comprehensive IT solutions designed to modernize your business operations and drive sustainable growth
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="bg-card dark:bg-card hover:shadow-xl dark:hover:shadow-white/5 transition-all duration-300 transform hover:-translate-y-2 group" data-testid={`card-service-${index}`}>
                <CardHeader>
                  <div className="text-tech-blue mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-12 w-12" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground dark:text-foreground">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground dark:text-muted-foreground mb-6">
                    {service.description}
                  </CardDescription>
                  <Button 
                    variant="ghost" 
                    className="text-tech-blue hover:text-tech-blue-dark p-0 h-auto font-semibold"
                    data-testid={`button-learn-more-${index}`}
                    onClick={() => window.location.href = '/services'}
                  >
                    Learn More →
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
