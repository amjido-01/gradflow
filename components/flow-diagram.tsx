"use client"

export function FlowDiagram() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-background">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Academic Research Platform Flow</h2>
        <p className="text-muted-foreground">Complete user journey from onboarding to project management</p>
      </div>

      {/* Main Flow Container */}
      <div className="space-y-12">
        {/* Phase 1: Onboarding */}
        <div className="relative">
          <div className="flex items-center mb-6">
            <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-semibold mr-3">
              1
            </div>
            <h3 className="text-xl font-semibold">User Onboarding</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h4 className="font-medium mb-2">Step 1: Profile</h4>
              <p className="text-sm text-muted-foreground">Name, University, Department</p>
            </div>

            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h4 className="font-medium mb-2">Step 2: Academic</h4>
              <p className="text-sm text-muted-foreground">Level, Area of Interest</p>
            </div>

            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <h4 className="font-medium mb-2">Step 3: Goals</h4>
              <p className="text-sm text-muted-foreground">Research Objectives</p>
            </div>

            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="font-medium mb-2">Step 4: Experience</h4>
              <p className="text-sm text-muted-foreground">Research Background</p>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="flex justify-center">
            <div className="w-0.5 h-8 bg-border"></div>
            <svg className="w-6 h-6 text-muted-foreground -mt-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {/* Phase 2: Dashboard */}
        <div className="relative">
          <div className="flex items-center mb-6">
            <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-semibold mr-3">
              2
            </div>
            <h3 className="text-xl font-semibold">Dashboard Overview</h3>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <h4 className="font-medium mb-2">Quick Actions</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">
                      Start New Project
                    </span>
                    <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                      Generate Proposal
                    </span>
                    <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                      View Guidelines
                    </span>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <h4 className="font-medium mb-2">Project Progress</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Active Projects</span>
                      <span>3/5</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "60%" }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <h4 className="font-medium mb-2">AI Assistant</h4>
                  <p className="text-sm text-muted-foreground">Ready to help with research guidance</p>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <h4 className="font-medium mb-2">Recent Activity</h4>
                  <p className="text-sm text-muted-foreground">Latest project updates</p>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="flex justify-center mt-6">
            <div className="w-0.5 h-8 bg-border"></div>
            <svg className="w-6 h-6 text-muted-foreground -mt-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {/* Phase 3: Project Creation Wizard */}
        <div className="relative">
          <div className="flex items-center mb-6">
            <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-semibold mr-3">
              3
            </div>
            <h3 className="text-xl font-semibold">New Project Wizard (5 Steps)</h3>
          </div>

          <div className="space-y-6">
            {/* Progress Bar */}
            <div className="bg-card border rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-muted-foreground">Step 1 of 5</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary h-2 rounded-full transition-all duration-300" style={{ width: "20%" }}></div>
              </div>
            </div>

            {/* Wizard Steps */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="bg-card border rounded-lg p-4 border-primary">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-semibold">
                  1
                </div>
                <h4 className="font-medium text-center mb-2">Project Idea</h4>
                <p className="text-xs text-muted-foreground text-center">Custom input or AI suggestions</p>
              </div>

              <div className="bg-card border rounded-lg p-4">
                <div className="w-10 h-10 bg-muted text-muted-foreground rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-semibold">
                  2
                </div>
                <h4 className="font-medium text-center mb-2">Proposal</h4>
                <p className="text-xs text-muted-foreground text-center">AI-generated & editable</p>
              </div>

              <div className="bg-card border rounded-lg p-4">
                <div className="w-10 h-10 bg-muted text-muted-foreground rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-semibold">
                  3
                </div>
                <h4 className="font-medium text-center mb-2">Guidelines</h4>
                <p className="text-xs text-muted-foreground text-center">Milestones & timeline</p>
              </div>

              <div className="bg-card border rounded-lg p-4">
                <div className="w-10 h-10 bg-muted text-muted-foreground rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-semibold">
                  4
                </div>
                <h4 className="font-medium text-center mb-2">Documentation</h4>
                <p className="text-xs text-muted-foreground text-center">Starter sections</p>
              </div>

              <div className="bg-card border rounded-lg p-4">
                <div className="w-10 h-10 bg-muted text-muted-foreground rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-semibold">
                  5
                </div>
                <h4 className="font-medium text-center mb-2">Review</h4>
                <p className="text-xs text-muted-foreground text-center">Summary & save</p>
              </div>
            </div>
          </div>

          {/* Arrow Down */}
          <div className="flex justify-center mt-6">
            <div className="w-0.5 h-8 bg-border"></div>
            <svg className="w-6 h-6 text-muted-foreground -mt-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {/* Phase 4: Project Management */}
        <div className="relative">
          <div className="flex items-center mb-6">
            <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-semibold mr-3">
              4
            </div>
            <h3 className="text-xl font-semibold">Project Management</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h4 className="font-medium mb-2">Documentation</h4>
              <p className="text-sm text-muted-foreground">Track progress, citations</p>
            </div>

            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h4 className="font-medium mb-2">Analytics</h4>
              <p className="text-sm text-muted-foreground">Progress tracking</p>
            </div>

            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h4 className="font-medium mb-2">AI Assistant</h4>
              <p className="text-sm text-muted-foreground">Research guidance</p>
            </div>

            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h4 className="font-medium mb-2">References</h4>
              <p className="text-sm text-muted-foreground">Citation management</p>
            </div>
          </div>
        </div>

        {/* Data Flow */}
        <div className="bg-muted/30 rounded-lg p-6 mt-12">
          <h3 className="text-lg font-semibold mb-4 text-center">Data Flow & State Management</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="bg-card border rounded-lg p-4">
                <h4 className="font-medium mb-2">User State</h4>
                <p className="text-sm text-muted-foreground">Profile, preferences, onboarding status</p>
              </div>
            </div>
            <div>
              <div className="bg-card border rounded-lg p-4">
                <h4 className="font-medium mb-2">Project State</h4>
                <p className="text-sm text-muted-foreground">Active projects, progress, milestones</p>
              </div>
            </div>
            <div>
              <div className="bg-card border rounded-lg p-4">
                <h4 className="font-medium mb-2">AI Integration</h4>
                <p className="text-sm text-muted-foreground">Suggestions, proposals, guidance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
