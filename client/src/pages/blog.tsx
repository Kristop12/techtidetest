import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, User, Search, TrendingUp, BookOpen } from "lucide-react";

const blogPosts = [
  {
    title: "The Future of Cloud Computing: Trends to Watch in 2024",
    excerpt: "Explore the latest developments in cloud technology and how they're reshaping business operations worldwide.",
    author: "Alex Thompson",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "Cloud Computing",
    featured: true,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    title: "Cybersecurity Best Practices for Small Businesses",
    excerpt: "Essential security measures every small business should implement to protect against cyber threats.",
    author: "David Kim",
    date: "2024-01-12",
    readTime: "6 min read",
    category: "Cybersecurity",
    featured: false,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    title: "Digital Transformation ROI: Measuring Success",
    excerpt: "Learn how to calculate and maximize the return on investment for your digital transformation initiatives.",
    author: "Maria Garcia",
    date: "2024-01-10",
    readTime: "10 min read",
    category: "Digital Transformation",
    featured: true,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    title: "Automation in Manufacturing: Case Study Analysis",
    excerpt: "Real-world examples of how automation has transformed manufacturing processes and improved efficiency.",
    author: "Sarah Johnson",
    date: "2024-01-08",
    readTime: "12 min read",
    category: "Automation",
    featured: false,
    image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    title: "AI and Machine Learning in Business Applications",
    excerpt: "Discover practical ways to integrate AI and ML technologies into your business processes.",
    author: "Michael Chen",
    date: "2024-01-05",
    readTime: "9 min read",
    category: "Artificial Intelligence",
    featured: false,
    image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    title: "Building Scalable Web Applications: Architecture Guide",
    excerpt: "Best practices for designing and implementing web applications that can grow with your business.",
    author: "Jennifer Lee",
    date: "2024-01-03",
    readTime: "15 min read",
    category: "Web Development",
    featured: false,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  }
];

const categories = ["All", "Cloud Computing", "Cybersecurity", "Digital Transformation", "Automation", "Artificial Intelligence", "Web Development"];

export default function Blog() {
  const featuredPosts = blogPosts.filter(post => post.featured);
  const recentPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-tech-blue to-tech-blue-dark dark:from-gray-800 dark:to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BookOpen className="h-16 w-16 mx-auto mb-6 text-blue-100 dark:text-gray-300" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-blog-hero-title">
            TechTide Insights
          </h1>
          <p className="text-xl text-blue-100 dark:text-gray-300 max-w-3xl mx-auto" data-testid="text-blog-hero-description">
            Stay updated with the latest trends, best practices, and insights in technology and digital transformation.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-background dark:bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground dark:text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                className="pl-10"
                data-testid="input-search"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant="outline"
                  className="cursor-pointer hover:bg-tech-blue hover:text-white transition-colors"
                  data-testid={`filter-${category.toLowerCase().replace(' ', '-')}`}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 bg-background dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-featured-title">
              Featured Articles
            </h2>
            <p className="text-xl text-muted-foreground dark:text-muted-foreground">
              Our most popular and impactful insights
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <Card key={index} className="bg-card dark:bg-card hover:shadow-xl dark:hover:shadow-white/5 transition-all duration-300 overflow-hidden group" data-testid={`card-featured-${index}`}>
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    data-testid={`img-featured-${index}`}
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-tech-blue text-white">{post.category}</Badge>
                    <Badge variant="outline" className="text-tech-green border-tech-green">Featured</Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground dark:text-foreground hover:text-tech-blue transition-colors cursor-pointer" data-testid={`text-featured-title-${index}`}>
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground dark:text-muted-foreground mb-4" data-testid={`text-featured-excerpt-${index}`}>
                    {post.excerpt}
                  </CardDescription>
                  <div className="flex items-center justify-between text-sm text-muted-foreground dark:text-muted-foreground mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full text-tech-blue border-tech-blue hover:bg-tech-blue hover:text-white"
                    data-testid={`button-read-featured-${index}`}
                  >
                    Read Article
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-16 bg-muted dark:bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-recent-title">
              Recent Articles
            </h2>
            <p className="text-xl text-muted-foreground dark:text-muted-foreground">
              Latest insights and industry updates
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post, index) => (
              <Card key={index} className="bg-card dark:bg-card hover:shadow-xl dark:hover:shadow-white/5 transition-all duration-300 overflow-hidden group" data-testid={`card-recent-${index}`}>
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    data-testid={`img-recent-${index}`}
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-muted text-tech-blue">{post.category}</Badge>
                  </div>
                  <CardTitle className="text-lg font-bold text-foreground dark:text-foreground hover:text-tech-blue transition-colors cursor-pointer" data-testid={`text-recent-title-${index}`}>
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground dark:text-muted-foreground mb-4 text-sm" data-testid={`text-recent-excerpt-${index}`}>
                    {post.excerpt}
                  </CardDescription>
                  <div className="flex items-center justify-between text-xs text-muted-foreground dark:text-muted-foreground mb-4">
                    <div className="flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    className="w-full text-tech-blue hover:text-tech-blue-dark p-0 h-auto font-semibold text-sm"
                    data-testid={`button-read-recent-${index}`}
                  >
                    Read More →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-background dark:bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <TrendingUp className="h-16 w-16 text-tech-blue mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground dark:text-foreground mb-4" data-testid="text-newsletter-title">
            Stay Updated
          </h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground mb-8" data-testid="text-newsletter-description">
            Subscribe to our newsletter for weekly insights, industry trends, and exclusive content from our experts.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex gap-4">
              <Input
                placeholder="Enter your email"
                type="email"
                data-testid="input-newsletter-email"
              />
              <Button 
                className="bg-tech-blue text-white hover:bg-tech-blue-dark"
                data-testid="button-subscribe"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}