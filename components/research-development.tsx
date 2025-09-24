import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const rdProjects = [
  {
    title: "Advanced Offensive Drone System",
    description:
      "Developing cutting-edge autonomous drone technology with advanced capabilities for defense and security applications. Features AI-powered navigation, real-time threat assessment, and precision targeting systems.",
    icon: <div className="w-8 h-8 flex items-center justify-center text-2xl">🎯</div>,
    status: "In Development",
    timeline: "2025-2026",
    keyFeatures: ["AI Navigation", "Threat Assessment", "Precision Systems", "Autonomous Operation"],
  },
  {
    title: "World's Most Advanced Satellite",
    description:
      "Engineering next-generation satellite technology with unprecedented capabilities for Earth observation, climate monitoring, and global communications. Pushing the boundaries of space technology.",
    icon: <div className="w-8 h-8 flex items-center justify-center text-2xl">🛰️</div>,
    status: "Research Phase",
    timeline: "2026-2027",
    keyFeatures: ["Earth Observation", "Climate Monitoring", "Global Communications", "Advanced Sensors"],
  },
  {
    title: "Research Publications Program",
    description:
      "Comprehensive research initiative to publish groundbreaking findings from our lab's investigations in climate technology, bioengineering, and sustainable innovation across top-tier journals.",
    icon: <div className="w-8 h-8 flex items-center justify-center text-2xl">📄</div>,
    status: "Ongoing",
    timeline: "2025-2028",
    keyFeatures: ["Climate Research", "Bioengineering", "Sustainability", "Innovation Studies"],
  },
]

const researchAreas = [
  {
    title: "Climate Technology",
    description: "Advanced solutions for climate monitoring, carbon capture, and environmental restoration",
    icon: <div className="w-6 h-6 flex items-center justify-center text-lg">🌍</div>,
  },
  {
    title: "Autonomous Systems",
    description: "AI-powered drones, robotics, and intelligent automation for various applications",
    icon: <div className="w-6 h-6 flex items-center justify-center text-lg">⚡</div>,
  },
  {
    title: "Space Technology",
    description: "Satellite systems, space exploration tools, and orbital communication networks",
    icon: <div className="w-6 h-6 flex items-center justify-center text-lg">🚀</div>,
  },
]

export function ResearchDevelopment() {
  return (
    <section className="py-20 px-4 bg-background/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Research & Development</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Pushing the boundaries of technology and innovation to create solutions that will shape the future of our
            planet and beyond.
          </p>
        </div>

        {/* Research Areas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {researchAreas.map((area, index) => (
            <Card key={index} className="bg-card border-border hover-glow transition-all duration-300 text-center">
              <CardHeader>
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  {area.icon}
                </div>
                <CardTitle className="text-lg">{area.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-pretty">{area.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Major R&D Projects */}
        <div className="space-y-8">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12">Ambitious Projects</h3>

          {rdProjects.map((project, index) => (
            <Card key={index} className="bg-card border-border hover-glow transition-all duration-300">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                    {project.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                        {project.status}
                      </Badge>
                    </div>
                    <CardDescription className="text-muted-foreground mb-2">
                      Timeline: {project.timeline}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.keyFeatures.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-3 py-1 bg-accent/5 text-accent text-sm rounded-full border border-accent/20"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-r from-accent/5 to-accent/10 border-accent/20">
            <CardContent className="py-12">
              <h3 className="text-2xl font-bold mb-4">Join Our Research Mission</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto text-balance">
                Be part of groundbreaking research that will define the future of technology, sustainability, and space
                exploration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors">
                  Research Collaboration
                </button>
                <button className="px-6 py-3 border border-accent text-accent rounded-lg hover:bg-accent/10 transition-colors">
                  View Publications
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
