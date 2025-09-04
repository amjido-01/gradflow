"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

interface Project {
  title: string
  progress: number
  deadline: string
  status: string
}

interface ProjectProgressTrackerProps {
  projects?: Project[]
}

const defaultProjects: Project[] = [
  {
    title: "Machine Learning in Healthcare",
    progress: 75,
    deadline: "Dec 15, 2024",
    status: "In Progress",
  },
  {
    title: "Climate Change Analysis",
    progress: 45,
    deadline: "Jan 20, 2025",
    status: "Research Phase",
  },
  {
    title: "Social Media Impact Study",
    progress: 90,
    deadline: "Nov 30, 2024",
    status: "Final Review",
  },
]

export function ProjectProgressTracker({ projects = defaultProjects }: ProjectProgressTrackerProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Projects</CardTitle>
        <CardDescription>Track your ongoing research projects</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {projects.map((project, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-sm">{project.title}</h4>
              <Badge className="text-xs">{project.status}</Badge>
            </div>
            <Progress value={project.progress} className="h-2" />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{project.progress}% complete</span>
              <span>Due: {project.deadline}</span>
            </div>
            {index < projects.length - 1 && <Separator className="mt-4" />}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
