"use client"

import { PlusCircle, FileText, BookOpen, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface QuickAction {
  title: string
  description: string
  icon: React.ElementType
  color: string
}

interface QuickActionsProps {
  actions?: QuickAction[]
}

const defaultActions: QuickAction[] = [
  {
    title: "Start New Project",
    description: "Begin a new research project",
    icon: PlusCircle,
    color: "bg-primary",
  },
  {
    title: "Generate Proposal",
    description: "Create a research proposal",
    icon: FileText,
    color: "bg-accent",
  },
  {
    title: "View Guidelines",
    description: "Access research guidelines",
    icon: BookOpen,
    color: "bg-chart-3",
  },
  {
    title: "AI Assistant",
    description: "Get AI-powered guidance",
    icon: MessageSquare,
    color: "bg-chart-2",
  },
]

export function QuickActions({ actions = defaultActions }: QuickActionsProps) {
  return (
    <Card >
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Get started with common tasks</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <Button
                key={index}
                variant="outline"
                className="h-auto cursor-pointer p-4 flex flex-col items-start gap-2 hover:bg-muted bg-transparent"
              >
                <div
                  className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center`}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-sm">{action.title}</div>
                  <div className="text-xs text-muted-foreground">{action.description}</div>
                </div>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
