import { Button } from "@/components/ui/button"

export function CallToAction() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-primary/20 to-accent/20">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold text-balance">
          Interested in collaborating or prototyping with us?
        </h2>
        <p className="text-xl text-muted-foreground">Let's talk about how we can engineer a better world together.</p>
        <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg hover-glow">
          Get in touch
        </Button>
      </div>
    </section>
  )
}
