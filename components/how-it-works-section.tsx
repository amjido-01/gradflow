import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const steps = [
  {
    step: "01",
    title: "Choose Your Topic",
    description:
      "Tell us about your field of study, interests, and project requirements. Our AI will analyze your profile and suggest relevant topics.",
  },
  {
    step: "02",
    title: "Get AI Guidance",
    description:
      "Receive personalized roadmaps, templates, and step-by-step instructions tailored to your specific project and academic level.",
  },
  {
    step: "03",
    title: "Complete Your Project",
    description:
      "Follow our guided process with continuous support, automated documentation, and quality checks to ensure project success.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">How It Works</h2>
          <p className="text-xl text-muted-foreground">
            Get from idea to completion in three simple steps with our AI-powered guidance system.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="pt-8 pb-6">
                    <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                      {step.step}
                    </div>
                    <h3 className="font-semibold text-xl mb-4">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
