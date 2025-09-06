"use client"

import { useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle,
  FileText,
  Lightbulb,
  Loader2,
  PlusCircle,
  Sparkles,
  Target,
  X,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface NewProjectWizardProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onProjectCreated?: (projectData: ProjectData) => void
}

interface ProjectData {
  idea: string
  proposal: string
  milestones: string[]
  documentation: {
    abstract: string
    introduction: string
    methodology: string
    references: string
  }
}

interface AISuggestionForm {
  engineeringBranch: string
  numberOfIdeas: string
  areasOfInterest: string
  projectType: string
  innovationLevel: string
}

export default function NewProjectWizard({ open, onOpenChange, onProjectCreated }: NewProjectWizardProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [hasCustomIdea, setHasCustomIdea] = useState<boolean | null>(null)
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null)

  const [aiSuggestionForm, setAiSuggestionForm] = useState<AISuggestionForm>({
    engineeringBranch: "",
    numberOfIdeas: "",
    areasOfInterest: "",
    projectType: "",
    innovationLevel: "",
  })

  const [aiGeneratedSuggestions, setAiGeneratedSuggestions] = useState<
    Array<{
      title: string
      description: string
      category: string
    }>
  >([])

  const [projectData, setProjectData] = useState<ProjectData>({
    idea: "",
    proposal: "",
    milestones: [
      "Literature Review and Research Planning",
      "Data Collection and Analysis Setup",
      "Implementation and Testing Phase",
      "Results Analysis and Documentation",
      "Final Review and Presentation",
    ],
    documentation: {
      abstract: "",
      introduction: "",
      methodology: "",
      references: "",
    },
  })

  const totalSteps = 5
  const progressPercentage = (currentStep / totalSteps) * 100

  const suggestedIdeas =
    aiGeneratedSuggestions.length > 0
      ? aiGeneratedSuggestions
      : [
          {
            title: "AI-Powered Learning Analytics",
            description:
              "Develop machine learning models to analyze student learning patterns and improve educational outcomes.",
            category: "Machine Learning",
          },
          {
            title: "Sustainable Urban Planning",
            description: "Research sustainable city development strategies using IoT sensors and data analytics.",
            category: "Environmental Science",
          },
          {
            title: "Mental Health Support Chatbot",
            description: "Create an AI chatbot to provide initial mental health support and resource recommendations.",
            category: "Psychology & AI",
          },
          {
            title: "Blockchain Supply Chain Tracking",
            description: "Implement blockchain technology to improve transparency in food supply chains.",
            category: "Technology",
          },
        ]

  const engineeringBranches = [
    "Computer Science & Engineering",
    "Electrical Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Chemical Engineering",
    "Biomedical Engineering",
    "Aerospace Engineering",
    "Industrial Engineering",
    "Environmental Engineering",
    "Materials Science Engineering",
    "Software Engineering",
    "Data Science & Analytics",
  ]

  const projectTypes = [
    "Software Development",
    "Hardware Design",
    "Research Focus",
    "Data Analysis",
    "Mobile Application",
    "Web Application",
    "IoT System",
    "Machine Learning Model",
    "Robotics Project",
    "Simulation & Modeling",
    "Prototype Development",
    "System Integration",
  ]

  const innovationLevels = [
    "Incremental Improvement",
    "Moderate Innovation",
    "Significant Breakthrough",
    "Cutting-edge Research",
    "Disruptive Technology",
  ]

  const generateAISuggestions = async () => {
    setIsLoading(true)
    // Simulate AI API call with form data
    setTimeout(() => {
      const mockSuggestions = [
        {
          title: `${aiSuggestionForm.projectType} for ${aiSuggestionForm.engineeringBranch}`,
          description: `Innovative ${aiSuggestionForm.projectType.toLowerCase()} project focusing on ${aiSuggestionForm.areasOfInterest} with ${aiSuggestionForm.innovationLevel.toLowerCase()} approach.`,
          category: aiSuggestionForm.engineeringBranch,
        },
        {
          title: `Advanced ${aiSuggestionForm.areasOfInterest} System`,
          description: `${aiSuggestionForm.innovationLevel} project combining ${aiSuggestionForm.engineeringBranch} principles with modern technology.`,
          category: aiSuggestionForm.projectType,
        },
        {
          title: `Smart ${aiSuggestionForm.projectType} Solution`,
          description: `Cutting-edge approach to ${aiSuggestionForm.areasOfInterest} using ${aiSuggestionForm.engineeringBranch} methodologies.`,
          category: "Innovation",
        },
      ]

      // Generate the requested number of ideas
      const numberOfIdeas = Number.parseInt(aiSuggestionForm.numberOfIdeas) || 3
      setAiGeneratedSuggestions(mockSuggestions.slice(0, numberOfIdeas))
      setIsLoading(false)
    }, 2000)
  }

  const handleNext = async () => {
    if (currentStep === 2) {
      setIsLoading(true)
      // Simulate AI proposal generation
      setTimeout(() => {
        setProjectData((prev) => ({
          ...prev,
          proposal: `**Problem Statement:**
The ${prev.idea || selectedSuggestion} presents significant challenges in current research methodologies and practical applications.

**Objectives:**
1. Investigate current approaches and identify gaps
2. Develop innovative solutions using modern techniques
3. Validate findings through comprehensive testing
4. Provide actionable recommendations for implementation

**Methodology:**
This research will employ a mixed-methods approach combining quantitative analysis with qualitative insights. The study will be conducted in three phases: exploratory research, development and testing, and validation through case studies.

**Expected Outcomes:**
The research aims to contribute new knowledge to the field while providing practical solutions that can be implemented in real-world scenarios.`,
        }))
        setIsLoading(false)
        setCurrentStep((prev) => prev + 1)
      }, 2000)
      return
    }

    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleSave = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      onProjectCreated?.(projectData)
      onOpenChange(false)
      // Reset wizard
      setCurrentStep(1)
      setHasCustomIdea(null)
      setSelectedSuggestion(null)
      setAiGeneratedSuggestions([])
      setAiSuggestionForm({
        engineeringBranch: "",
        numberOfIdeas: "",
        areasOfInterest: "",
        projectType: "",
        innovationLevel: "",
      })
      setProjectData({
        idea: "",
        proposal: "",
        milestones: [
          "Literature Review and Research Planning",
          "Data Collection and Analysis Setup",
          "Implementation and Testing Phase",
          "Results Analysis and Documentation",
          "Final Review and Presentation",
        ],
        documentation: {
          abstract: "",
          introduction: "",
          methodology: "",
          references: "",
        },
      })
    }, 1500)
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        if (hasCustomIdea === true) {
          return projectData.idea.trim() !== ""
        } else if (hasCustomIdea === false) {
          // Check if AI form is filled and suggestions are generated, or if a suggestion is selected
          if (aiGeneratedSuggestions.length > 0) {
            return selectedSuggestion !== null
          } else {
            return (
              aiSuggestionForm.engineeringBranch !== "" &&
              aiSuggestionForm.numberOfIdeas !== "" &&
              aiSuggestionForm.areasOfInterest.trim() !== "" &&
              aiSuggestionForm.projectType !== "" &&
              aiSuggestionForm.innovationLevel !== ""
            )
          }
        }
        return false
      case 2:
        return projectData.proposal.trim() !== ""
      case 3:
        return projectData.milestones.every((milestone) => milestone.trim() !== "")
      case 4:
        return Object.values(projectData.documentation).some((field) => field.trim() !== "")
      default:
        return true
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Do you already have a project idea?</h3>
              <p className="text-muted-foreground text-sm">
                Choose to enter your own idea or get AI-powered suggestions
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button
                variant={hasCustomIdea === true ? "default" : "outline"}
                className="h-auto p-4 flex flex-col gap-2"
                onClick={() => {
                  setHasCustomIdea(true)
                  setAiGeneratedSuggestions([])
                  setSelectedSuggestion(null)
                }}
              >
                <PlusCircle className="w-6 h-6" />
                <span className="font-medium">Custom Idea</span>
                <span className="text-xs text-muted-foreground">Enter your own project concept</span>
              </Button>

              <Button
                variant={hasCustomIdea === false ? "default" : "outline"}
                className="h-auto p-4 flex flex-col gap-2"
                onClick={() => {
                  setHasCustomIdea(false)
                  setProjectData((prev) => ({ ...prev, idea: "" }))
                }}
              >
                <Sparkles className="w-6 h-6" />
                <span className="font-medium">Get Suggestions</span>
                <span className="text-xs text-muted-foreground">AI-powered project ideas</span>
              </Button>
            </div>

            {hasCustomIdea === true && (
              <div className="space-y-2">
                <Label htmlFor="custom-idea">Your Project Idea</Label>
                <Textarea
                  id="custom-idea"
                  placeholder="Describe your research project idea..."
                  value={projectData.idea}
                  onChange={(e) => setProjectData((prev) => ({ ...prev, idea: e.target.value }))}
                  className="min-h-[100px]"
                />
              </div>
            )}

            {hasCustomIdea === false && (
              <div className="space-y-4">
                {aiGeneratedSuggestions.length === 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-5 h-5 text-primary" />
                      <span className="font-medium">Tell us about your preferences</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="engineering-branch">Engineering Branch</Label>
                        <Select
                          value={aiSuggestionForm.engineeringBranch}
                          onValueChange={(value) =>
                            setAiSuggestionForm((prev) => ({ ...prev, engineeringBranch: value }))
                          }
                        >
                          <SelectTrigger className="w-full  border-gray-300">
                            <SelectValue placeholder="Select branch" />
                          </SelectTrigger>
                          <SelectContent>
                            {engineeringBranches.map((branch) => (
                              <SelectItem key={branch} value={branch}>
                                {branch}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="number-of-ideas">Number of Ideas</Label>
                        <Select
                          value={aiSuggestionForm.numberOfIdeas}
                          onValueChange={(value) => setAiSuggestionForm((prev) => ({ ...prev, numberOfIdeas: value }))}
                        >
                          <SelectTrigger className="w-full border-gray-300">
                            <SelectValue placeholder="Select count" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="3">3 Ideas</SelectItem>
                            <SelectItem value="5">5 Ideas</SelectItem>
                            <SelectItem value="7">7 Ideas</SelectItem>
                            <SelectItem value="10">10 Ideas</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="areas-of-interest">Areas of Interest</Label>
                      <Textarea
                        id="areas-of-interest"
                        placeholder="Describe your areas of interest (e.g., AI, sustainability, healthcare, robotics...)"
                        value={aiSuggestionForm.areasOfInterest}
                        onChange={(e) => setAiSuggestionForm((prev) => ({ ...prev, areasOfInterest: e.target.value }))}
                        className="min-h-[80px] border-gray-300"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="project-type">Project Type</Label>
                        <Select
                          value={aiSuggestionForm.projectType}
                          onValueChange={(value) => setAiSuggestionForm((prev) => ({ ...prev, projectType: value }))}
                        >
                          <SelectTrigger className="w-full border-gray-300">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            {projectTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="innovation-level">Innovation Level</Label>
                        <Select
                          value={aiSuggestionForm.innovationLevel}
                          onValueChange={(value) =>
                            setAiSuggestionForm((prev) => ({ ...prev, innovationLevel: value }))
                          }
                        >
                          <SelectTrigger className="w-full border-gray-300">
                            <SelectValue placeholder="Select level" />
                          </SelectTrigger>
                          <SelectContent>
                            {innovationLevels.map((level) => (
                              <SelectItem key={level} value={level}>
                                {level}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Button
                      onClick={generateAISuggestions}
                      disabled={!canProceed() || isLoading}
                      className="w-full flex items-center gap-2"
                    >
                      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      {isLoading ? "Generating Ideas..." : "Generate AI Suggestions"}
                    </Button>
                  </div>
                )}

                {aiGeneratedSuggestions.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Lightbulb className="w-5 h-5 text-primary" />
                      <span className="font-medium">AI Generated Project Ideas</span>
                      <Badge variant="secondary" className="text-xs">
                        Based on your preferences
                      </Badge>
                    </div>
                    <div className="grid gap-3">
                      {suggestedIdeas.map((idea, index) => (
                        <Card
                          key={index}
                          className={`cursor-pointer transition-all hover:shadow-md ${
                            selectedSuggestion === idea.title ? "ring-2 ring-primary" : ""
                          }`}
                          onClick={() => setSelectedSuggestion(idea.title)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-medium text-sm">{idea.title}</h4>
                              <Badge variant="secondary" className="text-xs">
                                {idea.category}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{idea.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => {
                        setAiGeneratedSuggestions([])
                        setSelectedSuggestion(null)
                      }}
                      className="w-full"
                    >
                      Generate New Ideas
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Project Proposal</h3>
              <p className="text-muted-foreground text-sm">
                AI-generated proposal based on your idea. Feel free to edit and refine it.
              </p>
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground">Generating your project proposal...</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <span className="font-medium">Generated Proposal</span>
                  <Badge variant="secondary" className="text-xs">
                    AI Generated
                  </Badge>
                </div>
                <Textarea
                  value={projectData.proposal}
                  onChange={(e) => setProjectData((prev) => ({ ...prev, proposal: e.target.value }))}
                  className="min-h-[300px] font-mono text-sm"
                  placeholder="Your project proposal will appear here..."
                />
              </div>
            )}
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Guidelines & Roadmap</h3>
              <p className="text-muted-foreground text-sm">
                Project milestones and timeline. Customize these to fit your research approach.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-primary" />
                <span className="font-medium">Project Milestones</span>
              </div>

              {projectData.milestones.map((milestone, index) => (
                <div key={index} className="space-y-2">
                  <Label htmlFor={`milestone-${index}`}>Milestone {index + 1}</Label>
                  <Input
                    id={`milestone-${index}`}
                    value={milestone}
                    onChange={(e) => {
                      const newMilestones = [...projectData.milestones]
                      newMilestones[index] = e.target.value
                      setProjectData((prev) => ({ ...prev, milestones: newMilestones }))
                    }}
                    placeholder={`Enter milestone ${index + 1}...`}
                  />
                </div>
              ))}
            </div>

            <div className="border-t pt-6 mt-6">
                <div className="flex gap-3 justify-center">
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 bg-transparent"
                    onClick={() => {
                      // Handle download functionality
                      console.log("[v0] Download roadmap clicked")
                    }}
                  >
                    <FileText className="w-4 h-4" />
                    Download Roadmap
                  </Button>

                  <Button
                    className="flex items-center gap-2"
                    onClick={() => {
                      // Handle customize functionality
                      console.log("[v0] Customize roadmap clicked")
                    }}
                  >
                    <Sparkles className="w-4 h-4" />
                    Customize Roadmap
                  </Button>
                </div>
              </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Documentation Setup</h3>
              <p className="text-muted-foreground text-sm">
                Set up your initial documentation structure. You can expand these sections later.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-5 h-5 text-primary" />
                <span className="font-medium">Documentation Sections</span>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="abstract">Abstract</Label>
                  <Textarea
                    id="abstract"
                    placeholder="Brief summary of your research..."
                    value={projectData.documentation.abstract}
                    onChange={(e) =>
                      setProjectData((prev) => ({
                        ...prev,
                        documentation: { ...prev.documentation, abstract: e.target.value },
                      }))
                    }
                    className="min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="introduction">Introduction</Label>
                  <Textarea
                    id="introduction"
                    placeholder="Background and context of your research..."
                    value={projectData.documentation.introduction}
                    onChange={(e) =>
                      setProjectData((prev) => ({
                        ...prev,
                        documentation: { ...prev.documentation, introduction: e.target.value },
                      }))
                    }
                    className="min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="methodology">Methodology</Label>
                  <Textarea
                    id="methodology"
                    placeholder="Research methods and approach..."
                    value={projectData.documentation.methodology}
                    onChange={(e) =>
                      setProjectData((prev) => ({
                        ...prev,
                        documentation: { ...prev.documentation, methodology: e.target.value },
                      }))
                    }
                    className="min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="references">Initial References</Label>
                  <Textarea
                    id="references"
                    placeholder="Key references and sources..."
                    value={projectData.documentation.references}
                    onChange={(e) =>
                      setProjectData((prev) => ({
                        ...prev,
                        documentation: { ...prev.documentation, references: e.target.value },
                      }))
                    }
                    className="min-h-[80px]"
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Review & Save</h3>
              <p className="text-muted-foreground text-sm">
                Review your project details before saving. You can always edit these later.
              </p>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" />
                    Project Idea
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{projectData.idea || selectedSuggestion}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Proposal Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {projectData.proposal.substring(0, 200)}...
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Milestones ({projectData.milestones.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {projectData.milestones.slice(0, 3).map((milestone, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{milestone}</span>
                      </div>
                    ))}
                    {projectData.milestones.length > 3 && (
                      <p className="text-xs text-muted-foreground mt-2">
                        +{projectData.milestones.length - 3} more milestones
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Documentation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {Object.entries(projectData.documentation).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-2">
                        <CheckCircle
                          className={`w-3 h-3 ${value.trim() ? "text-green-500" : "text-muted-foreground"}`}
                        />
                        <span className="capitalize text-muted-foreground">{key}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl min-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>Start New Project</DialogTitle>
              <DialogDescription>
                Step {currentStep} of {totalSteps}
              </DialogDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="mt-4">
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-auto py-4">{renderStepContent()}</div>

        <div className="flex-shrink-0 border-t pt-4">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
              className="flex items-center gap-2 bg-transparent"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            <div className="flex items-center gap-2">
              {currentStep < totalSteps ? (
                <Button onClick={handleNext} disabled={!canProceed() || isLoading} className="flex items-center gap-2">
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Next
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              ) : (
                <Button onClick={handleSave} disabled={isLoading} className="flex items-center gap-2">
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Save Project
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export { NewProjectWizard }
