"use client"

import { useMemo } from "react"
import { Card } from "@/components/ui/card"
import { detectAIContent, getAIContentScore } from "../utils/ai-content-detector"
import { AlertTriangle, CheckCircle, AlertCircle, Lightbulb } from "lucide-react"

interface AIContentAnalyzerProps {
  text: string
}

export function AIContentAnalyzer({ text }: AIContentAnalyzerProps) {
  const flags = useMemo(() => detectAIContent(text), [text])
  const score = useMemo(() => getAIContentScore(flags), [flags])

  if (!text.trim()) {
    return null
  }

  const suggestions = [
    "Replace em dashes (—) with regular dashes (-) or commas",
    "Use fewer hand emojis in calls-to-action",
    "Replace generic business phrases with specific examples",
    "Start with personal experiences instead of generic openers",
    "Break up long bullet point lists into paragraphs",
    "Use your own voice instead of corporate speak",
  ]

  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-center gap-2">
        {score.level === "low" ? (
          <CheckCircle className="w-5 h-5 text-green-600" />
        ) : score.level === "medium" ? (
          <AlertTriangle className="w-5 h-5 text-orange-600" />
        ) : (
          <AlertCircle className="w-5 h-5 text-red-600" />
        )}
        <h3 className="font-semibold">AI Content Analysis</h3>
      </div>

      <div
        className={`p-3 rounded-lg ${
          score.level === "low"
            ? "bg-green-50 text-green-800"
            : score.level === "medium"
              ? "bg-orange-50 text-orange-800"
              : "bg-red-50 text-red-800"
        }`}
      >
        <p className="text-sm font-medium">{score.message}</p>
        <p className="text-xs mt-1">
          {flags.length} AI-like pattern{flags.length !== 1 ? "s" : ""} detected (Score: {score.score})
        </p>
      </div>

      {flags.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            Suggestions to improve authenticity:
          </h4>
          <ul className="text-xs space-y-1 text-gray-600">
            {suggestions.slice(0, Math.min(3, flags.length)).map((suggestion, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-gray-400 mt-2 flex-shrink-0" />
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  )
}
