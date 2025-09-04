"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  TrendingUp,
  Brain,
  Target,
  Zap,
  Award,
  AlertCircle,
  CheckCircle,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react"

interface LearningMetric {
  name: string
  value: number
  change: number
  trend: "up" | "down" | "stable"
  target?: number
}

interface AgentPerformance {
  agentId: string
  name: string
  interactions: number
  successRate: number
  avgResponseTime: number
  studentSatisfaction: number
  conceptsCovered: number
}

export default function AdvancedAnalytics() {
  const [timeRange, setTimeRange] = useState("week")

  const learningMetrics: LearningMetric[] = [
    { name: "Concepts Mastered", value: 23, change: 15, trend: "up", target: 30 },
    { name: "Study Hours", value: 12.5, change: -8, trend: "down", target: 15 },
    { name: "Question Accuracy", value: 84, change: 12, trend: "up", target: 90 },
    { name: "Engagement Score", value: 78, change: 0, trend: "stable", target: 85 },
    { name: "Session Completion", value: 92, change: 5, trend: "up", target: 95 },
    { name: "Peer Interactions", value: 34, change: 22, trend: "up", target: 40 },
  ]

  const agentPerformance: AgentPerformance[] = [
    {
      agentId: "peer",
      name: "Alex (Peer Student)",
      interactions: 156,
      successRate: 87,
      avgResponseTime: 2.3,
      studentSatisfaction: 4.2,
      conceptsCovered: 12,
    },
    {
      agentId: "instructor",
      name: "Dr. Chen (Instructor)",
      interactions: 89,
      successRate: 94,
      avgResponseTime: 3.1,
      studentSatisfaction: 4.6,
      conceptsCovered: 18,
    },
    {
      agentId: "advisor",
      name: "Sam (Advisor)",
      interactions: 45,
      successRate: 91,
      avgResponseTime: 1.8,
      studentSatisfaction: 4.4,
      conceptsCovered: 8,
    },
    {
      agentId: "manager",
      name: "ARIA (Manager)",
      interactions: 23,
      successRate: 98,
      avgResponseTime: 0.9,
      studentSatisfaction: 4.1,
      conceptsCovered: 5,
    },
  ]

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <ArrowUp className="h-3 w-3 text-green-500" />
      case "down":
        return <ArrowDown className="h-3 w-3 text-red-500" />
      case "stable":
        return <Minus className="h-3 w-3 text-gray-500" />
      default:
        return null
    }
  }

  const getAgentTheme = (agentId: string) => {
    switch (agentId) {
      case "peer":
        return "border-emerald-200 bg-emerald-50"
      case "instructor":
        return "border-orange-200 bg-orange-50"
      case "advisor":
        return "border-purple-200 bg-purple-50"
      case "manager":
        return "border-blue-200 bg-blue-50"
      default:
        return "border-gray-200 bg-gray-50"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Advanced Learning Analytics
          </CardTitle>
          <div className="flex gap-2">
            {["day", "week", "month", "semester"].map((range) => (
              <Button
                key={range}
                variant={timeRange === range ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeRange(range)}
                className="text-xs"
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="agents">Agent Analysis</TabsTrigger>
              <TabsTrigger value="predictions">Predictions</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {learningMetrics.map((metric, idx) => (
                  <Card key={idx} className="border-2">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-muted-foreground">{metric.name}</p>
                        <div className="flex items-center gap-1">
                          {getTrendIcon(metric.trend)}
                          <span
                            className={`text-xs font-medium ${
                              metric.trend === "up"
                                ? "text-green-600"
                                : metric.trend === "down"
                                  ? "text-red-600"
                                  : "text-gray-600"
                            }`}
                          >
                            {metric.change > 0 ? "+" : ""}
                            {metric.change}%
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-2xl font-bold">
                          {metric.value}
                          {metric.name.includes("Hours")
                            ? "h"
                            : metric.name.includes("Score") ||
                                metric.name.includes("Accuracy") ||
                                metric.name.includes("Completion")
                              ? "%"
                              : ""}
                        </p>
                        {metric.target && (
                          <div className="space-y-1">
                            <Progress value={(metric.value / metric.target) * 100} className="h-2" />
                            <p className="text-xs text-muted-foreground">Target: {metric.target}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      Learning Objectives Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { objective: "Master Newton's Laws", progress: 85, status: "on-track" },
                      { objective: "Understand Thermodynamics", progress: 62, status: "behind" },
                      { objective: "Apply Quantum Mechanics", progress: 34, status: "just-started" },
                      { objective: "Solve Complex Problems", progress: 91, status: "ahead" },
                    ].map((obj, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <p className="text-sm font-medium">{obj.objective}</p>
                          <Badge
                            variant={
                              obj.status === "ahead"
                                ? "default"
                                : obj.status === "on-track"
                                  ? "secondary"
                                  : obj.status === "behind"
                                    ? "destructive"
                                    : "outline"
                            }
                            className="text-xs"
                          >
                            {obj.status.replace("-", " ")}
                          </Badge>
                        </div>
                        <Progress value={obj.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">{obj.progress}% complete</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Zap className="h-4 w-4" />
                      Learning Velocity
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 rounded-lg bg-muted/50">
                        <p className="text-2xl font-bold text-primary">2.3</p>
                        <p className="text-xs text-muted-foreground">Concepts/Day</p>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-muted/50">
                        <p className="text-2xl font-bold text-primary">87%</p>
                        <p className="text-xs text-muted-foreground">Retention Rate</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Weekly Learning Trend</p>
                      <Progress value={78} className="h-3" />
                      <p className="text-xs text-muted-foreground">Accelerating (+12% vs last week)</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="agents" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {agentPerformance.map((agent) => (
                  <Card key={agent.agentId} className={getAgentTheme(agent.agentId)}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{agent.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <p className="text-xs font-medium">Interactions</p>
                          <p className="text-lg font-bold">{agent.interactions}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-medium">Success Rate</p>
                          <p className="text-lg font-bold">{agent.successRate}%</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-medium">Avg Response</p>
                          <p className="text-lg font-bold">{agent.avgResponseTime}s</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-medium">Satisfaction</p>
                          <p className="text-lg font-bold">{agent.studentSatisfaction}/5</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <p className="text-xs font-medium">Concepts Covered</p>
                          <Badge variant="secondary">{agent.conceptsCovered}</Badge>
                        </div>
                        <Progress value={(agent.conceptsCovered / 20) * 100} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="predictions" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Learning Predictions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      {
                        prediction: "Will master current topic in 3-4 days",
                        confidence: 87,
                        type: "success",
                      },
                      {
                        prediction: "May struggle with upcoming calculus concepts",
                        confidence: 72,
                        type: "warning",
                      },
                      {
                        prediction: "Optimal study time: 2-3 hours per session",
                        confidence: 94,
                        type: "info",
                      },
                    ].map((pred, idx) => (
                      <div key={idx} className="p-3 border rounded-lg">
                        <div className="flex items-start gap-2 mb-2">
                          {pred.type === "success" && <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />}
                          {pred.type === "warning" && <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5" />}
                          {pred.type === "info" && <Brain className="h-4 w-4 text-blue-500 mt-0.5" />}
                          <div className="flex-1">
                            <p className="text-sm">{pred.prediction}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <Progress value={pred.confidence} className="h-1 flex-1" />
                              <span className="text-xs text-muted-foreground">{pred.confidence}% confidence</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Award className="h-4 w-4" />
                      Upcoming Milestones
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { milestone: "Physics Expert Badge", progress: 78, daysLeft: 5 },
                      { milestone: "100 Questions Asked", progress: 92, daysLeft: 2 },
                      { milestone: "Week Streak Master", progress: 60, daysLeft: 3 },
                      { milestone: "Concept Connector", progress: 45, daysLeft: 8 },
                    ].map((milestone, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <p className="text-sm font-medium">{milestone.milestone}</p>
                          <Badge variant="outline" className="text-xs">
                            {milestone.daysLeft} days
                          </Badge>
                        </div>
                        <Progress value={milestone.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">{milestone.progress}% complete</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
