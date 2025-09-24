import { HeroSection } from "@/components/hero-section"
import { WhyWeExist } from "@/components/why-we-exist"
import { FocusAreas } from "@/components/focus-areas"
import { FeaturedProjects } from "@/components/featured-projects"
import { InnovationProcess } from "@/components/innovation-process"
import { Programs } from "@/components/programs"
import { Team } from "@/components/team"
import { ResearchDevelopment } from "@/components/research-development"
import { Partners } from "@/components/partners"
import { News } from "@/components/news"
import { CallToAction } from "@/components/call-to-action"
import { Footer } from "@/components/footer"
import { Starfield } from "@/components/starfield"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navigation />
      <Starfield />
      <HeroSection />
      <WhyWeExist />
      <FocusAreas />
      <div id="projects">
        <FeaturedProjects />
      </div>
      <InnovationProcess />
      <Programs />
      <div id="team">
        <Team />
      </div>
      <div id="research">
        <ResearchDevelopment />
      </div>
      <Partners />
      <News />
      <div id="contact">
        <CallToAction />
      </div>
      <Footer />
    </main>
  )
}
