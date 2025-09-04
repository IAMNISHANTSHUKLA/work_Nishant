"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import {
  Send,
  Sparkles,
  AlertTriangle,
  Heart,
  TrendingUp,
  Clock,
  MessageCircle,
  Lightbulb,
  Coffee,
  Shield,
} from "lucide-react"
import { generateAIResponse } from "@/app/actions/ai-actions"

interface Message {
  id: string
  content: string
  sender: "user" | "ai"
  timestamp: Date
  agentType?: string
  sentiment?: "positive" | "negative" | "neutral" | "confused" | "frustrated"
  confidence?: number
}

interface CrisisIndicator {
  type: "stress" | "confusion" | "disengagement" | "frustration"
  severity: "low" | "medium" | "high"
  detected: boolean
}

interface EnhancedChatInterfaceProps {
  agentName: string
  agentAvatar: string
  agentPersonality: string
  themeClass: string
  agentType: "peer" | "instructor" | "advisor" | "manager"
  onCrisisDetected?: (indicators: CrisisIndicator[]) => void
  onLearningProgress?: (progress: any) => void
}

export default function EnhancedChatInterface({
  agentName,
  agentAvatar,
  agentPersonality,
  themeClass,
  agentType,
  onCrisisDetected,
  onLearningProgress,
}: EnhancedChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: `Hello! I'm ${agentName}. ${agentPersonality} How can I help you learn today?`,
      sender: "ai",
      timestamp: new Date(),
      sentiment: "positive",
      confidence: 95,
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [crisisIndicators, setCrisisIndicators] = useState<CrisisIndicator[]>([])
  const [engagementLevel, setEngagementLevel] = useState(85)
  const [sessionMetrics, setSessionMetrics] = useState({
    questionsAsked: 0,
    conceptsDiscussed: 0,
    confusionCount: 0,
    positiveInteractions: 0,
  })
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  // Crisis detection logic
  const detectCrisis = (newMessage: Message) => {
    const indicators: CrisisIndicator[] = []

    // Analyze message content for crisis indicators
    const content = newMessage.content.toLowerCase()

    if (content.includes("confused") || content.includes("don't understand") || content.includes("lost")) {
      indicators.push({ type: "confusion", severity: "medium", detected: true })
    }

    if (content.includes("frustrated") || content.includes("angry") || content.includes("hate")) {
      indicators.push({ type: "frustration", severity: "high", detected: true })
    }

    if (content.includes("stressed") || content.includes("overwhelmed") || content.includes("anxious")) {
      indicators.push({ type: "stress", severity: "high", detected: true })
    }

    // Check for repeated confusion patterns
    const recentMessages = messages.slice(-5)
    const confusionCount = recentMessages.filter(
      (m) => m.sender === "user" && m.content.toLowerCase().includes("confused"),
    ).length

    if (confusionCount >= 2) {
      indicators.push({ type: "confusion", severity: "high", detected: true })
    }

    setCrisisIndicators(indicators)
    if (indicators.length > 0 && onCrisisDetected) {
      onCrisisDetected(indicators)
    }
  }

  // Update engagement and metrics
  const updateMetrics = (message: Message) => {
    if (message.sender === "user") {
      setSessionMetrics((prev) => ({
        ...prev,
        questionsAsked: message.content.includes("?") ? prev.questionsAsked + 1 : prev.questionsAsked,
        confusionCount: message.content.toLowerCase().includes("confused")
          ? prev.confusionCount + 1
          : prev.confusionCount,
        positiveInteractions:
          message.sentiment === "positive" ? prev.positiveInteractions + 1 : prev.positiveInteractions,
      }))

      // Update engagement based on interaction quality
      const newEngagement = Math.max(
        20,
        Math.min(
          100,
          engagementLevel + (message.sentiment === "positive" ? 5 : message.sentiment === "negative" ? -10 : 0),
        ),
      )
      setEngagementLevel(newEngagement)
    }
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
      sentiment: "neutral", // Could be enhanced with sentiment analysis
      confidence: 80,
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsLoading(true)

    // Detect crisis and update metrics
    detectCrisis(userMessage)
    updateMetrics(userMessage)

    try {
      const chatMessages = [
        {
          role: "user" as const,
          content: inputMessage,
        },
      ]

      const aiResponse = await generateAIResponse(chatMessages, agentType)

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        sender: "ai",
        timestamp: new Date(),
        sentiment: "positive",
        confidence: 90,
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)

      // Report learning progress
      if (onLearningProgress) {
        onLearningProgress({
          engagement: engagementLevel,
          metrics: sessionMetrics,
          crisisLevel: crisisIndicators.length,
        })
      }
    } catch (error) {
      console.error("[v0] Error generating AI response:", error)
      setIsLoading(false)

      const fallbackMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I'm having some trouble right now, but I'm still here to help! Can you try asking again? 😊",
        sender: "ai",
        timestamp: new Date(),
        sentiment: "positive",
        confidence: 70,
      }
      setMessages((prev) => [...prev, fallbackMessage])
    }
  }

  const getSentimentColor = (sentiment?: string) => {
    switch (sentiment) {
      case "positive":
        return "text-green-600"
      case "negative":
        return "text-red-600"
      case "confused":
        return "text-yellow-600"
      case "frustrated":
        return "text-orange-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-4">
      {/* Crisis Alert */}
      {crisisIndicators.length > 0 && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Support Needed:</strong> I've detected some learning challenges.
            {crisisIndicators.map((indicator) => indicator.type).join(", ")} indicators found.
            <div className="flex gap-2 mt-2">
              <Button size="sm" variant="outline" className="text-xs bg-transparent">
                <Heart className="h-3 w-3 mr-1" />
                Get Support
              </Button>
              <Button size="sm" variant="outline" className="text-xs bg-transparent">
                <Coffee className="h-3 w-3 mr-1" />
                Take Break
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Engagement Metrics */}
      <Card className="border-2 border-primary/20">
        <CardContent className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-sm font-medium">Engagement</p>
              <Progress value={engagementLevel} className="h-2 mt-1" />
              <p className="text-xs text-muted-foreground mt-1">{engagementLevel}%</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Questions</p>
              <p className="text-lg font-bold text-primary">{sessionMetrics.questionsAsked}</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Concepts</p>
              <p className="text-lg font-bold text-primary">{sessionMetrics.conceptsDiscussed}</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Mood</p>
              <div className="flex justify-center">
                {engagementLevel > 80 ? "😊" : engagementLevel > 60 ? "😐" : "😟"}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Chat Interface */}
      <Card className={`h-full ${themeClass}`}>
        <CardHeader className="bg-primary text-primary-foreground">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-primary-foreground text-primary text-lg">{agentAvatar}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="flex items-center gap-2">
                {agentName}
                <Sparkles className="h-4 w-4" />
              </CardTitle>
              <p className="text-sm text-primary-foreground/80">{agentPersonality}</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary-foreground text-primary">
                AI Powered
              </Badge>
              {crisisIndicators.length > 0 && (
                <Badge variant="destructive" className="animate-pulse">
                  <Shield className="h-3 w-3 mr-1" />
                  Support Mode
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0 flex flex-col h-[500px]">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.sender === "ai" && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-sm">{agentAvatar}</AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={`max-w-[80%] p-3 rounded-lg transition-all hover:scale-105 ${
                      message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted border"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p
                        className={`text-xs ${
                          message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        <Clock className="h-3 w-3 inline mr-1" />
                        {isClient ? message.timestamp.toLocaleTimeString() : "--:--:--"}
                      </p>
                      {message.sentiment && (
                        <Badge variant="outline" className={`text-xs ${getSentimentColor(message.sentiment)}`}>
                          {message.sentiment}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-sm">{agentAvatar}</AvatarFallback>
                  </Avatar>
                  <div className="bg-muted p-3 rounded-lg border">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="w-2 h-2 bg-primary rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="border-t p-4 bg-muted/30">
            <div className="flex gap-2">
              <Input
                placeholder={`Message ${agentName}...`}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1 border-2 focus:border-primary transition-colors"
                disabled={isLoading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-primary hover:bg-primary/90 transition-all hover:scale-105"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex gap-2 mt-2">
              <Button size="sm" variant="outline" className="text-xs bg-transparent">
                <Lightbulb className="h-3 w-3 mr-1" />
                Hint
              </Button>
              <Button size="sm" variant="outline" className="text-xs bg-transparent">
                <MessageCircle className="h-3 w-3 mr-1" />
                Clarify
              </Button>
              <Button size="sm" variant="outline" className="text-xs bg-transparent">
                <TrendingUp className="h-3 w-3 mr-1" />
                Progress
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
