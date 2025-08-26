import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Calendar, Users, TrendingUp, Award } from "lucide-react";

const portfolioProjects = [
  {
    title: "Healthcare Management System",
    client: "Regional Medical Center",
    industry: "Healthcare",
    duration: "8 months",
    teamSize: "6 developers",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
    description: "Complete digital transformation of patient management, appointment scheduling, and medical records system serving 50,000+ patients.",
    results: [
      "75% reduction in appointment scheduling time",
      "90% improvement in patient data accessibility",
      "60% decrease in administrative workload"
    ],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "Healthcare"
  },
  {
    title: "E-Commerce Platform Modernization",
    client: "RetailTech Solutions",
    industry: "Retail",
    duration: "12 months", 
    teamSize: "8 developers",
    technologies: ["Next.js", "Python", "MongoDB", "Stripe", "Redis"],
    description: "Migration from legacy monolith to modern microservices architecture with enhanced user experience and payment processing.",
    results: [
      "300% increase in transaction processing speed",
      "45% improvement in conversion rates",
      "99.9% uptime achievement"
    ],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "E-commerce"
  },
  {
    title: "Manufacturing Process Automation",
    client: "Industrial Dynamics Corp",
    industry: "Manufacturing",
    duration: "10 months",
    teamSize: "5 developers",
    technologies: ["IoT Sensors", "Python", "TensorFlow", "Azure", "PowerBI"],
    description: "Implementation of smart factory solutions with predictive maintenance, quality control automation, and real-time production monitoring.",
    results: [
      "40% reduction in production downtime",
      "25% improvement in product quality",
      "30% decrease in maintenance costs"
    ],
    image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "Manufacturing"
  },
  {
    title: "Financial Services Digital Platform",
    client: "Community Bank Network",
    industry: "Finance",
    duration: "14 months",
    teamSize: "10 developers",
    technologies: ["Angular", "Java", "Oracle", "Kubernetes", "Jenkins"],
    description: "Development of comprehensive digital banking platform with mobile app, online banking, and automated loan processing systems.",
    results: [
      "80% faster loan approval process",
      "95% customer satisfaction rating",
      "50% increase in digital adoption"
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "Finance"
  },
  {
    title: "Educational Technology Suite",
    client: "Metro School District",
    industry: "Education",
    duration: "6 months",
    teamSize: "4 developers",
    technologies: ["Vue.js", "Laravel", "MySQL", "WebRTC", "Canvas API"],
    description: "Custom learning management system with virtual classroom capabilities, student progress tracking, and parent communication portal.",
    results: [
      "65% improvement in student engagement",
      "90% reduction in administrative tasks",
      "100% remote learning capability"
    ],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "Education"
  },
  {
    title: "Supply Chain Optimization Platform",
    client: "Global Logistics Inc",
    industry: "Logistics",
    duration: "16 months",
    teamSize: "12 developers",
    technologies: ["React", "Django", "PostgreSQL", "GraphQL", "Docker"],
    description: "End-to-end supply chain visibility platform with real-time tracking, predictive analytics, and automated inventory management.",
    results: [
      "35% reduction in shipping costs",
      "50% improvement in delivery accuracy",
      "70% faster order processing"
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "Logistics"
  },
  {
    title: "Comprehensive Odoo ERP Implementation",
    client: "TechManufacturing Corp",
    industry: "Manufacturing",
    duration: "18 months",
    teamSize: "8 developers",
    technologies: ["Odoo", "Python", "PostgreSQL", "JavaScript", "XML", "Custom Modules"],
    description: "Complete business transformation with integrated Odoo ERP covering sales, inventory, manufacturing, HR, and accounting processes.",
    results: [
      "85% improvement in operational efficiency",
      "60% reduction in manual data entry",
      "Real-time visibility across all departments"
    ],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "ERP"
  },
  {
    title: "Advanced CRM & Project Management Suite",
    client: "GrowthTech Solutions",
    industry: "Consulting",
    duration: "12 months",
    teamSize: "6 developers",
    technologies: ["Salesforce", "Monday.com", "Custom APIs", "Power BI", "Integration Platform"],
    description: "Integrated CRM and project management solution connecting customer relationships with project delivery and resource planning.",
    results: [
      "200% increase in lead conversion rates",
      "90% improvement in project delivery times",
      "Unified view of customer journey and project status"
    ],
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "CRM/PMS"
  }
];

const industryCategories = ["All", "Healthcare", "Retail", "Manufacturing", "Finance", "Education", "Logistics", "ERP", "CRM/PMS"];

export default function Portfolio() {
  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-tech-blue to-tech-blue-dark dark:from-gray-800 dark:to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-portfolio-hero-title">
            Our Success Stories
          </h1>
          <p className="text-xl text-blue-100 dark:text-gray-300 max-w-3xl mx-auto" data-testid="text-portfolio-hero-description">
            Explore how we've helped businesses across industries achieve digital transformation success through innovative IT solutions.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div data-testid="stat-projects">
              <div className="text-4xl font-bold text-tech-blue mb-2">500+</div>
              <div className="text-muted-foreground dark:text-muted-foreground">Projects Completed</div>
            </div>
            <div data-testid="stat-clients">
              <div className="text-4xl font-bold text-tech-blue mb-2">200+</div>
              <div className="text-muted-foreground dark:text-muted-foreground">Happy Clients</div>
            </div>
            <div data-testid="stat-industries">
              <div className="text-4xl font-bold text-tech-blue mb-2">15+</div>
              <div className="text-muted-foreground dark:text-muted-foreground">Industries Served</div>
            </div>
            <div data-testid="stat-satisfaction">
              <div className="text-4xl font-bold text-tech-blue mb-2">98%</div>
              <div className="text-muted-foreground dark:text-muted-foreground">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 bg-muted dark:bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-portfolio-title">
              Featured Case Studies
            </h2>
            <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto" data-testid="text-portfolio-description">
              Real results from real clients across diverse industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioProjects.map((project, index) => (
              <Card key={index} className="bg-card dark:bg-card hover:shadow-xl dark:hover:shadow-white/5 transition-all duration-300" data-testid={`card-portfolio-${index}`}>
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={project.image}
                    alt={`${project.title} case study`}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    data-testid={`img-portfolio-${index}`}
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-tech-blue text-white">{project.category}</Badge>
                    <div className="text-sm text-muted-foreground dark:text-muted-foreground">{project.duration}</div>
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground dark:text-foreground" data-testid={`text-portfolio-title-${index}`}>
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground dark:text-muted-foreground" data-testid={`text-portfolio-client-${index}`}>
                    {project.client} • {project.industry}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground mb-4" data-testid={`text-portfolio-description-${index}`}>
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-foreground dark:text-foreground mb-2">Key Results:</h4>
                    <ul className="space-y-1">
                      {project.results.map((result, resultIndex) => (
                        <li key={resultIndex} className="flex items-start text-sm" data-testid={`text-result-${index}-${resultIndex}`}>
                          <TrendingUp className="h-4 w-4 text-tech-green mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground dark:text-muted-foreground">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-foreground dark:text-foreground mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs" data-testid={`badge-tech-${index}-${techIndex}`}>
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground dark:text-muted-foreground mb-4">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {project.teamSize}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {project.duration}
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    className="w-full text-tech-blue border-tech-blue hover:bg-tech-blue hover:text-white"
                    data-testid={`button-case-study-${index}`}
                    onClick={() => window.location.href = '/consultation'}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Discuss Similar Project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-background dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <Award className="h-16 w-16 text-tech-blue mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-cta-title">
              Ready to Create Your Success Story?
            </h2>
            <p className="text-xl text-muted-foreground dark:text-muted-foreground mb-8" data-testid="text-cta-description">
              Join the ranks of successful businesses that have transformed their operations with TechTide Innovations. 
              Let's discuss how we can help you achieve similar results.
            </p>
            <Button 
              size="lg"
              className="bg-tech-green text-white hover:bg-green-600 transition-all duration-300 transform hover:scale-105"
              data-testid="button-start-project"
              onClick={() => window.location.href = '/consultation'}
            >
              Start Your Project
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}