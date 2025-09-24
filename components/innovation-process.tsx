const processSteps = [
  {
    number: "01",
    title: "Discover & Define",
    description: "Identify challenges and define problem spaces through research and community engagement.",
  },
  {
    number: "02",
    title: "Prototype & Test",
    description: "Rapid prototyping and iterative testing to validate concepts and refine solutions.",
  },
  {
    number: "03",
    title: "Deploy & Scale",
    description: "Strategic deployment and scaling of proven solutions to maximize impact.",
  },
  {
    number: "04",
    title: "Evaluate & Evolve",
    description: "Continuous monitoring, evaluation, and evolution based on real-world feedback.",
  },
]

export function InnovationProcess() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">How We Work</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="text-center space-y-4 group">
              <div className="text-6xl font-bold text-accent/30 group-hover:text-accent transition-colors duration-300">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
