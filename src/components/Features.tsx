// Features Component
// Generated: 2025-08-27T16:23:36.999Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.2

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Zap, 
  Shield, 
  Smartphone, 
  Globe, 
  BarChart3, 
  Palette,
  Code2,
  Headphones,
  Lock
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: "Breaking Tech News",
      description: "Get instant access to the latest technology breakthroughs and industry developments.",
      badge: "News"
    },
    {
      icon: Shield,
      title: "Startup Strategies",
      description: "Expert insights on building, scaling, and securing funding for tech startups.",
      badge: "Startups"
    },
    {
      icon: Smartphone,
      title: "Mobile Innovation",
      description: "Deep dives into mobile technology trends and app development insights.",
      badge: "Mobile"
    },
    {
      icon: Globe,
      title: "Global Tech Trends",
      description: "Worldwide technology analysis and emerging market opportunities.",
      badge: "Trends"
    },
    {
      icon: BarChart3,
      title: "Data & Analytics",
      description: "Advanced analytics techniques and data science methodologies explained.",
      badge: "Data Science"
    },
    {
      icon: Palette,
      title: "Design & UX",
      description: "Latest design patterns, UX principles, and user interface innovations.",
      badge: "Design"
    },
    {
      icon: Code2,
      title: "Developer Resources",
      description: "Programming tutorials, code reviews, and software architecture insights.",
      badge: "Development"
    },
    {
      icon: Headphones,
      title: "Tech Podcasts",
      description: "Expert interviews and discussions with industry leaders and innovators.",
      badge: "Podcasts"
    },
    {
      icon: Lock,
      title: "Cybersecurity",
      description: "Security best practices, threat analysis, and privacy protection strategies.",
      badge: "Security"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Content Categories
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive Tech Coverage
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              For Every Professional
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From startup insights to cutting-edge development practices, explore diverse 
            technology topics that matter to your career and business growth.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to dive into the world of technology insights?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Browse All Articles
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}