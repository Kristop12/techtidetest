import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, Calendar, Clock, Users, Award } from "lucide-react";

const consultationBenefits = [
  {
    icon: CheckCircle,
    title: "Comprehensive Assessment",
    description: "Complete analysis of your current IT infrastructure and business processes"
  },
  {
    icon: Calendar,
    title: "Personalized Roadmap",
    description: "Custom digital transformation plan tailored to your business goals"
  },
  {
    icon: Clock,
    title: "Quick Implementation",
    description: "Fast-track solutions that deliver immediate value and ROI"
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Direct access to our team of certified IT professionals"
  }
];

const serviceAreas = [
  "Custom Software Development",
  "Project Management System (PMS)",
  "Customer Relationship Management (CRM)",
  "Odoo ERP Implementation",
  "Cloud Migration & Infrastructure",
  "Business Process Automation",
  "IT Consulting & Strategy",
  "Data Analytics & Business Intelligence",
  "Cybersecurity Solutions",
  "Legacy System Modernization",
  "Digital Transformation Strategy"
];

export default function Consultation() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    jobTitle: "",
    companySize: "",
    serviceArea: "",
    currentChallenges: "",
    timeline: "",
    budget: "",
    preferredContactMethod: "",
    agreeToTerms: false
  });

  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeToTerms) {
      toast({
        title: "Agreement Required",
        description: "Please agree to our terms and privacy policy to continue.",
        variant: "destructive"
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "Consultation Scheduled!",
      description: "We'll contact you within 24 hours to schedule your free consultation.",
    });

    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      jobTitle: "",
      companySize: "",
      serviceArea: "",
      currentChallenges: "",
      timeline: "",
      budget: "",
      preferredContactMethod: "",
      agreeToTerms: false
    });
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-tech-blue to-tech-blue-dark dark:from-gray-800 dark:to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-consultation-hero-title">
            Get Your Free IT Consultation
          </h1>
          <p className="text-xl text-blue-100 dark:text-gray-300 max-w-3xl mx-auto" data-testid="text-consultation-hero-description">
            Discover how TechTide Innovations can transform your business with cutting-edge IT solutions. 
            Our experts will assess your needs and provide a customized roadmap for digital success.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-background dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-benefits-title">
              What You'll Get in Your Free Consultation
            </h2>
            <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto" data-testid="text-benefits-description">
              A comprehensive 60-minute session with our IT experts, absolutely free
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {consultationBenefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="bg-card dark:bg-card text-center" data-testid={`card-benefit-${index}`}>
                  <CardHeader>
                    <div className="text-tech-blue mb-4 flex justify-center">
                      <IconComponent className="h-12 w-12" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-foreground dark:text-foreground">
                      {benefit.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground dark:text-muted-foreground">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-16 bg-muted dark:bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-foreground dark:text-foreground text-center" data-testid="text-form-title">
                Schedule Your Free Consultation
              </CardTitle>
              <CardDescription className="text-center text-lg">
                Fill out the form below and we'll contact you within 24 hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      required
                      data-testid="input-first-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      required
                      data-testid="input-last-name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                      data-testid="input-email"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                      data-testid="input-phone"
                    />
                  </div>
                </div>

                {/* Company Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="company">Company Name *</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      required
                      data-testid="input-company"
                    />
                  </div>
                  <div>
                    <Label htmlFor="jobTitle">Job Title</Label>
                    <Input
                      id="jobTitle"
                      value={formData.jobTitle}
                      onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                      data-testid="input-job-title"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="companySize">Company Size</Label>
                    <Select value={formData.companySize} onValueChange={(value) => handleInputChange("companySize", value)}>
                      <SelectTrigger data-testid="select-company-size">
                        <SelectValue placeholder="Select company size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10">1-10 employees</SelectItem>
                        <SelectItem value="11-50">11-50 employees</SelectItem>
                        <SelectItem value="51-200">51-200 employees</SelectItem>
                        <SelectItem value="201-1000">201-1000 employees</SelectItem>
                        <SelectItem value="1000+">1000+ employees</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="serviceArea">Primary Interest</Label>
                    <Select value={formData.serviceArea} onValueChange={(value) => handleInputChange("serviceArea", value)}>
                      <SelectTrigger data-testid="select-service-area">
                        <SelectValue placeholder="Select service area" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceAreas.map((area) => (
                          <SelectItem key={area} value={area}>
                            {area}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="currentChallenges">Current IT Challenges</Label>
                  <Textarea
                    id="currentChallenges"
                    value={formData.currentChallenges}
                    onChange={(e) => handleInputChange("currentChallenges", e.target.value)}
                    placeholder="Describe your current IT challenges and what you hope to achieve..."
                    rows={4}
                    data-testid="textarea-challenges"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="timeline">Project Timeline</Label>
                    <Select value={formData.timeline} onValueChange={(value) => handleInputChange("timeline", value)}>
                      <SelectTrigger data-testid="select-timeline">
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate (0-3 months)</SelectItem>
                        <SelectItem value="short-term">Short-term (3-6 months)</SelectItem>
                        <SelectItem value="medium-term">Medium-term (6-12 months)</SelectItem>
                        <SelectItem value="long-term">Long-term (12+ months)</SelectItem>
                        <SelectItem value="exploring">Just exploring options</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="budget">Budget Range</Label>
                    <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                      <SelectTrigger data-testid="select-budget">
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-10k">Under $10,000</SelectItem>
                        <SelectItem value="10k-50k">$10,000 - $50,000</SelectItem>
                        <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                        <SelectItem value="100k-500k">$100,000 - $500,000</SelectItem>
                        <SelectItem value="500k+">$500,000+</SelectItem>
                        <SelectItem value="discuss">Prefer to discuss</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="preferredContactMethod">Preferred Contact Method</Label>
                  <Select value={formData.preferredContactMethod} onValueChange={(value) => handleInputChange("preferredContactMethod", value)}>
                    <SelectTrigger data-testid="select-contact-method">
                      <SelectValue placeholder="Select preferred contact method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="phone">Phone Call</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="video">Video Conference</SelectItem>
                      <SelectItem value="in-person">In-Person Meeting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                    data-testid="checkbox-terms"
                  />
                  <Label htmlFor="terms" className="text-sm">
                    I agree to TechTide Innovations' Terms of Service and Privacy Policy *
                  </Label>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-tech-blue text-white hover:bg-tech-blue-dark dark:bg-tech-blue dark:text-white dark:hover:bg-tech-blue-dark"
                  data-testid="button-submit-consultation"
                >
                  Schedule Free Consultation
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-background dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="trust-indicator-0">
              <Award className="h-12 w-12 text-tech-blue mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-2">500+ Projects Delivered</h3>
              <p className="text-muted-foreground dark:text-muted-foreground">Successfully completed projects across industries</p>
            </div>
            <div className="text-center" data-testid="trust-indicator-1">
              <Users className="h-12 w-12 text-tech-blue mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-2">15+ Years Experience</h3>
              <p className="text-muted-foreground dark:text-muted-foreground">Industry expertise in digital transformation</p>
            </div>
            <div className="text-center" data-testid="trust-indicator-2">
              <CheckCircle className="h-12 w-12 text-tech-blue mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-2">100% Satisfaction Rate</h3>
              <p className="text-muted-foreground dark:text-muted-foreground">Client success is our top priority</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}