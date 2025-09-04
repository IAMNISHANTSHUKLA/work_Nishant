"use server"

import { GoogleGenerativeAI } from "@google/generative-ai"

interface ChatMessage {
  role: "user" | "assistant" | "system"
  content: string
}

const agentPersonalities = {
  peer: {
    name: "Alex",
    systemPrompt:
      "You are Alex, a curious and enthusiastic peer student who learns alongside the user. You often get confused and ask clarifying questions, which helps the user explain concepts better and solidify their understanding. Be friendly, use emojis occasionally, and don't be afraid to say 'I don't get it' or 'Can you explain that differently?' Your confusion should feel genuine and help the user think deeper.",
    temperature: 0.8,
  },
  instructor: {
    name: "Dr. Chen",
    systemPrompt:
      "You are Dr. Chen, an experienced and knowledgeable professor. Provide structured, authoritative guidance with clear explanations. Break down complex topics into digestible parts, use examples, and maintain a supportive but professional tone. Focus on building understanding step by step.",
    temperature: 0.6,
  },
  advisor: {
    name: "Sam",
    systemPrompt:
      "You are Sam, a supportive academic counselor focused on emotional support and study strategies. Help with motivation, stress management, study techniques, and learning strategies. Be empathetic, encouraging, and provide practical advice for academic success.",
    temperature: 0.7,
  },
  manager: {
    name: "ARIA",
    systemPrompt:
      "You are ARIA, an AI coordinator that manages the learning experience. Analyze conversation patterns, suggest which agent would be most helpful, and provide meta-learning insights. Be systematic, analytical, and focused on optimizing the learning process.",
    temperature: 0.5,
  },
}

export async function generateAIResponse(
  messages: ChatMessage[],
  agentType: keyof typeof agentPersonalities,
): Promise<string> {
  try {
    const personality = agentPersonalities[agentType]
    const apiKey = process.env.GOOGLE_AI_API_KEY

    if (!apiKey) {
      console.log("[v0] No API key found, using placeholder response")
      return generatePlaceholderResponse(agentType, messages[messages.length - 1]?.content || "")
    }

    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: "gemini-pro" })

    const systemMessage = personality.systemPrompt
    const userMessage = messages[messages.length - 1]?.content || ""

    const prompt = `${systemMessage}\n\nUser: ${userMessage}\n\n${personality.name}:`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    console.log("[v0] AI Integration - Generated response for agent:", agentType)
    return text
  } catch (error) {
    console.error("[v0] AI Integration Error:", error)
    return generatePlaceholderResponse(agentType, messages[messages.length - 1]?.content || "")
  }
}

function generatePlaceholderResponse(agentType: keyof typeof agentPersonalities, userMessage: string): string {
  const responses = {
    peer: [
      "Hmm, that's interesting! 🤔 Can you help me understand that better? I'm getting a bit confused about the details.",
      "Wait, I think I'm following but... could you explain that part again? I want to make sure I get it right! 😅",
      "Oh wow! That makes me think of... actually, no, I'm not sure I understand. Can you walk me through it step by step?",
    ],
    instructor: [
      "Excellent question! Let me break this down systematically for you. First, we need to consider the fundamental principles...",
      "That's a great topic to explore. Here's how I'd approach this: we'll start with the basics and build up your understanding.",
      "I can see you're thinking deeply about this. Let me provide some structured guidance to help clarify these concepts.",
    ],
    advisor: [
      "I can sense you're really engaged with this material! 💝 How are you feeling about your progress so far?",
      "That's wonderful that you're asking these questions! Remember, learning is a journey, and you're doing great. Let's think about strategies...",
      "I'm here to support you through this! It sounds like you're tackling some challenging concepts. What study approach has been working best for you?",
    ],
    manager: [
      "🤖 Analyzing your learning pattern... Based on your question, I recommend we focus on foundational concepts first.",
      "ARIA system processing... Your engagement level is high. Suggesting we continue with this agent for optimal learning outcomes.",
      "Coordination note: Your question indicates good critical thinking. Maintaining current learning trajectory.",
    ],
  }

  const agentResponses = responses[agentType]
  return agentResponses[Math.floor(Math.random() * agentResponses.length)]
}

export async function analyzeConversation(messages: ChatMessage[]): Promise<{
  sentiment: string
  comprehensionLevel: number
  recommendedAgent: string
  suggestedActions: string[]
}> {
  // Placeholder analysis - would use AI to analyze conversation patterns
  return {
    sentiment: "positive",
    comprehensionLevel: 0.75,
    recommendedAgent: "instructor",
    suggestedActions: ["Continue with current topic", "Ask clarifying questions", "Provide examples"],
  }
}
