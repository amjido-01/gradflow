import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { WelcomeBanner } from "@/components/welcome-banner";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { QuickActions } from "@/components/quick-actions";
import { ProjectProgressTracker } from "@/components/project-progress-tracker";
import { RecentActivity } from "@/components/recent-activity";
import { ResearchStats } from "@/components/research-stats";
import { AiAssistantPanel } from "@/components/ai-assistant-panel";

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { onboardingCompleted: true },
  });

  if (!user?.onboardingCompleted) {
    redirect("/onboarding");
  }
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"></div>
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              {/* Welcome Banner */}
              <WelcomeBanner
                name={session.user.name ?? "Researcher"}
                stats={[
                  {
                    icon: "target",
                    label: "Active Projects",
                    value: 5,
                    color: "text-primary",
                  },
                  {
                    icon: "trendingUp",
                    label: "Average Progress",
                    value: "72%",
                    color: "text-accent",
                  },
                  {
                    icon: "bookOpen",
                    label: "Citations Generated",
                    value: 41,
                    color: "text-chart-3",
                  },
                ]}
              />

              <div className="px-4 lg:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column - Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Quick Actions */}
                    <QuickActions />
                    {/* Project Progress Tracker */}
                    <ProjectProgressTracker />
                  </div>

                  {/* Right Column - Sidebar Content */}
                  <div className="space-y-6">
                    {/* AI Assistant Panel */}
                    <AiAssistantPanel />

                    {/* Recent Activity */}
                    <RecentActivity />

                    {/* Stats Widget */}
                    <ResearchStats />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
