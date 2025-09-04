"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart3,
  TrendingUp,
  Clock,
  Award,
  Brain,
  Zap,
  Star,
  Coffee,
  BookOpen,
  MessageCircle,
  ThumbsUp,
} from "lucide-react"

interface LearningStats {
  conceptsLearned: number
  questionsAsked: number
  studySessions: number
  totalTime: number
  streak: number
  level: number
  weeklyGoal: number
  completedGoals: number
}

interface LearningAnalyticsProps {
  stats: LearningStats
  className?: string
}

export default function LearningAnalytics({ stats, className = "" }: LearningAnalyticsProps) {
  const achievements = [
    {
      id: "curious",
      name: "Curious Learner",
      description: "Asked 25+ questions",
      icon: <MessageCircle className="h-6 w-6" />,
      color: "bg-blue-100 text-blue-700",
      unlocked: stats.questionsAsked >= 25,
    },
    {
      id: "consistent",
      name: "Consistent Student",
      description: "5+ day learning streak",
      icon: <Coffee className="h-6 w-6" />,
      color: "bg-orange-100 text-orange-700",
      unlocked: stats.streak >= 5,
    },
    {
      id: "knowledge",
      name: "Knowledge Builder",
      description: "Learned 10+ concepts",
      icon: <BookOpen className="h-6 w-6" />,
      color: "bg-green-100 text-green-700",
      unlocked: stats.conceptsLearned >= 10,
    },
    {
      id: "engaged",
      name: "Highly Engaged",
      description: "4+ hours of study time",
      icon: <ThumbsUp className="h-6 w-6" />,
      color: "bg-purple-100 text-purple-700",
      unlocked: stats.totalTime >= 240,
    },
  ]

  const weeklyProgress = (stats.completedGoals / stats.weeklyGoal) * 100

  return (
    <div className={`space-y-4 ${className}`}>
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <BarChart3 className="h-5 w-5" />
            Learning Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="progress">Progress</TabsTrigger>
              <TabsTrigger value="achievements">Rewards</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700">Concepts</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-800">{stats.conceptsLearned}</p>
                  <p className="text-xs text-blue-600">+3 this week</p>
                </div>

                <div className="p-3 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-700">Questions</span>
                  </div>
                  <p className="text-2xl font-bold text-green-800">{stats.questionsAsked}</p>
                  <p className="text-xs text-green-600">+12 this week</p>
                </div>

                <div className="p-3 rounded-lg bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-orange-600" />
                    <span className="text-sm font-medium text-orange-700">Study Time</span>
                  </div>
                  <p className="text-2xl font-bold text-orange-800">{Math.floor(stats.totalTime / 60)}h</p>
                  <p className="text-xs text-orange-600">{stats.totalTime % 60}m total</p>
                </div>

                <div className="p-3 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-700">Streak</span>
                  </div>
                  <p className="text-2xl font-bold text-purple-800">{stats.streak}</p>
                  <p className="text-xs text-purple-600">days active</p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="progress" className="space-y-4 mt-4">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Weekly Learning Goal</span>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {stats.completedGoals}/{stats.weeklyGoal}
                    </Badge>
                  </div>
                  <Progress value={weeklyProgress} className="h-3" />
                  <p className="text-xs text-muted-foreground mt-1">{Math.round(weeklyProgress)}% complete</p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Level Progress</span>
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      Level {stats.level}
                    </Badge>
                  </div>
                  <Progress value={75} className="h-3" />
                  <p className="text-xs text-muted-foreground mt-1">75% to Level {stats.level + 1}</p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="flex justify-between items-center p-2 rounded-lg bg-muted/50">
                    <span className="text-sm">Daily Study Streak</span>
                    <div className="flex items-center gap-1">
                      <Coffee className="h-4 w-4 text-orange-500" />
                      <span className="font-medium">{stats.streak} days</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-lg bg-muted/50">
                    <span className="text-sm">Average Session</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-blue-500" />
                      <span className="font-medium">{Math.round(stats.totalTime / stats.studySessions)}m</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-3 mt-4">
              <div className="grid grid-cols-1 gap-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      achievement.unlocked
                        ? `${achievement.color} border-current shadow-sm`
                        : "bg-muted/30 text-muted-foreground border-muted"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${achievement.unlocked ? "bg-white/50" : "bg-muted"}`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{achievement.name}</p>
                        <p className="text-xs opacity-80">{achievement.description}</p>
                      </div>
                      {achievement.unlocked && <Award className="h-5 w-5 text-yellow-500" />}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-700">Next Milestone</span>
                </div>
                <p className="text-sm text-yellow-800">Ask 5 more questions to unlock "Question Master" achievement!</p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
