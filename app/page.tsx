import HeroSection from '@/components/hero/HeroSection'

/**
 * Home page - The Operator's Terminal
 */
export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Brief Intro Section */}
      <section className="py-24 border-t-2 border-border">
        <div className="container-custom">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-px bg-accent" />
              <span className="font-mono text-accent text-sm uppercase tracking-wider">
                System Overview
              </span>
            </div>

            <p className="font-mono text-foreground/70 text-base md:text-lg leading-relaxed mb-6">
              Specialized in designing and implementing backend infrastructures
              that power modern applications. Experienced in building RESTful APIs,
              optimizing database queries, and ensuring system scalability.
            </p>

            <p className="font-mono text-foreground/70 text-base md:text-lg leading-relaxed">
              Currently focused on cloud-native architectures and microservices.
              Always learning, always building.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
