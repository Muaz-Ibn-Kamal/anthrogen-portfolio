import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const teamMembers = [
  {
    name: "Md. Mirajul Islam",
    role: "Founding Member & Chair",
    tagline:
      "A dedicated climate activist and technology enthusiast, combining expertise in computer science, environmental innovation, and public relations.",
    image: "/images/mirajul-islam.jpg",
    skills: ["Public Relations", "Leadership", "Research & Data Analysis"],
  },
  {
    name: "Muaz Ibn Kamal",
    role: "Founding Member & Executive Director",
    tagline:
      "Driven by curiosity and innovation, I explore the intersection of AI, robotics, and computer science to create sustainable and impactful technological solutions.",
    image: "/images/muaz-ibn-kamal.jpg",
    skills: ["Artificial Intelligence", "Machine Learning", "Robotics", "Software Development", "Creative Innovation"],
  },

  {
    name: "Rafi Ahamed Fida",
    role: "Founding Member & Director of Scientific Research & Data Analytics",
    tagline:
      "A data scientist with a focus on environmental data analysis and machine learning. Expert in climate modeling projects.",
    image: "/images/rafi-ahmed-fida.jpg",
    skills: ["ArcGIS", "QGIS", "Spatial Analysis", "Climate Modeling"],
  },
  {
    name: "Mahbub Anam",
    role:  "Founding Member & Director of Technology & Systems Engineering",
    tagline:
      "Technology leader and security researcher specializing in low-level systems, secure infrastructure, and scalable software solutions — driving innovation in cybersecurity and systems engineering.",
    image: "/images/mahbub-anam.jpg",
    skills: ["Low-Level Systems", "OS Internals", "Cybersecurity", "Penetration Testing", "Backend Development", "DevSecOps", "Embedded Systems", "Intrusion Detection", "Server Automation", "Open-Source Tools"],
  },
  {
    name: "Nuren Tasnim",
    role: "Founding Member & Director of Strategic Partnerships & Public Engagement",
    tagline:
      "Curious mind exploring EEE, innovation, and sustainability—driven to turn ideas into real impact through strategic partnerships.",
    image: "/images/nuren-tasnim.jpg",
    skills: ["Leadership", "Sustainability", "Innovation", "Strategic Partnerships"],
  },
  {
    name: "Raid Hossain Neloy",
    role: "Founding Member & Director of Creative Strategy & Visual Communication",
    tagline:
      "Creative graphic designer and illustrator with a passion for visual storytelling and over 5 years of design experience.",
    image: "/images/raid-hossain-neloy.jpg",
    skills: ["Graphic Design", "Visual Communication", "Creative Strategy", "Illustration"],
  },
]

export function Team() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Founding Team</h2>

        <div className="text-center mb-16 max-w-4xl mx-auto">
          <blockquote className="text-xl md:text-2xl italic text-muted-foreground">
            "Our mission is not just to innovate, but to ensure that innovation serves humanity's greatest needs. We
            believe that the future belongs to those who dare to engineer it."
          </blockquote>
          <cite className="text-accent mt-4 block">— ANTHROGEN Lab Founding Team</cite>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="bg-card border-border hover-glow transition-all duration-300 text-center group"
            >
              <CardHeader>
                <div className="w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden border-2 border-accent/20 group-hover:border-accent/50 transition-colors">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardTitle className="text-xl text-balance">{member.name}</CardTitle>
                <CardDescription className="text-accent text-sm font-medium">{member.role}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground italic text-pretty">"{member.tagline}"</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {member.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full border border-accent/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
