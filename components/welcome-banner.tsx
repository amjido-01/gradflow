"use client"

import { Target, TrendingUp, BookOpen } from "lucide-react"
import type { LucideIcon } from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  target: Target,
  trendingUp: TrendingUp,
  bookOpen: BookOpen,
}

interface Stat {
  icon: keyof typeof iconMap
  label: string
  value: string | number
  color?: string
}

interface WelcomeBannerProps {
  name: string
  quote?: string
  stats?: Stat[]
}

export function WelcomeBanner({
  name,
  quote = `"The best way to predict the future is to create it." - Keep pushing forward with your research!`,
  stats = [
    { icon: "target", label: "Active Projects", value: 3, color: "text-primary" },
    { icon: "trendingUp", label: "Average Progress", value: "67%", color: "text-accent" },
    { icon: "bookOpen", label: "Citations Generated", value: 24, color: "text-chart-3" },
  ],
}: WelcomeBannerProps) {

     const formattedName =
    name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()
  return (
    <div className="mb-8 px-4 lg:px-6">
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 border border-border">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Welcome back, {formattedName}!
        </h1>
        <p className="text-muted-foreground mb-4">{quote}</p>
        <div className="flex flex-wrap items-center gap-6 text-sm">
          {stats.map((stat, idx) => {
            const Icon = iconMap[stat.icon]
            return (
              <div key={idx} className="flex items-center gap-2">
                <Icon className={`w-4 h-4 ${stat.color ?? "text-foreground"}`} />
                <span className="text-foreground">
                  {stat.value} {stat.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
