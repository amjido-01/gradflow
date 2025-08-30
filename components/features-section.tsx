import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { features } from "@/lib/features"

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-[#f3f4f6]">
      <div>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Explore Our Features</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white border-0 shadow-sm hover:shadow-md transition-shadow p-6">
              <CardContent className="p-0 space-y-6">
                <div className="h-12 w-12">
                  <feature.icon className="h-12 w-12 text-primary" />
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                  {feature.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
