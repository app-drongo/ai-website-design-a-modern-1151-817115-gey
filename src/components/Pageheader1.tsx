// Pageheader1 Component
// Generated: 2025-08-27T16:23:37.000Z
// Template: page-header-l001
// Context: Article Page
// Position: pages.2.sections.0

export default function Pageheader1() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-muted/20 to-transparent" />
      <div className="absolute top-0 left-0 size-96 bg-primary/5 rounded-full blur-3xl opacity-40" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-16 sm:py-20 lg:py-24">
          <div className="max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-sm font-medium text-accent">
                Featured Article
              </div>
              <div className="text-sm text-muted-foreground">
                5 min read • Published today
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground mb-8 leading-tight">
              The Future of AI in 
              <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Startup Innovation
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl leading-relaxed mb-8">
              Exploring how artificial intelligence is reshaping the startup landscape and creating 
              unprecedented opportunities for tech entrepreneurs in 2024.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-full bg-primary/20" />
                <span>By Sarah Chen, Tech Analyst</span>
              </div>
              <div>March 15, 2024</div>
              <div>AI & Innovation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}