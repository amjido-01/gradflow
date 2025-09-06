"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowDown, ArrowRight, CheckCircle, XCircle, Lightbulb, FileText, MapPin, BookOpen, Save } from "lucide-react"

export function ProjectFlowChart() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">New Project Quick Action Flow</h1>
          <p className="text-gray-600">Complete workflow for creating a new academic project</p>
        </div>

        <div className="space-y-8">
          {/* Start Trigger */}
          <div className="flex justify-center">
            <Card className="w-80 border-2 border-emerald-500 bg-emerald-50">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">START</span>
                </div>
                <h3 className="font-semibold text-gray-900">User Clicks "Start New Project"</h3>
                <p className="text-sm text-gray-600 mt-2">From Dashboard Quick Actions</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 1: Project Idea */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <Card className="border-2 border-blue-500">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <CardTitle className="text-lg">Project Idea Step</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm">Custom Idea Input</span>
                  </div>
                  <div className="text-center text-gray-500">OR</div>
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">AI-Generated Ideas</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">Idea Selected</span>
                </div>
                <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                <div className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-500" />
                  <span className="text-sm">No Selection</span>
                </div>
              </div>
            </div>

            <Card className="bg-gray-50">
              <CardContent className="p-4">
                <h4 className="font-medium mb-2">Validation</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Idea must be selected</li>
                  <li>• Custom input min 10 chars</li>
                  <li>• Continue button enabled</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 2: Project Proposal */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <Card className="border-2 border-purple-500">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <CardTitle className="text-lg">Project Proposal</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-purple-500" />
                    <span className="text-sm">AI Generates Proposal</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Loading State: 3-5 seconds
                  </Badge>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-green-500" />
                    <span className="text-sm">User Can Edit</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">Proposal Approved</span>
                </div>
                <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                <div className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-500" />
                  <span className="text-sm">Needs Editing</span>
                </div>
              </div>
            </div>

            <Card className="bg-gray-50">
              <CardContent className="p-4">
                <h4 className="font-medium mb-2">AI Processing</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Analyzes project idea</li>
                  <li>• Generates structured proposal</li>
                  <li>• Includes objectives & scope</li>
                  <li>• Editable by user</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 3: Guidelines & Roadmap */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <Card className="border-2 border-orange-500">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <CardTitle className="text-lg">Guidelines & Roadmap</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-500" />
                    <span className="text-sm">Milestone Cards</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">Timeline View</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Interactive Planning
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">Roadmap Set</span>
                </div>
                <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                <div className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-500" />
                  <span className="text-sm">Needs Planning</span>
                </div>
              </div>
            </div>

            <Card className="bg-gray-50">
              <CardContent className="p-4">
                <h4 className="font-medium mb-2">Roadmap Features</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 4-6 milestone cards</li>
                  <li>• Estimated timelines</li>
                  <li>• Dependency mapping</li>
                  <li>• Progress tracking setup</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 4: Documentation Setup */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <Card className="border-2 border-teal-500">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">4</span>
                  </div>
                  <CardTitle className="text-lg">Documentation Setup</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-teal-500" />
                    <span className="text-sm">Template Sections</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">Citation Setup</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    APA Format Ready
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">Docs Configured</span>
                </div>
                <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                <div className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-500" />
                  <span className="text-sm">Setup Incomplete</span>
                </div>
              </div>
            </div>

            <Card className="bg-gray-50">
              <CardContent className="p-4">
                <h4 className="font-medium mb-2">Documentation</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Introduction template</li>
                  <li>• Methodology section</li>
                  <li>• Results framework</li>
                  <li>• Citation manager</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* Step 5: Review & Save */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <Card className="border-2 border-green-500">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">5</span>
                  </div>
                  <CardTitle className="text-lg">Review & Save</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Save className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Project Summary</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Save className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">Final Confirmation</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Ready to Create
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">Project Created</span>
                </div>
                <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                <div className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-500" />
                  <span className="text-sm">Cancel/Back</span>
                </div>
              </div>
            </div>

            <Card className="bg-gray-50">
              <CardContent className="p-4">
                <h4 className="font-medium mb-2">Final Actions</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Save to database</li>
                  <li>• Create project folder</li>
                  <li>• Initialize tracking</li>
                  <li>• Redirect to project</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </div>

          {/* End Result */}
          <div className="flex justify-center">
            <Card className="w-80 border-2 border-emerald-500 bg-emerald-50">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">Project Successfully Created</h3>
                <p className="text-sm text-gray-600 mt-2">User redirected to project dashboard</p>
                <Badge className="mt-3 bg-emerald-500">Complete</Badge>
              </CardContent>
            </Card>
          </div>

          {/* Error Handling */}
          <div className="mt-12 p-6 bg-red-50 rounded-lg border border-red-200">
            <h3 className="font-semibold text-red-900 mb-3">Error Handling & Edge Cases</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-medium text-red-800 mb-2">Validation Errors</h4>
                <ul className="text-red-700 space-y-1">
                  <li>• Empty required fields</li>
                  <li>• Invalid input formats</li>
                  <li>• Network timeouts</li>
                  <li>• AI generation failures</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-red-800 mb-2">User Actions</h4>
                <ul className="text-red-700 space-y-1">
                  <li>• Back navigation between steps</li>
                  <li>• Cancel at any point</li>
                  <li>• Save draft functionality</li>
                  <li>• Resume incomplete projects</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
