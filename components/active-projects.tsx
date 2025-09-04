"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

interface Project {
  title: string
  status: string
  progress: number
  deadline: string
}

interface ActiveProjectsProps {
  activeProjects: Project[]
}

export function ActiveProjects({ activeProjects }: ActiveProjectsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Projects</CardTitle>
        <CardDescription>Track your ongoing research projects</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {activeProjects.map((project, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-sm">{project.title}</h4>
              <Badge variant="secondary" className="text-xs">
                {project.status}
              </Badge>
            </div>
            <Progress value={project.progress} className="h-2" />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{project.progress}% complete</span>
              <span>Due: {project.deadline}</span>
            </div>
            {index < activeProjects.length - 1 && <Separator className="mt-4" />}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
