import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const focusAreas = [
  {
    title: "Climate-Tech & Resilience",
    description: "Developing technologies to combat climate change and build resilient communities for the future.",
    icon: "🌍",
  },
  {
    title: "Water & Ecosystems",
    description: "Innovative solutions for water management, purification, and ecosystem restoration.",
    icon: "💧",
  },
  {
    title: "Bioengineering & Carbon Systems",
    description: "Harnessing biological systems for carbon capture, sequestration, and sustainable production.",
    icon: "🧬",
  },
  {
    title: "Community Innovation Labs",
    description: "Empowering local communities with tools and knowledge to drive grassroots innovation.",
    icon: "🏘️",
  },
]

export function FocusAreas() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Our Focus Areas</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {focusAreas.map((area, index) => (
            <Card key={index} className="bg-card border-border hover-glow transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{area.icon}</div>
                <CardTitle className="text-xl">{area.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <CardDescription className="text-muted-foreground">{area.description}</CardDescription>
                <Button variant="ghost" className="text-accent hover:text-accent-foreground hover:bg-accent">
                  Learn more →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
