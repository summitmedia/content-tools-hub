"use client"

import type React from "react"

import { useMemo } from "react"
import { detectAIContent, getAIContentScore } from "../utils/ai-content-detector"
import { AlertTriangle, Info, AlertCircle } from "lucide-react"

interface AIContentHighlighterProps {
  text: string
  className?: string
}

export function AIContentHighlighter({ text, className = "" }: AIContentHighlighterProps) {
  const flags = useMemo(() => detectAIContent(text), [text])
  const score = useMemo(() => getAIContentScore(flags), [flags])

  const highlightedText = useMemo(() => {
    if (flags.length === 0) {
      return <span className={className}>{text}</span>
    }

    const parts: React.ReactNode[] = []
    let lastIndex = 0

    flags.forEach((flag, index) => {
      // Add text before the flagged content
      if (flag.startIndex > lastIndex) {
        parts.push(
          <span key={`text-${index}`} className={className}>
            {text.slice(lastIndex, flag.startIndex)}
          </span>,
        )
      }

      // Add the flagged content with highlighting
      const severityColors = {
        low: "bg-yellow-100 border-yellow-300 text-yellow-800",
        medium: "bg-orange-100 border-orange-300 text-orange-800",
        high: "bg-red-100 border-red-300 text-red-800",
      }

      parts.push(
        <span
          key={`flag-${index}`}
          className={`${className} ${severityColors[flag.severity]} border-b-2 cursor-help relative group`}
          title={flag.reason}
        >
          {flag.text}
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
            {flag.reason}
          </div>
        </span>,
      )

      lastIndex = flag.endIndex
    })

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push(
        <span key="text-end" className={className}>
          {text.slice(lastIndex)}
        </span>,
      )
    }

    return <>{parts}</>
  }, [text, flags, className])

  return (
    <div className="space-y-2">
      {highlightedText}

      {flags.length > 0 && (
        <div
          className={`mt-2 p-2 rounded-lg border ${
            score.level === "high"
              ? "bg-red-50 border-red-200"
              : score.level === "medium"
                ? "bg-orange-50 border-orange-200"
                : "bg-yellow-50 border-yellow-200"
          }`}
        >
          <div className="flex items-center gap-2 text-sm">
            {score.level === "high" ? (
              <AlertCircle className="w-4 h-4 text-red-600" />
            ) : score.level === "medium" ? (
              <AlertTriangle className="w-4 h-4 text-orange-600" />
            ) : (
              <Info className="w-4 h-4 text-yellow-600" />
            )}
            <span
              className={
                score.level === "high"
                  ? "text-red-800"
                  : score.level === "medium"
                    ? "text-orange-800"
                    : "text-yellow-800"
              }
            >
              {score.message}
            </span>
          </div>

          {flags.length > 0 && (
            <div className="mt-2 text-xs space-y-1">
              <p className="font-medium">Detected patterns:</p>
              <ul className="space-y-1">
                {flags.slice(0, 3).map((flag, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        flag.severity === "high"
                          ? "bg-red-400"
                          : flag.severity === "medium"
                            ? "bg-orange-400"
                            : "bg-yellow-400"
                      }`}
                    />
                    <span>
                      "{flag.text}" - {flag.reason}
                    </span>
                  </li>
                ))}
                {flags.length > 3 && <li className="text-gray-600">...and {flags.length - 3} more</li>}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
