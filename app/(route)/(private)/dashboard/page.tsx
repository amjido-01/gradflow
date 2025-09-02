

"use client"
// 53601679517
import { useState } from "react"
import {
  Bell,
  BookOpen,
  FileText,
  Home,
  MessageSquare,
  PlusCircle,
  Search,
  Settings,
  Target,
  TrendingUp,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "projects", label: "Projects", icon: Target },
    { id: "proposals", label: "Proposal Generator", icon: FileText },
    { id: "guides", label: "Implementation Guides", icon: BookOpen },
    { id: "documentation", label: "Documentation", icon: FileText },
    { id: "citations", label: "Citations / References", icon: BookOpen },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  const quickActions = [
    { title: "Start New Project", description: "Begin a new research project", icon: PlusCircle, color: "bg-primary" },
    { title: "Generate Proposal", description: "Create a research proposal", icon: FileText, color: "bg-accent" },
    { title: "View Guidelines", description: "Access research guidelines", icon: BookOpen, color: "bg-chart-3" },
    { title: "AI Assistant", description: "Get AI-powered guidance", icon: MessageSquare, color: "bg-chart-2" },
  ]

  const activeProjects = [
    { title: "Machine Learning in Healthcare", progress: 75, deadline: "Dec 15, 2024", status: "In Progress" },
    { title: "Climate Change Analysis", progress: 45, deadline: "Jan 20, 2025", status: "Research Phase" },
    { title: "Social Media Impact Study", progress: 90, deadline: "Nov 30, 2024", status: "Final Review" },
  ]

  const recentActivity = [
    { action: "Generated APA citation", time: "2 hours ago", type: "citation" },
    { action: "Updated project timeline", time: "5 hours ago", type: "project" },
    { action: "AI suggestion implemented", time: "1 day ago", type: "ai" },
    { action: "New proposal draft created", time: "2 days ago", type: "proposal" },
  ]

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 bg-sidebar border-r border-sidebar-border">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-sidebar-foreground">ResearchHub</span>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === item.id
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input placeholder="Search projects, proposals, or documentation..." className="pl-10" />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">John Doe</p>
                      <p className="text-xs leading-none text-muted-foreground">john.doe@university.edu</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem>Sign out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 overflow-auto">
          {/* Welcome Banner */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-6 border border-border">
              <h1 className="text-2xl font-bold text-foreground mb-2">Welcome back, John!</h1>
              <p className="text-muted-foreground mb-4">
                "The best way to predict the future is to create it." - Keep pushing forward with your research!
              </p>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-primary" />
                  <span className="text-foreground">3 Active Projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-accent" />
                  <span className="text-foreground">67% Average Progress</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-chart-3" />
                  <span className="text-foreground">24 Citations Generated</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Get started with common tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {quickActions.map((action, index) => {
                      const Icon = action.icon
                      return (
                        <Button
                          key={index}
                          variant="outline"
                          className="h-auto p-4 flex flex-col items-start gap-2 hover:bg-muted bg-transparent"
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

              {/* Project Progress Tracker */}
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
            </div>

            {/* Right Column - Sidebar Content */}
            <div className="space-y-6">
              {/* AI Assistant Panel */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    AI Assistant
                  </CardTitle>
                  <CardDescription>Get personalized guidance for your research</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted rounded-lg p-3">
                    <p className="text-sm text-foreground mb-2">
                      💡 <strong>Suggestion:</strong>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Consider adding more recent sources to your Climate Change Analysis project. I found 3 relevant
                      papers from 2024.
                    </p>
                  </div>
                  <Button className="w-full" size="sm">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Chat with AI
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Your latest actions and updates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentActivity.map((activity, index) => (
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

              {/* Stats Widget */}
              <Card>
                <CardHeader>
                  <CardTitle>Research Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Citations Generated</span>
                    <span className="font-bold text-lg text-primary">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Proposals Created</span>
                    <span className="font-bold text-lg text-accent">7</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Days Active</span>
                    <span className="font-bold text-lg text-chart-3">45</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}



// import { AppSidebar } from '@/components/app-sidebar'
// import { ChartAreaInteractive } from '@/components/chart-area-interactive'
// import { DataTable } from '@/components/data-table'
// import { SectionCards } from '@/components/section-cards'
// import { SiteHeader } from '@/components/site-header'
// import {
//   SidebarInset,
//   SidebarProvider,
// } from '@/components/ui/sidebar'

// import data from "./data.json"

// export default function Page() {
//   return (
//     <SidebarProvider
//       style={
//         {
//           "--sidebar-width": "calc(var(--spacing) * 72)",
//           "--header-height": "calc(var(--spacing) * 12)",
//         } as React.CSSProperties
//       }
//     >
//       <AppSidebar variant="inset" />
//       <SidebarInset>
//         <SiteHeader />
//         <div className="flex flex-1 flex-col">
//           <div className="@container/main flex flex-1 flex-col gap-2">
//             <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
//               <SectionCards />
//               <div className="px-4 lg:px-6">
//                 <ChartAreaInteractive />
//               </div>
//               <DataTable data={data} />
//             </div>
//           </div>
//         </div>
//       </SidebarInset>
//     </SidebarProvider>
//   )
// }











// import { auth } from "@/lib/auth";
// import { headers } from "next/headers";
// import { redirect } from "next/navigation";
// import prisma from "@/lib/prisma";

// // Server action for logout
// async function logoutAction() {
//   "use server";

//   await auth.api.signOut({
//     headers: await headers(),
//   });

//   redirect("/login");
// }

// export default async function DashboardPage() {
//   const session = await auth.api.getSession({
//     headers: await headers(),
//   });

//   if (!session) {
//     redirect("/login");
//   }

//   const user = await prisma.user.findUnique({
//     where: { id: session.user.id },
//     select: {onboardingCompleted: true},
//   });

//   if (!user?.onboardingCompleted) {
//     redirect("/onboarding");
//   }

//   return (
//     <div>
//       <h1>Welcome {session.user.name}</h1>

//       <form action={logoutAction}>
//         <button
//           type="submit"
//           className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
//         >
//           Logout
//         </button>
//       </form>
//     </div>
//   );
// }
