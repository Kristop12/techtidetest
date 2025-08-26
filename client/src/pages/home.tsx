import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  Cloud, 
  Shield, 
  Zap, 
  Code2, 
  BarChart3, 
  Cog, 
  CheckCircle,
  Star,
  TrendingUp,
  Users,
  Award,
  Play
} from "lucide-react";

const heroStats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "15+", label: "Years Experience" },
  { value: "200+", label: "Happy Clients" }
];

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Tailored solutions built with cutting-edge technology",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    icon: Cloud,
    title: "Cloud Migration & Infrastructure",
    description: "Seamless transition to scalable cloud environments",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    icon: Zap,
    title: "Business Process Automation",
    description: "Streamline operations with intelligent automation",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    icon: Shield,
    title: "Cybersecurity Solutions",
    description: "Comprehensive protection for your digital assets",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "CTO, InnovateCorps",
    content: "TechTide transformed our entire infrastructure. The results exceeded our expectations.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
  },
  {
    name: "Michael Chen",
    title: "CEO, DataFlow Systems",
    content: "Their expertise in automation saved us 40% in operational costs within the first year.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
  },
  {
    name: "Emily Rodriguez",
    title: "Director, HealthTech Solutions",
    content: "Professional, innovative, and delivered on time. Exactly what we needed for our digital transformation.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
  }
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section - Apple-inspired */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-8 bg-tech-blue/10 text-tech-blue border-tech-blue/20 hover:bg-tech-blue/20 transition-all duration-300" data-testid="badge-hero">
            ✨ Powering Digital Innovation Since 2009
          </Badge>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-tech-blue to-tech-blue-dark dark:from-white dark:via-blue-400 dark:to-blue-300 bg-clip-text text-transparent leading-tight" data-testid="text-hero-title">
            Think Different.
            <br />
            <span className="text-5xl md:text-7xl">Build Better.</span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto font-light leading-relaxed" data-testid="text-hero-subtitle">
            Transform your business with innovative IT solutions that drive real results. 
            From concept to deployment, we make technology work for you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button 
              size="lg"
              className="group bg-tech-blue text-white hover:bg-tech-blue-dark text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
              data-testid="button-get-started"
              onClick={() => window.location.href = '/consultation'}
            >
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="group border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-900 hover:text-white hover:border-gray-900 dark:hover:bg-white dark:hover:text-gray-900 dark:hover:border-white text-lg px-8 py-4 rounded-full transition-all duration-300"
              data-testid="button-watch-demo"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {heroStats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="text-4xl md:text-5xl font-bold text-tech-blue mb-2">{stat.value}</div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Showcase - Premium Cards */}
      <section className="py-32 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-tech-green/10 text-tech-green border-tech-green/20" data-testid="badge-services">
              Our Expertise
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-gray-900 dark:text-white" data-testid="text-services-title">
              Comprehensive IT Solutions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed" data-testid="text-services-description">
              We deliver end-to-end technology solutions that transform how your business operates, scales, and succeeds in the digital age.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="group bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden" data-testid={`card-service-${index}`}>
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      data-testid={`img-service-${index}`}
                    />
                  </div>
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      <div className="bg-tech-blue/10 dark:bg-tech-blue/20 p-3 rounded-2xl mr-4">
                        <IconComponent className="h-8 w-8 text-tech-blue" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white" data-testid={`text-service-title-${index}`}>
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6" data-testid={`text-service-description-${index}`}>
                      {service.description}
                    </p>
                    <Button 
                      variant="ghost" 
                      className="group text-tech-blue hover:text-tech-blue-dark p-0 text-lg font-semibold"
                      data-testid={`button-learn-more-${index}`}
                      onClick={() => window.location.href = '/services'}
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Showcase */}
      <section className="py-32 bg-gradient-to-r from-tech-blue to-tech-blue-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-circuit-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-6 bg-white/10 text-white border-white/20" data-testid="badge-technology">
                Advanced Technology Stack
              </Badge>
              <h2 className="text-5xl md:text-6xl font-bold mb-8" data-testid="text-technology-title">
                Built for the Future
              </h2>
              <p className="text-xl mb-8 text-blue-100 leading-relaxed" data-testid="text-technology-description">
                We leverage cutting-edge technologies and industry best practices to deliver solutions that scale with your business and adapt to tomorrow's challenges.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center" data-testid="feature-scalability">
                  <TrendingUp className="h-6 w-6 mr-3 text-tech-green" />
                  <span className="text-lg">99.9% Uptime</span>
                </div>
                <div className="flex items-center" data-testid="feature-security">
                  <Shield className="h-6 w-6 mr-3 text-tech-green" />
                  <span className="text-lg">Enterprise Security</span>
                </div>
                <div className="flex items-center" data-testid="feature-performance">
                  <Zap className="h-6 w-6 mr-3 text-tech-green" />
                  <span className="text-lg">Lightning Fast</span>
                </div>
                <div className="flex items-center" data-testid="feature-support">
                  <Users className="h-6 w-6 mr-3 text-tech-green" />
                  <span className="text-lg">24/7 Support</span>
                </div>
              </div>
              <Button 
                size="lg"
                className="bg-tech-green text-white hover:bg-green-600 text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
                data-testid="button-explore-tech"
                onClick={() => window.location.href = '/portfolio'}
              >
                Explore Our Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                  alt="Technology visualization"
                  className="w-full h-auto rounded-2xl"
                  data-testid="img-technology"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-32 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-tech-blue/10 text-tech-blue border-tech-blue/20" data-testid="badge-testimonials">
              Client Success Stories
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-gray-900 dark:text-white" data-testid="text-testimonials-title">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto" data-testid="text-testimonials-description">
              Don't just take our word for it. See what our clients say about working with TechTide Innovations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white dark:bg-gray-800 border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1" data-testid={`card-testimonial-${index}`}>
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6" data-testid={`text-testimonial-content-${index}`}>
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                      data-testid={`img-testimonial-${index}`}
                    />
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white" data-testid={`text-testimonial-name-${index}`}>
                        {testimonial.name}
                      </div>
                      <div className="text-gray-600 dark:text-gray-400" data-testid={`text-testimonial-title-${index}`}>
                        {testimonial.title}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Apple-inspired */}
      <section className="py-32 bg-gradient-to-r from-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-tech-blue/20 to-tech-blue-dark/20"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="h-20 w-20 mx-auto mb-8 text-tech-green" />
          <h2 className="text-5xl md:text-7xl font-bold mb-8" data-testid="text-cta-title">
            Ready to Transform?
          </h2>
          <p className="text-2xl mb-12 text-gray-300 leading-relaxed" data-testid="text-cta-description">
            Join hundreds of forward-thinking companies that have already transformed their operations with TechTide Innovations.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg"
              className="group bg-tech-green text-white hover:bg-green-600 text-xl px-10 py-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
              data-testid="button-start-journey"
              onClick={() => window.location.href = '/consultation'}
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 text-xl px-10 py-5 rounded-full transition-all duration-300"
              data-testid="button-view-portfolio"
              onClick={() => window.location.href = '/portfolio'}
            >
              View Portfolio
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
