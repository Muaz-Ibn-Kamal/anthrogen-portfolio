import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const programs = [
  {
    title: "ANTHROGEN Fellowship",
    description: "12-month fellowship program for emerging innovators in sustainable technology and engineering.",
    action: "Apply Now",
  },
  {
    title: "Community Labs & Hackathons",
    description: "Regular events bringing together diverse minds to tackle local and global challenges.",
    action: "Join Event",
  },
  {
    title: "Education & Capacity Building",
    description: "Workshops, courses, and mentorship programs to build technical and innovation capacity.",
    action: "Learn More",
  },
  {
    title: "Partnerships & Open Calls",
    description: "Collaborative opportunities with organizations, institutions, and communities worldwide.",
    action: "Contact Us",
  },
]

export function Programs() {
  return (
    <section className="py-20 px-4 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Programs & Opportunities</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((program, index) => (
            <Card key={index} className="bg-card border-border hover-glow transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl">{program.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {program.description}
                </CardDescription>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">{program.action}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
