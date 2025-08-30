import { PenTool, BookOpen, FileText, FileCheck, MessageSquare, Users } from "lucide-react"
import { LucideIcon } from "lucide-react"

export type Feature = {
  icon: LucideIcon
  title: string
  description: string
  buttonText: string
}

export const features: Feature[] = [
  {
    icon: PenTool,
    title: "Academic Writing",
    description:
      "Get assistance with your academic papers, essays, and research reports. Our AI-powered tool helps you structure your arguments, improve your writing style, and ensure proper citations.",
    buttonText: "Start Writing for Free",
  },
  {
    icon: BookOpen,
    title: "Topic Generator",
    description:
      "Generate compelling project topics and research ideas with ease. Our topic generator uses advanced algorithms to suggest relevant and innovative ideas based on your field of study.",
    buttonText: "Generate Project Topics",
  },
  {
    icon: FileText,
    title: "Questionnaire Generator",
    description:
      "Create and download academic questionnaires for your research projects. Our tool helps you design effective surveys with proper question formatting and response options.",
    buttonText: "Generate Questionnaire",
  },
  {
    icon: FileCheck,
    title: "Cover Letter",
    description:
      "Craft professional cover letters to boost your job application success. Our AI assistant helps you highlight your skills and experiences in a compelling way.",
    buttonText: "Write Cover Letter",
  },
  {
    icon: MessageSquare,
    title: "Statement of Purpose",
    description:
      "Write exceptional statements of purpose for your graduate school applications. Our tool guides you through the process of articulating your goals and experiences effectively.",
    buttonText: "Draft Statement of Purpose",
  },
  {
    icon: Users,
    title: "Citation Assistance",
    description:
      "Get help with proper citations and references for your academic work. Our citation tool supports multiple formats including APA, and Harvard, ensuring accuracy and consistency.",
    buttonText: "Cite Sources",
  },
]
