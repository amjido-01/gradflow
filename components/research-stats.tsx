"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ResearchStats {
  citations: number
  proposals: number
  daysActive: number
}

interface ResearchStatsProps {
  stats?: ResearchStats
}

const defaultStats: ResearchStats = {
  citations: 24,
  proposals: 7,
  daysActive: 45,
}

export function ResearchStats({ stats = defaultStats }: ResearchStatsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Research Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Citations Generated</span>
          <span className="font-bold text-lg text-primary">{stats.citations}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Proposals Created</span>
          <span className="font-bold text-lg text-accent">{stats.proposals}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Days Active</span>
          <span className="font-bold text-lg text-chart-3">{stats.daysActive}</span>
        </div>
      </CardContent>
    </Card>
  )
}
