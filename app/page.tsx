"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import StudySessionManager from "@/components/study-session-manager"
import AssessmentQuiz from "@/components/assessment-quiz"
import GoalManagement from "@/components/goal-management"
import { MultiAgentCoordinator } from "@/components/multi-agent-coordinator"
import LearningAnalytics from "@/components/learning-analytics"
import {
  BookOpen,
  Users,
  Heart,
  Settings,
  MessageCircle,
  Send,
  BarChart3,
  Lightbulb,
  Target,
  Brain,
  Sparkles,
  TrendingUp,
  Clock,
  Award,
  Zap,
  Star,
  Smile,
  ThumbsUp,
  Coffee,
  Rocket,
} from "lucide-react"
import { generateAIResponse } from "@/app/actions/ai-actions"

type AgentType = "peer" | "instructor" | "advisor" | "manager"

interface Message {
  id: string
  content: string
  sender: "user" | AgentType
  timestamp: Date
  emotion?: string
}

interface Agent {
  id: AgentType
  name: string
  description: string
  icon: React.ReactNode
  personality: string
  themeClass: string
  color: string
  avatar: string
  status: "online" | "busy" | "away"
}

interface LearningSession {
  topic: string
  duration: number
  questionsAsked: number
  conceptsLearned: string[]
  agentsUsed: AgentType[]
}

const agents: Agent[] = [
  {
    id: "peer",
    name: "Alex",
    description: "Your curious study buddy who learns alongside you",
    icon: <Users className="h-5 w-5" />,
    personality: "Curious, occasionally confused, asks great questions",
    themeClass: "peer-theme",
    color: "peer-primary",
    avatar: "🤔",
    status: "online",
  },
  {
    id: "instructor",
    name: "Dr. Chen",
    description: "Expert professor with deep knowledge and structured teaching",
    icon: <BookOpen className="h-5 w-5" />,
    personality: "Knowledgeable, authoritative, supportive",
    themeClass: "instructor-theme",
    color: "instructor-primary",
    avatar: "👨‍🏫",
    status: "online",
  },
  {
    id: "advisor",
    name: "Sam",
    description: "Supportive counselor for motivation and study strategies",
    icon: <Heart className="h-5 w-5" />,
    personality: "Empathetic, encouraging, strategic",
    themeClass: "advisor-theme",
    color: "advisor-primary",
    avatar: "💝",
    status: "online",
  },
  {
    id: "manager",
    name: "ARIA",
    description: "AI coordinator managing your optimal learning experience",
    icon: <Settings className="h-5 w-5" />,
    personality: "Analytical, coordinating, systematic",
    themeClass: "manager-theme",
    color: "manager-primary",
    avatar: "🤖",
    status: "online",
  },
]

export default function AILearningPlatform() {
  const [activeAgent, setActiveAgent] = useState<AgentType>("peer")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hey there! 👋 I'm Alex, your study buddy! I'm super excited to learn with you today. What topic should we dive into? Fair warning - I might ask lots of questions because I get confused easily, but that's how we learn together! 😊",
      sender: "peer",
      timestamp: new Date(),
      emotion: "excited",
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isMultiAgentMode, setIsMultiAgentMode] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [learningStats, setLearningStats] = useState({
    conceptsLearned: 12,
    questionsAsked: 28,
    studySessions: 5,
    totalTime: 240, // minutes
    streak: 3,
    level: 2,
  })
  const [currentView, setCurrentView] = useState<"chat" | "goals" | "sessions" | "quiz" | "coordinator" | "analytics">(
    "chat",
  )

  const currentAgent = agents.find((agent) => agent.id === activeAgent)!

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    try {
      const chatMessages = [
        {
          role: "user" as const,
          content: inputMessage,
        },
      ]

      const aiResponse = await generateAIResponse(chatMessages, activeAgent)

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        sender: activeAgent,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsTyping(false)

      // Update learning stats
      setLearningStats((prev) => ({
        ...prev,
        questionsAsked: prev.questionsAsked + 1,
      }))
    } catch (error) {
      console.error("[v0] Error generating AI response:", error)
      setIsTyping(false)

      // Fallback response on error
      const fallbackMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I'm having trouble connecting right now. Let me try a different approach to help you! 🤔",
        sender: activeAgent,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, fallbackMessage])
    }
  }

  const switchAgent = (agentId: AgentType) => {
    setActiveAgent(agentId)
    const agent = agents.find((a) => a.id === agentId)!
    const switchMessage: Message = {
      id: Date.now().toString(),
      content: `🔄 Switching to ${agent.name}... ${agent.avatar}`,
      sender: "manager",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, switchMessage])

    // Add agent-specific greeting
    setTimeout(() => {
      const greetings = {
        peer: "Hey! Alex here! 👋 Ready to learn together? What's on your mind?",
        instructor: "Good day! Dr. Chen at your service. 📚 How may I assist your learning journey today?",
        advisor: "Hello there! Sam here! 💝 I'm here to support you. How are you feeling about your studies?",
        manager: "ARIA system online. 🤖 Optimizing your learning experience. How can I coordinate your session?",
      }

      const greetingMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: greetings[agentId],
        sender: agentId,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, greetingMessage])
    }, 800)
  }

  const sampleQuestions = [
    {
      id: "1",
      question: "What is the primary purpose of React hooks?",
      options: [
        "To replace class components entirely",
        "To allow state and lifecycle features in functional components",
        "To improve performance of React applications",
        "To handle routing in React applications",
      ],
      correctAnswer: 1,
      explanation:
        "React hooks allow you to use state and other React features in functional components, providing a more direct API to the React concepts you already know.",
      difficulty: "medium" as const,
    },
    {
      id: "2",
      question: "Which hook would you use to perform side effects in a functional component?",
      options: ["useState", "useContext", "useEffect", "useReducer"],
      correctAnswer: 2,
      explanation:
        "useEffect is the hook designed for performing side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM.",
      difficulty: "easy" as const,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Brain className="h-8 w-8 text-primary" />
                <Sparkles className="h-4 w-4 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  AI Learning Platform
                </h1>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Zap className="h-3 w-3 text-yellow-500" />
                  Multi-Agent Learning Experience
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="flex items-center gap-1">
                <Star className="h-3 w-3 text-yellow-500" />
                Level {learningStats.level}
              </Badge>

              <div className="flex gap-1 bg-muted p-1 rounded-lg">
                <Button
                  variant={currentView === "chat" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrentView("chat")}
                >
                  Chat
                </Button>
                <Button
                  variant={currentView === "goals" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrentView("goals")}
                >
                  Goals
                </Button>
                <Button
                  variant={currentView === "sessions" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrentView("sessions")}
                >
                  Sessions
                </Button>
                <Button
                  variant={currentView === "quiz" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrentView("quiz")}
                >
                  Quiz
                </Button>
                <Button
                  variant={currentView === "coordinator" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrentView("coordinator")}
                >
                  Coordinator
                </Button>
                <Button
                  variant={currentView === "analytics" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrentView("analytics")}
                >
                  Analytics
                </Button>
              </div>

              <Button
                variant={isMultiAgentMode ? "default" : "outline"}
                size="sm"
                onClick={() => setIsMultiAgentMode(!isMultiAgentMode)}
                className="flex items-center gap-2"
              >
                <Rocket className="h-4 w-4" />
                {isMultiAgentMode ? "Single Agent" : "Multi-Agent Mode"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {currentView === "chat" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1 space-y-4">
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    AI Learning Team
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {agents.map((agent) => (
                    <div
                      key={agent.id}
                      className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                        activeAgent === agent.id
                          ? `${agent.themeClass} bg-primary text-primary-foreground border-primary shadow-lg`
                          : "hover:bg-muted border-transparent hover:border-primary/30"
                      }`}
                      onClick={() => switchAgent(agent.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback
                              className={`text-lg ${activeAgent === agent.id ? "bg-primary-foreground text-primary" : ""}`}
                            >
                              {agent.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div
                            className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background ${
                              agent.status === "online"
                                ? "bg-green-500"
                                : agent.status === "busy"
                                  ? "bg-yellow-500"
                                  : "bg-gray-400"
                            }`}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{agent.name}</p>
                          <p
                            className={`text-xs truncate ${
                              activeAgent === agent.id ? "text-primary-foreground/80" : "text-muted-foreground"
                            }`}
                          >
                            {agent.personality}
                          </p>
                        </div>
                        {activeAgent === agent.id && <Sparkles className="h-4 w-4 text-yellow-300 animate-pulse" />}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700">
                    <BarChart3 className="h-5 w-5" />
                    Learning Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="stats" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="stats">Stats</TabsTrigger>
                      <TabsTrigger value="achievements">Rewards</TabsTrigger>
                    </TabsList>
                    <TabsContent value="stats" className="space-y-4 mt-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Concepts Learned</span>
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            {learningStats.conceptsLearned}
                          </Badge>
                        </div>
                        <Progress value={(learningStats.conceptsLearned / 20) * 100} className="h-2" />

                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Questions Asked</span>
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                            {learningStats.questionsAsked}
                          </Badge>
                        </div>
                        <Progress value={(learningStats.questionsAsked / 50) * 100} className="h-2" />

                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Study Streak</span>
                          <Badge variant="secondary" className="bg-orange-100 text-orange-700 flex items-center gap-1">
                            <Coffee className="h-3 w-3" />
                            {learningStats.streak} days
                          </Badge>
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="achievements" className="space-y-3 mt-4">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 rounded-lg bg-yellow-100 text-center">
                          <Award className="h-6 w-6 text-yellow-600 mx-auto mb-1" />
                          <p className="text-xs font-medium text-yellow-700">Curious Learner</p>
                        </div>
                        <div className="p-2 rounded-lg bg-purple-100 text-center">
                          <ThumbsUp className="h-6 w-6 text-purple-600 mx-auto mb-1" />
                          <p className="text-xs font-medium text-purple-700">Great Questions</p>
                        </div>
                        <div className="p-2 rounded-lg bg-pink-100 text-center">
                          <Smile className="h-6 w-6 text-pink-600 mx-auto mb-1" />
                          <p className="text-xs font-medium text-pink-700">Positive Attitude</p>
                        </div>
                        <div className="p-2 rounded-lg bg-indigo-100 text-center">
                          <TrendingUp className="h-6 w-6 text-indigo-600 mx-auto mb-1" />
                          <p className="text-xs font-medium text-indigo-700">Fast Learner</p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card className={`h-[600px] ${currentAgent.themeClass} border-2 shadow-xl`}>
                <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-primary-foreground text-primary text-lg">
                            {currentAgent.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-primary-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                          {currentAgent.name}
                          {currentAgent.id === "peer" && <Smile className="h-4 w-4" />}
                          {currentAgent.id === "instructor" && <BookOpen className="h-4 w-4" />}
                          {currentAgent.id === "advisor" && <Heart className="h-4 w-4" />}
                          {currentAgent.id === "manager" && <Brain className="h-4 w-4" />}
                        </CardTitle>
                        <p className="text-sm text-primary-foreground/80">{currentAgent.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-primary-foreground text-primary">
                        Online
                      </Badge>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-0 flex flex-col h-[500px]">
                  {/* Messages */}
                  <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                        >
                          {message.sender !== "user" && (
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="text-sm">
                                {agents.find((a) => a.id === message.sender)?.avatar || "🤖"}
                              </AvatarFallback>
                            </Avatar>
                          )}
                          <div
                            className={`max-w-[80%] p-3 rounded-lg transition-all duration-300 hover:scale-105 ${
                              message.sender === "user"
                                ? "bg-primary text-primary-foreground ml-auto shadow-md"
                                : "bg-muted shadow-sm border"
                            }`}
                          >
                            <p className="text-sm leading-relaxed">{message.content}</p>
                            <p
                              className={`text-xs mt-1 flex items-center gap-1 ${
                                message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                              }`}
                            >
                              <Clock className="h-3 w-3" />
                              {message.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      ))}
                      {isTyping && (
                        <div className="flex gap-3 justify-start">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-sm">{currentAgent.avatar}</AvatarFallback>
                          </Avatar>
                          <div className="bg-muted p-3 rounded-lg">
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
                        placeholder={`Ask ${currentAgent.name} anything...`}
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                        className="flex-1 border-2 focus:border-primary transition-colors"
                        disabled={isTyping}
                      />
                      <Button
                        onClick={handleSendMessage}
                        className="bg-primary hover:bg-primary/90 transition-all duration-200 hover:scale-105"
                        disabled={isTyping || !inputMessage.trim()}
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200 hover:border-yellow-300 text-yellow-700 hover:text-yellow-800"
                >
                  <Lightbulb className="h-4 w-4" />
                  Get Hint
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 hover:border-blue-300 text-blue-700 hover:text-blue-800"
                >
                  <Target className="h-4 w-4" />
                  Set Goal
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 hover:border-green-300 text-green-700 hover:text-green-800"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask Question
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 hover:border-purple-300 text-purple-700 hover:text-purple-800"
                >
                  <BarChart3 className="h-4 w-4" />
                  View Progress
                </Button>
              </div>
            </div>
          </div>
        )}

        {currentView === "goals" && <GoalManagement />}

        {currentView === "sessions" && <StudySessionManager />}

        {currentView === "quiz" && (
          <AssessmentQuiz
            topic="React Hooks"
            questions={sampleQuestions}
            onComplete={(score, results) => {
              console.log("[v0] Quiz completed:", { score, results })
              // Update learning stats
              setLearningStats((prev) => ({
                ...prev,
                conceptsLearned: prev.conceptsLearned + Math.floor(score / 2),
                questionsAsked: prev.questionsAsked + results.length,
              }))
            }}
          />
        )}

        {currentView === "coordinator" && <MultiAgentCoordinator />}

        {currentView === "analytics" && (
          <LearningAnalytics
            stats={{
              conceptsLearned: learningStats.conceptsLearned,
              questionsAsked: learningStats.questionsAsked,
              studySessions: learningStats.studySessions,
              totalTime: learningStats.totalTime,
              streak: learningStats.streak,
              level: learningStats.level,
              weeklyGoal: 10,
              completedGoals: 7,
            }}
          />
        )}
      </div>
    </div>
  )
}
