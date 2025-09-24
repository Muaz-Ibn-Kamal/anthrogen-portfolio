import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const newsItems = [
  {
    date: "March 15, 2024",
    title: "ANTHROGEN Lab Receives Climate Innovation Grant",
    summary:
      "Our carbon capture pilot project has been selected for a $2M grant from the Global Climate Innovation Fund.",
    category: "Funding",
  },
  {
    date: "February 28, 2024",
    title: "Community Water Sensors Deployed in Rural Bangladesh",
    summary:
      "First phase of our IoT water monitoring system is now active in 50 villages, providing real-time flood warnings.",
    category: "Impact",
  },
  {
    date: "January 20, 2024",
    title: "Partnership with NASA Space Apps Challenge",
    summary:
      "ANTHROGEN Lab becomes official partner for the 2024 NASA Space Apps Challenge, focusing on Earth observation solutions.",
    category: "Partnership",
  },
]

export function News() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Latest News & Insights</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((item, index) => (
            <Card key={index} className="bg-card border-border hover-glow transition-all duration-300">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full">{item.category}</span>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
                <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-muted-foreground leading-relaxed">{item.summary}</CardDescription>
                <Button variant="ghost" className="text-accent hover:text-accent-foreground hover:bg-accent p-0">
                  Read More →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
