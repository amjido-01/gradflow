import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Daily Pass",
    price: "$9",
    period: "per day",
    description: "Perfect for quick project help",
    features: ["5 AI project ideas", "Basic proposal template", "24-hour access", "Email support"],
    popular: false,
  },
  {
    name: "Weekly Plan",
    price: "$29",
    period: "per week",
    description: "Ideal for project development",
    features: [
      "Unlimited AI project ideas",
      "Advanced proposal templates",
      "Step-by-step guidance",
      "Code examples & resources",
      "Priority support",
      "Documentation tools",
    ],
    popular: true,
  },
  {
    name: "Monthly Plan",
    price: "$79",
    period: "per month",
    description: "Complete project lifecycle support",
    features: [
      "Everything in Weekly",
      "Automated documentation",
      "Plagiarism checker",
      "1-on-1 expert consultation",
      "Project review & feedback",
      "Unlimited revisions",
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-muted/30">
      <div className="">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Choose Your Academic Success Plan</h2>
          <p className="text-xl text-muted-foreground">
            Flexible pricing options designed for students at every stage of their project journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative hover:shadow-lg transition-shadow ${plan.popular ? "border-primary shadow-lg" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <Check className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button className="w-full" variant={plan.popular ? "default" : "outline"} size="lg">
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            All plans include a 7-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  )
}
