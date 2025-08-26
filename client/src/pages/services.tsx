import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CTAFooter from "@/components/cta-footer";
import { Code, Cloud, Zap, Lightbulb, BarChart3, Shield, CheckCircle, Kanban, Users, Settings } from "lucide-react";

const services = [
  {
    title: "Custom Software Development",
    description: "Transform your unique business requirements into powerful software solutions. Our experienced development team creates scalable, maintainable applications tailored to your specific needs.",
    benefits: [
      "Tailored to your exact business requirements",
      "Scalable architecture for future growth",
      "Modern technology stack and best practices",
      "Ongoing maintenance and support"
    ],
    technologies: ["React", "Node.js", "Python", "Java", ".NET"],
    icon: Code,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    title: "Cloud Migration & Integration",
    description: "Seamlessly transition your infrastructure to the cloud with minimal downtime. We handle everything from planning to execution, ensuring your data remains secure throughout the process.",
    benefits: [
      "Reduced infrastructure costs",
      "Improved scalability and flexibility",
      "Enhanced security and compliance",
      "24/7 monitoring and support"
    ],
    technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"],
    icon: Cloud,
    image: "https://images.unsplash.com/photo-1451187580459-43d4b1323b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    title: "Automation of Manual Processes",
    description: "Eliminate time-consuming manual tasks with intelligent automation solutions. Our workflow automation tools help you reduce errors, improve efficiency, and free up your team for strategic work.",
    benefits: [
      "Significant time and cost savings",
      "Reduced human error rates",
      "Improved process consistency",
      "Enhanced employee satisfaction"
    ],
    technologies: ["RPA", "Power Automate", "Zapier", "Custom APIs"],
    icon: Zap,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    title: "IT Consulting & Strategy",
    description: "Get expert guidance on technology decisions that align with your business goals. Our consultants help you develop comprehensive IT strategies that drive growth and competitive advantage.",
    benefits: [
      "Strategic technology roadmap",
      "Vendor selection and management",
      "Digital transformation planning",
      "Risk assessment and mitigation"
    ],
    technologies: ["ITIL", "TOGAF", "Agile", "DevOps"],
    icon: Lightbulb,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    title: "Data Analytics & Business Intelligence",
    description: "Turn your data into actionable insights with our comprehensive analytics solutions. From data warehousing to visualization, we help you make informed decisions based on real-time data.",
    benefits: [
      "Real-time business insights",
      "Improved decision-making capabilities",
      "Automated reporting and dashboards",
      "Predictive analytics capabilities"
    ],
    technologies: ["Power BI", "Tableau", "SQL Server", "Python", "R"],
    icon: BarChart3,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    title: "Project Management System (PMS)",
    description: "Comprehensive project management solutions that streamline workflows, track progress, and ensure successful project delivery across your organization.",
    benefits: [
      "Real-time project tracking and reporting",
      "Resource allocation and scheduling optimization",
      "Team collaboration and communication tools",
      "Budget management and cost control",
      "Automated notifications and milestone alerts"
    ],
    technologies: ["Microsoft Project", "Jira", "Asana", "Monday.com", "Custom PMS Solutions"],
    icon: Kanban,
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    title: "Customer Relationship Management (CRM)",
    description: "Advanced CRM systems that help you manage customer interactions, optimize sales pipelines, and build lasting relationships that drive business growth.",
    benefits: [
      "360-degree customer view and insights",
      "Sales pipeline automation and tracking",
      "Lead scoring and nurturing workflows",
      "Customer service integration and ticketing",
      "Advanced analytics and performance reporting"
    ],
    technologies: ["Salesforce", "HubSpot", "Pipedrive", "Custom CRM Development", "API Integrations"],
    icon: Users,
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    title: "Odoo ERP Implementation",
    description: "Complete Odoo ERP solutions covering all business processes from accounting and inventory to HR, e-commerce, and manufacturing management.",
    benefits: [
      "Integrated business management platform",
      "Customizable modules and workflows",
      "Real-time business intelligence and reporting",
      "Multi-company and multi-currency support",
      "Seamless third-party system integrations"
    ],
    technologies: ["Odoo", "Python", "PostgreSQL", "XML", "JavaScript", "Custom Module Development"],
    icon: Settings,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  },
  {
    title: "Cybersecurity Solutions",
    description: "Protect your digital assets with our comprehensive cybersecurity services. From threat assessment to incident response, we provide multi-layered security solutions tailored to your risk profile.",
    benefits: [
      "Comprehensive threat protection",
      "Compliance with industry standards",
      "24/7 security monitoring",
      "Incident response and recovery"
    ],
    technologies: ["Firewall", "SIEM", "Endpoint Protection", "Encryption"],
    icon: Shield,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
  }
];

export default function Services() {
  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-tech-blue to-tech-blue-dark dark:from-gray-800 dark:to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-services-hero-title">
            Comprehensive IT Solutions
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto" data-testid="text-services-hero-description">
            From custom software development to cybersecurity, we provide end-to-end IT services that transform your business operations and drive sustainable growth.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`} data-testid={`service-section-${index}`}>
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="text-tech-blue mb-6">
                      <IconComponent className="h-16 w-16" />
                    </div>
                    <h2 className="text-3xl font-bold text-foreground dark:text-foreground mb-4" data-testid={`text-service-title-${index}`}>
                      {service.title}
                    </h2>
                    <p className="text-lg text-muted-foreground dark:text-muted-foreground mb-6" data-testid={`text-service-description-${index}`}>
                      {service.description}
                    </p>
                    
                    <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-4">Key Benefits:</h3>
                    <ul className="space-y-2 mb-6">
                      {service.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start" data-testid={`text-benefit-${index}-${benefitIndex}`}>
                          <CheckCircle className="text-tech-green mr-2 h-5 w-5 mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground dark:text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground dark:text-foreground mb-2">Technologies:</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary" className="bg-muted text-tech-blue" data-testid={`badge-tech-${index}-${techIndex}`}>
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <Button 
                      className="bg-tech-blue text-white hover:bg-tech-blue-dark" 
                      data-testid={`button-quote-${index}`}
                      onClick={() => window.location.href = '/consultation'}
                    >
                      Request a Quote
                    </Button>
                  </div>
                  
                  <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                    <img 
                      src={service.image}
                      alt={`${service.title} illustration`}
                      className="rounded-xl shadow-lg w-full h-auto"
                      data-testid={`img-service-${index}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTAFooter />
    </div>
  );
}
