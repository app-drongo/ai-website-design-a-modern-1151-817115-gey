// Pageheader Component
// Generated: 2025-08-27T16:23:37.000Z
// Template: page-header-l001
// Context: Blog Listing
// Position: pages.1.sections.0

export default function Pageheader() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-muted/20 to-transparent" />
      <div className="absolute top-0 right-0 size-64 bg-accent/10 rounded-full blur-3xl opacity-30" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-12 sm:py-16 lg:py-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary mb-6">
              Latest Tech Insights
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Technology Articles & 
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Startup Insights
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Discover the latest trends in technology, innovation breakthroughs, and startup success stories 
              from industry experts and thought leaders.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}