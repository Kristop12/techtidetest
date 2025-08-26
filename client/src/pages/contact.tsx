import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Clock, Facebook, Linkedin, Twitter, Instagram } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form processing
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Form submitted:', formData);
    
    toast({
      title: "Message sent successfully!",
      description: "We'll get back to you within 24 hours.",
    });
    
    setFormData({ name: '', email: '', company: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-muted dark:bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground dark:text-foreground mb-6" data-testid="text-contact-hero-title">
            Get In Touch
          </h1>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto" data-testid="text-contact-hero-description">
            Ready to transform your business with cutting-edge IT solutions? Our team of experts is here to help you digitize, automate, and innovate.
          </p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16 bg-background dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl font-bold text-foreground dark:text-foreground" data-testid="text-contact-form-title">
                    Send Us a Message
                  </CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        data-testid="input-name"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        data-testid="input-email"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="company">Company Name</Label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Enter your company name"
                        data-testid="input-company"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your project or requirements"
                        data-testid="textarea-message"
                      />
                    </div>
                    
                    <Button
                      type="submit"
                      className="w-full bg-tech-blue text-white hover:bg-tech-blue-dark"
                      disabled={isSubmitting}
                      data-testid="button-submit-form"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-foreground dark:text-foreground mb-6" data-testid="text-contact-info-title">
                Contact Information
              </h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4" data-testid="contact-info-email">
                  <Mail className="text-tech-blue h-6 w-6 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground dark:text-foreground">Email</h3>
                    <p className="text-muted-foreground dark:text-muted-foreground">info@techtideinnovations.com</p>
                    <p className="text-muted-foreground dark:text-muted-foreground">support@techtideinnovations.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="contact-info-phone">
                  <Phone className="text-tech-blue h-6 w-6 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground dark:text-foreground">Phone</h3>
                    <p className="text-muted-foreground dark:text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-muted-foreground dark:text-muted-foreground">+1 (555) 123-4568 (Support)</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="contact-info-address">
                  <MapPin className="text-tech-blue h-6 w-6 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground dark:text-foreground">Address</h3>
                    <p className="text-muted-foreground dark:text-muted-foreground">
                      123 Technology Drive<br />
                      Innovation Center, Suite 400<br />
                      San Francisco, CA 94105
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="contact-info-hours">
                  <Clock className="text-tech-blue h-6 w-6 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground dark:text-foreground">Business Hours</h3>
                    <p className="text-muted-foreground dark:text-muted-foreground">
                      Monday - Friday: 8:00 AM - 6:00 PM PST<br />
                      Saturday: 9:00 AM - 2:00 PM PST<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Social Media Links */}
              <div>
                <h3 className="font-semibold text-foreground dark:text-foreground mb-4" data-testid="text-follow-us">Follow Us</h3>
                <div className="flex space-x-4">
                  <Button variant="outline" size="icon" className="text-tech-blue hover:text-tech-blue-dark" data-testid="link-facebook">
                    <Facebook className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="text-tech-blue hover:text-tech-blue-dark" data-testid="link-linkedin">
                    <Linkedin className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="text-tech-blue hover:text-tech-blue-dark" data-testid="link-twitter">
                    <Twitter className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="text-tech-blue hover:text-tech-blue-dark" data-testid="link-instagram">
                    <Instagram className="h-5 w-5" />
                  </Button>
                </div>
              </div>
              
              <div className="mt-8">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                  alt="TechTide Innovations office location"
                  className="rounded-xl shadow-lg w-full h-auto"
                  data-testid="img-office-location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
