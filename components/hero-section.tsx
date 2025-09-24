import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 pt-32">
      <div className="max-w-6xl mx-auto text-center space-y-8 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
          We don't just imagine a <span className="text-accent text-glow">better world</span> — we engineer it.
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto text-pretty">
          ANTHROGEN Lab, A sister concern of Earth’s Ants, founded by 6 changemakers and innovators to design climate-tech prototypes, engineer sustainable solutions, and turn bold ideas into impact.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg hover-glow"
          >
            Explore Projects
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8 py-4 text-lg hover-glow bg-transparent"
          >
            Join Us
          </Button>
        </div>
      </div>
    </section>
  )
}
