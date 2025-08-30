import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, FileText, PenTool } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-16 lg:py-24 bg-[#f3f4f6]">
      <div className="p-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Write Your Project Reports <br />
              Faster with <span className="text-primary">GradFlow</span>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              GradFlow is a powerful AI writing assistant that helps students like you write better, faster, and
              more confidently. With GradFlow you can draft your project reports in minutes and not in days.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
                How it works
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg border-primary text-primary hover:bg-primary/5 bg-transparent"
              >
                Start Writing for Free
              </Button>
            </div>
          </div>

          <div className="bg-background rounded-2xl p-8 shadow-lg border">
            <h3 className="text-xl font-semibold mb-6 text-center">Academic Content Generator</h3>

            <div className="space-y-6">
              <div className="relative">
                <textarea
                  placeholder="Enter the topic to generate!"
                  className="w-full h-24 p-4 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button
                  size="lg"
                  className="absolute bottom-4 right-4 h-12 w-12 rounded-full bg-primary hover:bg-primary/90 p-0"
                >
                  <Play className="h-5 w-5 text-primary-foreground" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="default" className="bg-primary text-primary-foreground px-4 py-2">
                  Essay
                </Badge>
                <Badge variant="outline" className="border-primary text-primary px-4 py-2">
                  Thesis
                </Badge>
                <Badge variant="outline" className="border-primary text-primary px-4 py-2">
                  Research
                </Badge>
                <Badge variant="outline" className="border-primary text-primary px-4 py-2">
                  Literature Review
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="flex items-center gap-2 justify-start p-4 h-auto bg-transparent">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm">Insert Outline</span>
                </Button>
                <Button variant="outline" className="flex items-center gap-2 justify-start p-4 h-auto bg-transparent">
                  <PenTool className="h-4 w-4" />
                  <span className="text-sm">Generate Outline</span>
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                StudyAssistant might make mistakes; always review and add your own data before submitting your project.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
