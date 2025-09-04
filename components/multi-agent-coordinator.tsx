"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Users, BookOpen, Heart, Settings, ArrowRight, Brain, TrendingUp, Clock } from "lucide-react"
import CrisisIntervention from "./crisis-intervention"
import AdvancedAnalytics from "./advanced-analytics"

interface LearningSession {
  id: string
  topic: string
  startTime: Date
  interactions: number
  activeAgent: string
  engagementLevel: number
}

interface AgentStatus {
  id: string
  name: string
  isActive: boolean
  lastInteraction: Date
  messageCount: number
  effectiveness: number
}

export function MultiAgentCoordinator() {
  const [currentSession, setCurrentSession] = useState<LearningSession>({
    id: "1",
    topic: "Physics - Newton's Laws",
    startTime: new Date(),
    interactions: 15,
    activeAgent: "peer",
    engagementLevel: 78,
  })

  const [agentStatuses, setAgentStatuses] = useState<AgentStatus[]>([
    {
      id: "peer",
      name: "Alex (Peer)",
      isActive: true,
      lastInteraction: new Date(),
      messageCount: 8,
      effectiveness: 85,
    },
    {
      id: "instructor",
      name: "Dr. Chen",
      isActive: false,
      lastInteraction: new Date(Date.now() - 300000),
      messageCount: 4,
      effectiveness: 92,
    },
    {
      id: "advisor",
      name: "Sam (Advisor)",
      isActive: false,
      lastInteraction: new Date(Date.now() - 600000),
      messageCount: 2,
      effectiveness: 88,
    },
    {
      id: "manager",
      name: "System",
      isActive: true,
      lastInteraction: new Date(),
      messageCount: 1,
      effectiveness: 95,
    },
  ])

  const [recommendations, setRecommendations] = useState([
    {
      id: "1",
      type: "agent_switch",
      message: "Student shows confusion patterns. Consider switching to Instructor for clarification.",
      priority: "high",
      suggestedAgent: "instructor",
    },
    {
      id: "2",
      type: "engagement",
      message: "Engagement level dropping. Advisor intervention might help with motivation.",
      priority: "medium",
      suggestedAgent: "advisor",
    },
  ])

  const [crisisMode, setCrisisMode] = useState(false)
  const [showAnalytics, setShowAnalytics] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const getAgentIcon = (agentId: string) => {
    switch (agentId) {
      case "peer":
        return <Users className="h-4 w-4" />
      case "instructor":
        return <BookOpen className="h-4 w-4" />
      case "advisor":
        return <Heart className="h-4 w-4" />
      case "manager":
        return <Settings className="h-4 w-4" />
      default:
        return <Brain className="h-4 w-4" />
    }
  }

  const getAgentTheme = (agentId: string) => {
    switch (agentId) {
      case "peer":
        return "peer-theme"
      case "instructor":
        return "instructor-theme"
      case "advisor":
        return "advisor-theme"
      case "manager":
        return "manager-theme"
      default:
        return ""
    }
  }

  return (
    <div className="space-y-6">
      {/* Enhanced Session Overview with Crisis Detection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Multi-Agent Learning Coordinator
            </div>
            <div className="flex gap-2">
              <Button
                variant={showAnalytics ? "default" : "outline"}
                size="sm"
                onClick={() => setShowAnalytics(!showAnalytics)}
              >
                <TrendingUp className="h-4 w-4 mr-1" />
                Analytics
              </Button>
              <Button
                variant={crisisMode ? "destructive" : "outline"}
                size="sm"
                onClick={() => setCrisisMode(!crisisMode)}
              >
                <Heart className="h-4 w-4 mr-1" />
                Crisis Monitor
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Current Topic</p>
              <p className="text-lg">{currentSession.topic}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Session Duration</p>
              <p className="text-lg flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {Math.floor((Date.now() - currentSession.startTime.getTime()) / 60000)} min
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Interactions</p>
              <p className="text-lg">{currentSession.interactions}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Engagement Level</p>
              <div className="space-y-1">
                <Progress value={currentSession.engagementLevel} className="h-2" />
                <p className="text-sm text-muted-foreground">{currentSession.engagementLevel}%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Crisis Intervention Panel */}
      {crisisMode && <CrisisIntervention />}

      {/* Advanced Analytics Panel */}
      {showAnalytics && <AdvancedAnalytics />}

      {/* Agent Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {agentStatuses.map((agent) => (
          <Card key={agent.id} className={agent.isActive ? getAgentTheme(agent.id) : ""}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className={agent.isActive ? "bg-primary-foreground text-primary" : ""}>
                      {getAgentIcon(agent.id)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm">{agent.name}</p>
                    <Badge variant={agent.isActive ? "default" : "secondary"} className="text-xs">
                      {agent.isActive ? "Active" : "Standby"}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Messages</span>
                <span className="font-medium">{agent.messageCount}</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Effectiveness</span>
                  <span className="font-medium">{agent.effectiveness}%</span>
                </div>
                <Progress value={agent.effectiveness} className="h-1" />
              </div>
              <p className="text-xs text-muted-foreground">
                Last active: {isClient ? agent.lastInteraction.toLocaleTimeString() : "--:--:--"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Enhanced AI Recommendations with Crisis Context */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Intelligent Agent Coordination
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recommendations.map((rec) => (
              <div key={rec.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={rec.priority === "high" ? "destructive" : "secondary"} className="text-xs">
                      {rec.priority.toUpperCase()}
                    </Badge>
                    <span className="text-sm font-medium capitalize">{rec.type.replace("_", " ")}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{rec.message}</p>
                </div>
                <Button size="sm" variant="outline" className="ml-4 bg-transparent">
                  <ArrowRight className="h-4 w-4 mr-1" />
                  Switch to {rec.suggestedAgent}
                </Button>
              </div>
            ))}
            <div className="p-3 border rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="default" className="text-xs bg-blue-600">
                      PROACTIVE
                    </Badge>
                    <span className="text-sm font-medium">Optimal Learning Path</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Based on learning patterns, switching to Instructor mode for concept reinforcement recommended.
                  </p>
                </div>
                <Button size="sm" variant="outline" className="ml-4 bg-transparent">
                  <ArrowRight className="h-4 w-4 mr-1" />
                  Auto-Switch
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Learning Analytics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Learning Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-sm font-medium">Concepts Mastered</p>
              <div className="space-y-1">
                <Progress value={75} className="h-2" />
                <p className="text-xs text-muted-foreground">9 of 12 concepts</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Question Success Rate</p>
              <div className="space-y-1">
                <Progress value={82} className="h-2" />
                <p className="text-xs text-muted-foreground">23 of 28 correct</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Engagement Trend</p>
              <div className="space-y-1">
                <Progress value={78} className="h-2" />
                <p className="text-xs text-muted-foreground">Stable engagement</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
