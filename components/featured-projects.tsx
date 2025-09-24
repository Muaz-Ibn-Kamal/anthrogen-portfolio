"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "LEO Environmental Lab",
    description: "AI + satellite data to map urban heat islands and predict climate patterns for better city planning.",
    category: "Climate Tech",
    status: "Active",
    link: "https://leo-environmental-lab.vercel.app/",
  },
  {
    title: "Community Water Sensors",
    description: "IoT flood & water safety system providing real-time monitoring for vulnerable communities.",
    category: "Water Systems",
    status: "Pilot",
  },
  {
    title: "Carbon Capture Pilots",
    description: "Microbial systems for atmospheric carbon sequestration using engineered biological processes.",
    category: "Bioengineering",
    status: "Research",
  },
  {
    title: "Most Offensive Drone",
    description: "Advanced autonomous system for environmental monitoring and disaster response (under development).",
    category: "Innovation",
    status: "Development",
  },
]

export function FeaturedProjects() {
  const [activeProject, setActiveProject] = useState(0)

  const handleProjectClick = (project: (typeof projects)[0]) => {
    if (project.link) {
      window.open(project.link, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <section className="py-20 px-4 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Featured Projects</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`bg-card border-border hover-glow transition-all duration-300 cursor-pointer ${
                activeProject === index ? "ring-2 ring-accent" : ""
              }`}
              onClick={() => setActiveProject(index)}
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full">{project.status}</span>
                </div>
                <CardDescription className="text-sm text-accent">{project.category}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                <Button
                  variant="ghost"
                  className="text-accent hover:text-accent-foreground hover:bg-accent"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleProjectClick(project)
                  }}
                >
                  {project.link ? "Visit Project →" : "View Details →"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
