"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import {
  AlertTriangle,
  Heart,
  Brain,
  TrendingDown,
  Clock,
  MessageCircle,
  Shield,
  Lightbulb,
  Coffee,
  Phone,
} from "lucide-react"

interface CrisisIndicator {
  id: string
  type: "stress" | "confusion" | "disengagement" | "frustration" | "burnout"
  severity: "low" | "medium" | "high" | "critical"
  description: string
  detectedAt: Date
  triggers: string[]
  recommendations: string[]
}

interface InterventionAction {
  id: string
  title: string
  description: string
  type: "immediate" | "supportive" | "educational" | "referral"
  icon: React.ReactNode
  action: () => void
}

export default function CrisisIntervention() {
  const [activeIndicators, setActiveIndicators] = useState<CrisisIndicator[]>([
    {
      id: "1",
      type: "confusion",
      severity: "high",
      description: "Student has asked the same concept 5 times with increasing frustration",
      detectedAt: new Date(),
      triggers: ["repeated_questions", "negative_sentiment", "decreased_accuracy"],
      recommendations: ["Switch to instructor mode", "Provide visual aids", "Break down concept further"],
    },
    {
      id: "2",
      type: "stress",
      severity: "medium",
      description: "Elevated stress indicators detected in conversation patterns",
      detectedAt: new Date(Date.now() - 300000),
      triggers: ["rapid_typing", "short_responses", "time_pressure_mentions"],
      recommendations: ["Suggest break", "Activate advisor agent", "Reduce session intensity"],
    },
  ])

  const [interventionHistory, setInterventionHistory] = useState([
    {
      timestamp: new Date(Date.now() - 600000),
      type: "Stress Relief",
      action: "Suggested 10-minute break",
      outcome: "Student engagement improved by 25%",
    },
  ])
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "stress":
        return <Heart className="h-4 w-4" />
      case "confusion":
        return <Brain className="h-4 w-4" />
      case "disengagement":
        return <TrendingDown className="h-4 w-4" />
      case "frustration":
        return <AlertTriangle className="h-4 w-4" />
      case "burnout":
        return <Clock className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  const interventionActions: InterventionAction[] = [
    {
      id: "break",
      title: "Suggest Break",
      description: "Recommend a 5-10 minute mindfulness break",
      type: "immediate",
      icon: <Coffee className="h-4 w-4" />,
      action: () => console.log("Break suggested"),
    },
    {
      id: "advisor",
      title: "Activate Advisor",
      description: "Switch to supportive counselor mode",
      type: "supportive",
      icon: <Heart className="h-4 w-4" />,
      action: () => console.log("Advisor activated"),
    },
    {
      id: "simplify",
      title: "Simplify Content",
      description: "Break down concepts into smaller steps",
      type: "educational",
      icon: <Lightbulb className="h-4 w-4" />,
      action: () => console.log("Content simplified"),
    },
    {
      id: "emergency",
      title: "Emergency Resources",
      description: "Provide crisis hotline and support contacts",
      type: "referral",
      icon: <Phone className="h-4 w-4" />,
      action: () => console.log("Emergency resources provided"),
    },
  ]

  return (
    <div className="space-y-6">
      {/* Crisis Alert Banner */}
      {activeIndicators.some((i) => i.severity === "critical" || i.severity === "high") && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Intervention Recommended:</strong> Student showing signs of distress. Consider immediate support
            actions.
          </AlertDescription>
        </Alert>
      )}

      {/* Active Crisis Indicators */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Crisis Detection Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeIndicators.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Shield className="h-12 w-12 mx-auto mb-4 text-green-500" />
                <p>No crisis indicators detected. Student appears to be in a healthy learning state.</p>
              </div>
            ) : (
              activeIndicators.map((indicator) => (
                <div key={indicator.id} className={`p-4 rounded-lg border-2 ${getSeverityColor(indicator.severity)}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(indicator.type)}
                      <div>
                        <Badge variant="outline" className="mb-1">
                          {indicator.severity.toUpperCase()} - {indicator.type.toUpperCase()}
                        </Badge>
                        <p className="text-sm font-medium">{indicator.description}</p>
                        <p className="text-xs opacity-75">
                          Detected: {isClient ? indicator.detectedAt.toLocaleTimeString() : "--:--:--"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                    <div>
                      <p className="text-xs font-medium mb-2">Triggers Detected:</p>
                      <div className="flex flex-wrap gap-1">
                        {indicator.triggers.map((trigger, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {trigger.replace("_", " ")}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium mb-2">Recommendations:</p>
                      <ul className="text-xs space-y-1">
                        {indicator.recommendations.map((rec, idx) => (
                          <li key={idx} className="flex items-center gap-1">
                            <div className="w-1 h-1 bg-current rounded-full" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Intervention Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            Available Interventions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {interventionActions.map((action) => (
              <div key={action.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">{action.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm mb-1">{action.title}</h4>
                    <p className="text-xs text-muted-foreground mb-3">{action.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {action.type}
                      </Badge>
                      <Button size="sm" onClick={action.action} className="h-7 text-xs">
                        Activate
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Intervention History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Recent Interventions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {interventionHistory.map((intervention, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="text-sm font-medium">{intervention.type}</p>
                  <p className="text-xs text-muted-foreground">{intervention.action}</p>
                  <p className="text-xs text-green-600 mt-1">{intervention.outcome}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">
                    {isClient ? intervention.timestamp.toLocaleTimeString() : "--:--:--"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Wellness Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="h-5 w-5" />
            Student Wellness Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-sm font-medium">Stress Level</p>
              <Progress value={35} className="h-3" />
              <p className="text-xs text-muted-foreground">35% - Moderate</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Engagement Quality</p>
              <Progress value={78} className="h-3" />
              <p className="text-xs text-muted-foreground">78% - Good</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Learning Confidence</p>
              <Progress value={65} className="h-3" />
              <p className="text-xs text-muted-foreground">65% - Building</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
