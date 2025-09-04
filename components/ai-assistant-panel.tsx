"use client"

import { MessageSquare } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface AiAssistantPanelProps {
  suggestion?: string
}

const defaultSuggestion =
  "Consider adding more recent sources to your Climate Change Analysis project. I found 3 relevant papers from 2024."

export function AiAssistantPanel({ suggestion = defaultSuggestion }: AiAssistantPanelProps) {
  // ✅ Later: fetch AI suggestions here instead of Page.tsx
  return (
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
          <p className="text-sm text-foreground mb-2">💡 <strong>Suggestion:</strong></p>
          <p className="text-sm text-muted-foreground">{suggestion}</p>
        </div>
        <Button className="w-full" size="sm">
          <MessageSquare className="w-4 h-4 mr-2" />
          Chat with AI
        </Button>
      </CardContent>
    </Card>
  )
}
