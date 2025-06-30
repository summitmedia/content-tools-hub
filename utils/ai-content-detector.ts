export interface AIContentFlag {
  type: "emoji" | "punctuation" | "phrase" | "structure"
  text: string
  reason: string
  severity: "low" | "medium" | "high"
  startIndex: number
  endIndex: number
}

// Common AI-generated content patterns
const AI_PATTERNS = {
  // Em dashes and en dashes (very common in AI writing)
  dashes: {
    pattern: /[—–]/g,
    reason: "Em/en dashes are overused in AI-generated content",
    severity: "high" as const,
    type: "punctuation" as const,
  },

  // Hand emojis often used for CTAs
  handEmojis: {
    pattern: /[👇👋🤝👏🙌👍👎🤲]/gu,
    reason: "Hand emojis are commonly overused in AI-generated CTAs",
    severity: "medium" as const,
    type: "emoji" as const,
  },

  // Common "engagement" emojis
  engagementEmojis: {
    pattern: /[🚀💡🔥⚡✨💪🎯📈💯]/gu,
    reason: "These emojis are frequently overused in AI-generated business content",
    severity: "medium" as const,
    type: "emoji" as const,
  },

  // AI-favorite phrases
  aiPhrases: {
    pattern:
      /\b(let's dive in|here's the thing|at the end of the day|game-changer|leverage|synergy|circle back|double down|move the needle|low-hanging fruit|think outside the box|paradigm shift|disruptive|innovative solution)\b/gi,
    reason: "This phrase is commonly used in AI-generated business content",
    severity: "high" as const,
    type: "phrase" as const,
  },

  // AI conversation starters
  conversationStarters: {
    pattern:
      /^(honestly,|here's what i learned:|the reality is:|let me be clear:|here's my take:|the truth is:|i'll be honest:)/gim,
    reason: "AI often starts sentences with these phrases to sound conversational",
    severity: "medium" as const,
    type: "phrase" as const,
  },

  // Excessive bullet points or numbered lists (AI loves structure)
  excessiveLists: {
    pattern: /(?:^|\n)(?:[•·▪▫‣⁃]|\d+\.)\s.+(?:\n(?:[•·▪▫‣⁃]|\d+\.)\s.+){3,}/gm,
    reason: "Long bullet point lists are a common AI writing pattern",
    severity: "low" as const,
    type: "structure" as const,
  },

  // Question + answer pattern (very AI-like)
  questionAnswer: {
    pattern: /\?\s*\n\s*(?:the answer is|here's how|here's what|the key is|simply put)/gi,
    reason: "Question followed by direct answer is a common AI pattern",
    severity: "high" as const,
    type: "structure" as const,
  },

  // Overuse of "insights" and "takeaways"
  insightWords: {
    pattern: /\b(insights?|takeaways?|key learnings?|actionable tips?)\b/gi,
    reason: "These words are overused in AI-generated professional content",
    severity: "low" as const,
    type: "phrase" as const,
  },

  // Generic enthusiasm
  genericEnthusiasm: {
    pattern: /\b(excited to share|thrilled to announce|delighted to|pleased to share|happy to share)\b/gi,
    reason: "Generic enthusiasm phrases are common in AI writing",
    severity: "medium" as const,
    type: "phrase" as const,
  },
}

export function detectAIContent(text: string): AIContentFlag[] {
  const flags: AIContentFlag[] = []

  Object.entries(AI_PATTERNS).forEach(([key, pattern]) => {
    const matches = Array.from(text.matchAll(pattern.pattern))

    matches.forEach((match) => {
      if (match.index !== undefined) {
        flags.push({
          type: pattern.type,
          text: match[0],
          reason: pattern.reason,
          severity: pattern.severity,
          startIndex: match.index,
          endIndex: match.index + match[0].length,
        })
      }
    })
  })

  // Sort by position in text
  return flags.sort((a, b) => a.startIndex - b.startIndex)
}

export function getAIContentScore(flags: AIContentFlag[]): {
  score: number
  level: "low" | "medium" | "high"
  message: string
} {
  const severityWeights = { low: 1, medium: 2, high: 3 }
  const totalScore = flags.reduce((sum, flag) => sum + severityWeights[flag.severity], 0)

  let level: "low" | "medium" | "high"
  let message: string

  if (totalScore === 0) {
    level = "low"
    message = "Content looks natural and authentic"
  } else if (totalScore <= 3) {
    level = "low"
    message = "Minor AI-like patterns detected"
  } else if (totalScore <= 7) {
    level = "medium"
    message = "Several AI-like patterns detected - consider revising"
  } else {
    level = "high"
    message = "High likelihood of AI-generated content - needs revision"
  }

  return { score: totalScore, level, message }
}
