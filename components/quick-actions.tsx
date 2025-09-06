"use client"

import type React from "react"

import { PlusCircle, FileText, BookOpen, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { NewProjectWizard } from "@/components/new-project-wizard"
import { useState } from "react"

interface QuickAction {
  title: string
  description: string
  icon: React.ElementType
  color: string
  onClick?: () => void
}

interface QuickActionsProps {
  actions?: QuickAction[]
}

export function QuickActions({ actions }: QuickActionsProps) {
  const [isWizardOpen, setIsWizardOpen] = useState(false)

  const defaultActions: QuickAction[] = [
    {
      title: "Start New Project",
      description: "Begin a new research project",
      icon: PlusCircle,
      color: "bg-primary",
      onClick: () => setIsWizardOpen(true),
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

  const actionsToUse = actions || defaultActions

  const handleProjectCreated = (projectData: any) => {
    console.log("New project created:", projectData)
    console.warn("projectData:")
    // Here you would typically save to database or update state
    setIsWizardOpen(false)
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Get started with common tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {actionsToUse.map((action, index) => {
              const Icon = action.icon
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto cursor-pointer p-4 flex flex-col items-start gap-2 hover:bg-muted bg-transparent"
                  onClick={action.onClick}
                >
                  <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center`}>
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

      <NewProjectWizard open={isWizardOpen} onOpenChange={setIsWizardOpen} onProjectCreated={handleProjectCreated} />
    </>
  )
}
