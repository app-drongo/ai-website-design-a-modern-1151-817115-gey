// Footer Component
// Generated: 2025-08-27T16:23:36.999Z
// Template: footer-c001
// Context: layout
// Position: layout.footer.0

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Twitter, 
  Linkedin, 
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Code2,
  Rss
} from "lucide-react"

export default function Footer() {
  const footerSections = [
    {
      title: "Content",
      links: [
        { name: "Latest Articles", href: "/blog" },
        { name: "Tech Tutorials", href: "/blog?category=tutorials" },
        { name: "Industry News", href: "/blog?category=news" },
        { name: "Product Reviews", href: "/blog?category=reviews" },
        { name: "Developer Tools", href: "/blog?category=tools" },
        { name: "Programming", href: "/blog?category=programming" }
      ]
    },
    {
      title: "Categories",
      links: [
        { name: "Web Development", href: "/blog?category=web-dev" },
        { name: "Mobile Apps", href: "/blog?category=mobile" },
        { name: "AI & Machine Learning", href: "/blog?category=ai" },
        { name: "Cloud Computing", href: "/blog?category=cloud" },
        { name: "Cybersecurity", href: "/blog?category=security" },
        { name: "DevOps", href: "/blog?category=devops" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Newsletter Archive", href: "/newsletter" },
        { name: "Tech Glossary", href: "/glossary" },
        { name: "Code Examples", href: "/examples" },
        { name: "Cheat Sheets", href: "/cheatsheets" },
        { name: "Tech Events", href: "/events" },
        { name: "Community", href: "/community" }
      ]
    },
    {
      title: "About",
      links: [
        { name: "About TechPulse", href: "/about" },
        { name: "Write for Us", href: "/write" },
        { name: "Editorial Guidelines", href: "/guidelines" },
        { name: "Contact Us", href: "/contact" },
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/techpulse" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/techpulse" },
    { name: "GitHub", icon: Github, href: "https://github.com/techpulse" },
    { name: "RSS Feed", icon: Rss, href: "/rss.xml" }
  ]

  return (
    <footer className="bg-background border-t border-muted">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <Code2 className="size-5 text-background" />
                </div>
                <span className="font-bold text-xl text-foreground">TechPulse</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Your go-to source for the latest in technology, programming insights, and industry trends. 
                Stay ahead of the curve with expert analysis and practical tutorials.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">editorial@techpulse.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">+1 (555) TECH-NEWS</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">San Francisco, CA</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-foreground">Tech Newsletter</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm border border-muted rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3 bg-primary hover:bg-primary/90 text-background">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Weekly tech insights and breaking news. No spam, unsubscribe anytime.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm text-foreground">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-muted bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 TechPulse. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Made with <Heart className="size-3 text-accent fill-current" /> for developers
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Follow us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-muted/30">
            <Link href="/sitemap" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Sitemap
            </Link>
            <Link href="/rss.xml" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              RSS Feed
            </Link>
            <Link href="/advertise" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Advertise
            </Link>
            <Link href="/careers" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Careers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}