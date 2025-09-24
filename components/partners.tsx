const partners = ["Earth's Ants"]

export function Partners() {
  return (
    <section className="py-20 px-4 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Partners & Collaborators</h2>

        <div className="flex justify-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg bg-card/50 hover:bg-card transition-colors duration-300 hover-glow max-w-xs"
            >
              <div className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors">
                {partner}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
