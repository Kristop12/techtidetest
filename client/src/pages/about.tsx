import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Shield, Target } from "lucide-react";

const values = [
  {
    title: "Innovation",
    description: "We stay at the forefront of technology trends to deliver cutting-edge solutions.",
    icon: Lightbulb
  },
  {
    title: "Reliability",
    description: "Our solutions are built to last with robust architecture and ongoing support.",
    icon: Shield
  },
  {
    title: "Customer-Centricity",
    description: "Every solution is tailored to meet our clients' unique business requirements.",
    icon: Target
  }
];

const timeline = [
  { year: "2020", event: "TechTide Innovations founded with a vision to digitize business processes" },
  { year: "2021", event: "Launched our first automation solution, helping 50+ businesses streamline operations" },
  { year: "2022", event: "Expanded to cloud migration services, completing 100+ successful migrations" },
  { year: "2023", event: "Introduced AI-powered analytics, serving 200+ clients across various industries" },
  { year: "2024", event: "Established cybersecurity division, protecting over 500 businesses" }
];

export default function About() {
  return (
    <div className="pt-8">
      {/* Mission Statement */}
      <section className="py-16 bg-background dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground dark:text-foreground mb-6" data-testid="text-mission-title">
                Empowering Businesses Through 
                <span className="text-tech-blue"> Digital Innovation</span>
              </h1>
              <p className="text-xl text-muted-foreground dark:text-muted-foreground mb-6" data-testid="text-mission-statement">
                At TechTide Innovations, we believe that every business deserves access to modern technology solutions that drive growth, efficiency, and competitive advantage.
              </p>
              <p className="text-lg text-muted-foreground dark:text-muted-foreground" data-testid="text-mission-description">
                Our mission is to bridge the gap between traditional business operations and the digital future, helping organizations of all sizes harness the power of technology to achieve their goals.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Team collaboration and innovation"
                className="rounded-2xl shadow-lg"
                data-testid="img-team-collaboration"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted dark:bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-values-title">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground dark:text-muted-foreground" data-testid="text-values-subtitle">
              The principles that guide our approach to every project
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="bg-card dark:bg-card shadow-lg dark:shadow-white/5 text-center" data-testid={`card-value-${index}`}>
                  <CardHeader>
                    <div className="text-tech-blue mb-4 flex justify-center">
                      <IconComponent className="h-12 w-12" />
                    </div>
                    <CardTitle className="text-2xl font-semibold text-foreground dark:text-foreground">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground dark:text-muted-foreground">{value.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-background dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-team-title">
              Meet Our Experts
            </h2>
            <p className="text-xl text-muted-foreground dark:text-muted-foreground" data-testid="text-team-subtitle">
              A diverse team of technology professionals dedicated to your success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="card-team-member-0">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
                alt="Alex Thompson - CEO and Founder"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                data-testid="img-team-alex"
              />
              <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-2" data-testid="text-team-name-alex">Alex Thompson</h3>
              <p className="text-tech-blue font-medium mb-2" data-testid="text-team-position-alex">CEO & Founder</p>
              <p className="text-muted-foreground dark:text-muted-foreground" data-testid="text-team-bio-alex">15+ years in enterprise technology solutions and digital transformation strategies.</p>
            </div>
            
            <div className="text-center" data-testid="card-team-member-1">
              <img 
                src="https://images.unsplash.com/photo-1494790108755-2616b612b577?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
                alt="Maria Garcia - CTO"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                data-testid="img-team-maria"
              />
              <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-2" data-testid="text-team-name-maria">Maria Garcia</h3>
              <p className="text-tech-blue font-medium mb-2" data-testid="text-team-position-maria">Chief Technology Officer</p>
              <p className="text-muted-foreground dark:text-muted-foreground" data-testid="text-team-bio-maria">Cloud architecture specialist with expertise in scalable automation solutions.</p>
            </div>
            
            <div className="text-center" data-testid="card-team-member-2">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
                alt="David Kim - Head of Cybersecurity"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                data-testid="img-team-david"
              />
              <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-2" data-testid="text-team-name-david">David Kim</h3>
              <p className="text-tech-blue font-medium mb-2" data-testid="text-team-position-david">Head of Cybersecurity</p>
              <p className="text-muted-foreground dark:text-muted-foreground" data-testid="text-team-bio-david">Certified security professional ensuring robust protection for all client systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-muted dark:bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-timeline-title">
              Our Journey
            </h2>
            <p className="text-xl text-muted-foreground dark:text-muted-foreground" data-testid="text-timeline-subtitle">
              Key milestones in our mission to digitize business operations
            </p>
          </div>
          
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex items-start space-x-4" data-testid={`timeline-item-${index}`}>
                <div className="flex-shrink-0 w-16 h-16 bg-tech-blue rounded-full flex items-center justify-center text-white font-bold">
                  {item.year}
                </div>
                <Card className="flex-1 shadow-md dark:shadow-white/5">
                  <CardContent className="p-6">
                    <p className="text-foreground dark:text-foreground">{item.event}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
