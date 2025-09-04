"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Activity {
  action: string
  time: string
  type: "citation" | "project" | "ai" | "proposal"
}

interface RecentActivityProps {
  activities?: Activity[]
}

const defaultActivities: Activity[] = [
  { action: "Generated APA citation", time: "2 hours ago", type: "citation" },
  { action: "Updated project timeline", time: "5 hours ago", type: "project" },
  { action: "AI suggestion implemented", time: "1 day ago", type: "ai" },
  { action: "New proposal draft created", time: "2 days ago", type: "proposal" },
]

export function RecentActivity({ activities = defaultActivities }: RecentActivityProps) {
  // ✅ later, fetch data here instead of dashboard page
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Your latest actions and updates</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-3">
            <div
              className={`w-2 h-2 rounded-full mt-2 ${
                activity.type === "citation"
                  ? "bg-chart-1"
                  : activity.type === "project"
                  ? "bg-chart-2"
                  : activity.type === "ai"
                  ? "bg-chart-3"
                  : "bg-chart-4"
              }`}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">{activity.action}</p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
